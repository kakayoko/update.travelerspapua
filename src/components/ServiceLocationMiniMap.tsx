import { useCallback, useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import type { LocaleCode } from '../types';

interface ServiceLocationMiniMapProps {
  serviceId: number;
  serviceName: string;
  locationLabel: string;
  meetingPoint?: string;
  isAccommodation?: boolean;
  locale: LocaleCode;
  t: (key: string) => string;
}

interface ResolvedPlaceLocation {
  lat: number;
  lng: number;
  displayName?: string;
  formattedAddress?: string;
  googleMapsURI?: string;
  attributions?: { provider?: string; providerURI?: string }[];
}

// Ephemeral in-memory lookup cache (plain Record, never new Map() to avoid shadowing GoogleMap)
const SESSION_PLACE_CACHE: Record<string, ResolvedPlaceLocation> = {};

function isQuotaError(err: unknown): boolean {
  if (!err) return false;
  const msg =
    typeof err === 'string'
      ? err
      : err instanceof Error
        ? err.message
        : JSON.stringify(err);
  const status = (err as { status?: unknown; code?: unknown })?.status ?? (err as { code?: unknown })?.code;
  return (
    status === 429 ||
    status === 'RESOURCE_EXHAUSTED' ||
    status === 'OVER_QUERY_LIMIT' ||
    /RESOURCE_EXHAUSTED|OVER_QUERY_LIMIT|OverQuotaMapError|QuotaExceededError|429/i.test(msg)
  );
}

interface InnerMiniMapProps {
  serviceId: number;
  serviceName: string;
  locationLabel: string;
  meetingPoint?: string;
  locale: LocaleCode;
  directionsHref: string;
  openRoutesLabel: string;
  loadingLabel: string;
  unavailableLabel: string;
}

function InnerMiniMap({
  serviceId,
  serviceName,
  locationLabel,
  meetingPoint,
  locale,
  directionsHref,
  openRoutesLabel,
  loadingLabel,
  unavailableLabel,
}: InnerMiniMapProps) {
  const placesLib = useMapsLibrary('places');
  const map = useMap();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [resolved, setResolved] = useState<ResolvedPlaceLocation | null>(null);
  const [loadingPlace, setLoadingPlace] = useState(true);
  const [lookupFailed, setLookupFailed] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);

  const lastFetchedKeyRef = useRef<string>('');
  const inFlightRef = useRef<{ key: string; promise: Promise<ResolvedPlaceLocation | null> } | null>(null);

  const queryLocation = locationLabel.trim();
  const requestKey = `${serviceId}|${queryLocation}|${locale}`;

  useEffect(() => {
    if (!placesLib || !queryLocation) return;

    const cached = SESSION_PLACE_CACHE[requestKey];
    if (cached) {
      setResolved(cached);
      setLoadingPlace(false);
      setLookupFailed(false);
      return;
    }

    if (lastFetchedKeyRef.current === requestKey) {
      return;
    }

    let cancelled = false;
    setLoadingPlace(true);
    setLookupFailed(false);

    const runLookup = async (): Promise<ResolvedPlaceLocation | null> => {
      const queries = [
        `${serviceName}, ${queryLocation}, Raja Ampat, Papua Barat Daya, Indonesia`,
        `${queryLocation}, Raja Ampat, Papua Barat Daya, Indonesia`,
        'Waisai, Raja Ampat, Papua Barat Daya, Indonesia',
      ];

      for (const q of queries) {
        const { places } = await placesLib.Place.searchByText({
          textQuery: q,
          fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          maxResultCount: 1,
          language: locale === 'zh' ? 'zh-CN' : locale,
          region: 'ID',
        });

        const top = places?.[0];
        if (top?.location) {
          const lat = typeof top.location.lat === 'function' ? top.location.lat() : Number(top.location.lat);
          const lng = typeof top.location.lng === 'function' ? top.location.lng() : Number(top.location.lng);
          if (Number.isFinite(lat) && Number.isFinite(lng)) {
            const rawAttr = Array.isArray((top as unknown as { attributions?: unknown[] }).attributions)
              ? ((top as unknown as { attributions: { provider?: string; providerURI?: string }[] }).attributions)
              : undefined;
            return {
              lat,
              lng,
              displayName: top.displayName || serviceName,
              formattedAddress: top.formattedAddress || `${queryLocation}, Raja Ampat`,
              googleMapsURI: top.googleMapsURI || undefined,
              attributions: rawAttr,
            };
          }
        }
      }
      return null;
    };

    const sharedPromise =
      inFlightRef.current?.key === requestKey
        ? inFlightRef.current.promise
        : (() => {
            const p = runLookup();
            inFlightRef.current = { key: requestKey, promise: p };
            return p;
          })();

    sharedPromise
      .then((result) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        if (result) {
          SESSION_PLACE_CACHE[requestKey] = result;
          setResolved(result);
        } else {
          setLookupFailed(true);
        }
        setLoadingPlace(false);
      })
      .catch((err) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupFailed(true);
        setLoadingPlace(false);
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, queryLocation, requestKey, serviceName, locale]);

  useEffect(() => {
    if (map && resolved) {
      map.panTo({ lat: resolved.lat, lng: resolved.lng });
      map.setZoom(12);
    }
  }, [map, resolved]);

  const handleMarkerClick = useCallback(() => {
    setInfoOpen((prev) => !prev);
  }, []);

  if (!loadingPlace && (lookupFailed || !resolved)) {
    return (
      <div className="h-32 sm:h-44 w-full bg-[#F4F8FB] flex flex-col items-center justify-center text-center px-3 sm:px-4 gap-1.5 sm:gap-2.5">
        <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#1687C9]" aria-hidden="true" />
        <p className="text-[11px] sm:text-xs text-slate-600 max-w-xs">{unavailableLabel}</p>
        <a
          href={directionsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 text-[11px] sm:text-xs font-semibold text-white bg-[#1687C9] hover:bg-[#123B67] rounded-lg transition-colors"
        >
          <span>{openRoutesLabel}</span>
          <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className="relative h-32 sm:h-44 lg:h-48 w-full bg-slate-100">
      {resolved && (
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={{ lat: resolved.lat, lng: resolved.lng }}
          defaultZoom={12}
          gestureHandling="cooperative"
          disableDefaultUI
          zoomControl
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          <AdvancedMarker
            ref={markerRef}
            position={{ lat: resolved.lat, lng: resolved.lng }}
            title={resolved.displayName || serviceName}
            onClick={handleMarkerClick}
          >
            <Pin background="#1687C9" borderColor="#123B67" glyphColor="#FFFFFF" scale={0.95} />
          </AdvancedMarker>

          {infoOpen && marker && (
            <InfoWindow anchor={marker} maxWidth={200} onCloseClick={() => setInfoOpen(false)}>
              <div className="space-y-1 text-xs text-[#123B67]">
                <p className="font-bold leading-snug">{serviceName}</p>
                {resolved.formattedAddress && (
                  <p className="text-[11px] text-slate-600 leading-snug">{resolved.formattedAddress}</p>
                )}
                {meetingPoint && (
                  <p className="text-[11px] text-slate-500 leading-snug">{meetingPoint}</p>
                )}
                <a
                  href={
                    resolved.googleMapsURI ||
                    `https://www.google.com/maps/dir/?api=1&destination=${resolved.lat},${resolved.lng}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#1687C9] hover:underline pt-0.5"
                >
                  <span>{openRoutesLabel}</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      )}

      {loadingPlace && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-50/90 text-[11px] sm:text-xs font-medium text-slate-500">
          {loadingLabel}
        </div>
      )}

      {resolved?.attributions && resolved.attributions.length > 0 && (
        <div className="px-2.5 py-1 bg-white/95 border-t border-slate-100 text-[10px] text-slate-500 flex flex-wrap gap-2">
          {resolved.attributions.map((attr, idx) =>
            attr.providerURI ? (
              <a
                key={idx}
                href={attr.providerURI}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-700"
              >
                {attr.provider || 'Map attribution'}
              </a>
            ) : (
              <span key={idx}>{attr.provider}</span>
            )
          )}
        </div>
      )}
    </div>
  );
}

export function ServiceLocationMiniMap({
  serviceId,
  serviceName,
  locationLabel,
  meetingPoint,
  isAccommodation,
  locale,
  t,
}: ServiceLocationMiniMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const cached = SESSION_PLACE_CACHE[`${serviceId}|${locationLabel.trim()}|${locale}`];

  const destinationParam = cached
    ? `${cached.lat},${cached.lng}`
    : encodeURIComponent(`${serviceName}, ${locationLabel}, Raja Ampat, Indonesia`);
  const originParam = meetingPoint ? `&origin=${encodeURIComponent(`${meetingPoint}, Raja Ampat`)}` : '';
  const directionsHref = `https://www.google.com/maps/dir/?api=1${originParam}&destination=${destinationParam}`;

  const title = isAccommodation
    ? t('services.map_title_accommodation')
    : t('services.map_title_location');

  return (
    <div className="w-full rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="flex items-center justify-between gap-2 px-2.5 py-2 sm:px-3.5 sm:py-2.5 bg-[#F4F8FB] border-b border-slate-200">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <Navigation className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#1687C9] shrink-0" aria-hidden="true" />
          <div className="min-w-0">
            <h2 className="text-[11px] sm:text-xs font-bold text-[#123B67] truncate">{title}</h2>
            <p className="text-[10px] sm:text-[11px] text-slate-500 truncate">{locationLabel}</p>
          </div>
        </div>
        <a
          href={directionsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2 py-1 sm:px-2.5 text-[10px] sm:text-[11px] font-semibold text-[#1687C9] bg-white border border-slate-200 hover:border-[#1687C9] rounded-md transition-colors shrink-0 whitespace-nowrap"
        >
          <span>{t('services.map_open_routes')}</span>
          <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" />
        </a>
      </div>

      {apiKey ? (
        <APIProvider apiKey={apiKey} language={locale === 'zh' ? 'zh-CN' : locale} region="ID">
          <InnerMiniMap
            serviceId={serviceId}
            serviceName={serviceName}
            locationLabel={locationLabel}
            meetingPoint={meetingPoint}
            locale={locale}
            directionsHref={directionsHref}
            openRoutesLabel={t('services.map_open_routes')}
            loadingLabel={t('services.map_loading')}
            unavailableLabel={t('services.map_unavailable')}
          />
        </APIProvider>
      ) : (
        <div className="h-32 sm:h-40 w-full bg-[#F4F8FB] flex flex-col items-center justify-center text-center px-3 sm:px-4 gap-1.5 sm:gap-2">
          <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#1687C9]" aria-hidden="true" />
          <p className="text-[11px] sm:text-xs text-slate-600">{locationLabel}</p>
          <a
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 text-[11px] sm:text-xs font-semibold text-white bg-[#1687C9] hover:bg-[#123B67] rounded-lg transition-colors"
          >
            <span>{t('services.map_open_routes')}</span>
            <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
          </a>
        </div>
      )}

      {meetingPoint && (
        <div className="px-2.5 py-1.5 sm:px-3.5 sm:py-2 bg-white border-t border-slate-100 flex items-start sm:items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] text-slate-600">
          <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#1687C9] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <span className="min-w-0 leading-snug break-words sm:truncate">
            <strong className="text-[#123B67]">{t('services.map_access_point')}:</strong> {meetingPoint}
          </span>
        </div>
      )}
    </div>
  );
}
