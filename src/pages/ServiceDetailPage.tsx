import { useEffect, useState } from 'react';
import { ArrowLeft, Check, Clock, MapPin, MessageCircle, ShieldAlert } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  convertIdrTextForLocale,
  formatServicePriceLabel,
  getCurrencyForLocale,
  normalizeServicePhotos,
} from '../utils/currency';
import { getLocalizedService } from '../utils/localize';
import { getCategorySpecLabel, resolveCategoryKind } from '../utils/serviceCategoryForm';
import { SafeImage } from '../components/SafeImage';
import { ShareMenu } from '../components/ShareMenu';
import { ServiceLocationMiniMap } from '../components/ServiceLocationMiniMap';

export function ServiceDetailPage({ slug }: { slug: string }) {
  const { data, locale, t, navigate, openBookingModal } = useApp();
  const service = data?.services.find((s) => s.slug === slug);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    setActiveImg(0);
  }, [service?.id]);

  const locPreview = service ? getLocalizedService(service, locale, data?.categories || []) : null;

  useEffect(() => {
    if (!service || !locPreview) return;
    const title = `${locPreview.name} — Tour & Open Trip Raja Ampat | Travelerspapua`;
    const desc =
      locPreview.short_description ||
      locPreview.full_description?.slice(0, 155) ||
      'Paket tour, open trip, dan layanan wisata terpercaya untuk menjelajahi surga kecil di Papua bersama Travelerspapua.';
    document.title = title;
    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.setAttribute('content', content);
    };
    setMeta('meta[name="description"]', desc);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', desc);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', desc);
  }, [service, locPreview]);

  if (!service) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#123B67]">{t('services.not_found')}</h1>
        <button
          type="button"
          onClick={() => navigate('/jelajah')}
          className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1687C9] rounded-lg cursor-pointer"
        >
          {t('services.back_catalog')}
        </button>
      </div>
    );
  }

  const loc = getLocalizedService(service, locale, data?.categories || []);
  const name = loc.name;
  const shortDesc = convertIdrTextForLocale(loc.short_description, locale);
  const fullDesc = convertIdrTextForLocale(loc.full_description, locale);
  const showShortSummary = Boolean(shortDesc && shortDesc.trim() && shortDesc.trim() !== fullDesc.trim());
  const durationLabel = convertIdrTextForLocale(loc.duration_label, locale);
  const meetingPoint = convertIdrTextForLocale(loc.meeting_point, locale);
  const currency = getCurrencyForLocale(locale);
  const priceLabel = formatServicePriceLabel(loc.price_label, service.price_idr, locale);
  const gallery = normalizeServicePhotos(service.gallery_images, service.featured_image);
  const isAccommodation = resolveCategoryKind(service.category_slug, loc.category_name) === 'homestay';

  return (
    <div className="bg-white py-8 lg:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500">
          <button
            type="button"
            onClick={() => navigate('/jelajah')}
            className="inline-flex items-center gap-1.5 font-semibold text-[#1687C9] hover:text-[#123B67] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('nav.explore')}</span>
          </button>
          <span aria-hidden="true">/</span>
          <span>{loc.category_name}</span>
          <span aria-hidden="true">/</span>
          <span className="text-[#123B67] font-medium truncate">{name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
          {/* Compact Photo Gallery */}
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-2.5">
              <div className="relative h-52 sm:h-60 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-xs">
                <SafeImage
                  src={gallery[activeImg] || service.featured_image}
                  alt={name}
                  priority
                  className="w-full h-full object-cover"
                />
                {gallery.length > 1 && (
                  <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-[#0B2239]/75 text-white font-mono text-[11px] font-semibold tabular-nums backdrop-blur-xs">
                    {activeImg + 1} / {gallery.length}
                  </span>
                )}
              </div>
              {gallery.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {gallery.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveImg(i)}
                      aria-label={`${name} ${i + 1}`}
                      className={`w-16 aspect-[4/3] rounded-lg overflow-hidden border-2 shrink-0 transition-opacity cursor-pointer ${
                        activeImg === i ? 'border-[#1687C9] opacity-100' : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <SafeImage src={img} alt={`${name} ${i + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Info, Price, Booking, Share, Description & Facilities */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-[#1687C9]">{loc.category_name}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  {loc.location}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#123B67] tracking-tight text-balance">
                {name}
              </h1>
            </div>

            <div className="p-4 rounded-xl bg-[#F4F8FB] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-slate-500">{t('services.transparent_rate')}</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 font-mono text-[11px] font-bold text-[#1687C9]">
                  <span>{currency.symbol}</span>
                  <span>{currency.code}</span>
                </span>
              </div>
              <p className="text-lg font-extrabold text-[#123B67] tabular-nums">{priceLabel}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => openBookingModal(service.id)}
                className="flex-1 min-w-[160px] px-5 py-2.5 text-sm font-semibold text-white bg-[#1687C9] hover:bg-[#123B67] rounded-lg transition-colors cursor-pointer"
              >
                {t('services.book')}
              </button>

              <a
                href={service.contact_whatsapp || data?.settings.whatsapp_link || 'https://wa.me/628214959955'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#123B67] border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#1687C9]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <ShareMenu title={name} text={loc.short_description} path={`/jelajah/${service.slug}`} />
            </div>

            <div className="space-y-2 pt-1">
              <h2 className="text-sm font-bold text-[#123B67]">{t('services.description_label')}</h2>
              {showShortSummary && (
                <p className="text-sm font-medium text-[#123B67]/90 leading-relaxed">
                  {shortDesc}
                </p>
              )}
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
                {fullDesc}
              </p>
            </div>

            {durationLabel && (
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-0.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <Clock className="w-3.5 h-3.5 text-[#1687C9]" aria-hidden="true" />
                  <span>{t('services.duration_label')}</span>
                </span>
                <p className="text-xs font-semibold text-[#123B67]">{durationLabel}</p>
              </div>
            )}

            {Object.entries(loc.category_details || {}).filter(([, v]) => String(v || '').trim()).length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.entries(loc.category_details || {})
                  .filter(([, v]) => String(v || '').trim())
                  .map(([k, v]) => (
                    <div key={k} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-0.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                        {getCategorySpecLabel(k, locale)}
                      </span>
                      <p className="text-xs font-semibold text-[#123B67]">
                        {convertIdrTextForLocale(String(v), locale)}
                      </p>
                    </div>
                  ))}
              </div>
            )}

            {loc.facilities.length > 0 && (
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <h2 className="text-sm font-bold text-[#123B67]">{t('services.facilities')}</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                  {loc.facilities.map((fac, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-[#1687C9] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{convertIdrTextForLocale(fac, locale)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}


            {loc.cancellation_policy && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#123B67]">
                  <ShieldAlert className="w-4 h-4 text-[#1687C9]" aria-hidden="true" />
                  <span>{t('services.cancellation')}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                  {convertIdrTextForLocale(loc.cancellation_policy, locale)}
                </p>
              </div>
            )}

            <div className="pt-1">
              <ServiceLocationMiniMap
                serviceId={service.id}
                serviceName={name}
                locationLabel={loc.location}
                meetingPoint={meetingPoint}
                isAccommodation={isAccommodation}
                locale={locale}
                t={t}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
