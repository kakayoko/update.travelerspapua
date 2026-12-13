import {
  ArrowUpRight,
  Clock,
  ExternalLink,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Youtube,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getLocalizedSettings } from '../utils/localize';

export function ContactPage() {
  const { data, locale, t } = useApp();
  const settings = getLocalizedSettings(data?.settings, locale);

  const whatsappLink = settings?.whatsapp_link || 'https://wa.me/628214959955';
  const emailAddress = settings?.email || 'travelerspapua@gmail.com';
  const operatingHours = settings?.operating_hours || 'Senin – Sabtu, 08:00 – 18:00 WIT';
  const officeAddress = settings?.address || 'Sorong & Waisai, Raja Ampat, Papua Barat Daya, Indonesia';
  const mapsExternalUrl =
    settings?.google_maps_reviews_url ||
    'https://www.google.com/maps/search/?api=1&query=TravelersPapua+Sorong+Raja+Ampat';

  const socialChannels = [
    settings?.instagram_url
      ? { label: 'Instagram', href: settings.instagram_url, icon: Instagram }
      : null,
    settings?.facebook_url
      ? { label: 'Facebook', href: settings.facebook_url, icon: Facebook }
      : null,
    settings?.youtube_url
      ? { label: 'YouTube', href: settings.youtube_url, icon: Youtube }
      : null,
  ].filter(Boolean) as { label: string; href: string; icon: typeof Instagram }[];

  return (
    <div className="bg-white">
      {/* Editorial Top Header */}
      <section className="bg-gradient-to-b from-[#F4F8FB] to-white border-b border-slate-200/80 py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#1687C9] uppercase">
                {t('contact.title')}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#123B67] text-balance">
                Travelerspapua
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {t('contact.subtitle')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#123B67] hover:bg-[#1687C9] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t('contact.wa_cta')}</span>
                <ArrowUpRight className="w-4 h-4 opacity-80" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${emailAddress}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:border-[#1687C9] text-[#123B67] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4 text-[#1687C9]" aria-hidden="true" />
                <span>{t('contact.send_email')}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Contact Directory & Compact Map */}
      <section className="py-10 lg:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Primary Contact Channels */}
            <div className="lg:col-span-7 space-y-4">
              {/* Operational Hours / Base */}
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6 space-y-4">
                <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#1687C9]">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="space-y-2.5">
                  <div>
                    <p className="text-xs font-medium text-slate-500">{t('contact.hours')}</p>
                    <p className="text-xs sm:text-sm font-semibold text-[#123B67] leading-relaxed mt-0.5">
                      {operatingHours}
                    </p>
                  </div>
                  <div className="pt-2.5 border-t border-slate-200/80">
                    <p className="text-xs font-medium text-slate-500">{t('contact.location_label')}</p>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mt-0.5">
                      {officeAddress}
                    </p>
                  </div>
                </div>
              </div>

              {/* Official Social Channels Strip */}
              {socialChannels.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-slate-500">
                    Travelerspapua
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {socialChannels.map(({ label, href, icon: Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-[#1687C9] text-xs font-semibold text-[#123B67] hover:text-[#1687C9] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Icon className="w-3.5 h-3.5 text-[#1687C9]" aria-hidden="true" />
                        <span>{label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Compact Maps Card */}
            <div className="lg:col-span-5">
              {settings?.google_maps_embed_url && (
                <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                  <div className="flex items-center justify-between gap-2 px-4 py-3 bg-[#F8FAFC] border-b border-slate-200">
                    <div className="flex items-center gap-2 min-w-0">
                      <MapPin className="w-4 h-4 text-[#1687C9] shrink-0" aria-hidden="true" />
                      <span className="text-xs font-bold text-[#123B67] truncate">
                        {t('contact.location_label')}
                      </span>
                    </div>
                    <a
                      href={mapsExternalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1687C9] hover:text-[#123B67] whitespace-nowrap shrink-0"
                    >
                      <span>Google Maps</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="h-44 sm:h-48 w-full bg-slate-100">
                    <iframe
                      title="Lokasi Travelerspapua Sorong & Raja Ampat"
                      src={settings.google_maps_embed_url}
                      className="w-full h-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>

                  <div className="px-4 py-2.5 bg-white border-t border-slate-100 text-[11px] text-slate-600 leading-snug">
                    {officeAddress}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
