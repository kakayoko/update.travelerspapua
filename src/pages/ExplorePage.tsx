import { useEffect, useMemo, useState } from 'react';
import {
  Anchor,
  BedDouble,
  Car,
  CarFront,
  Compass,
  LayoutGrid,
  MapPin,
  Ship,
  ShoppingBag,
  Waves,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getLocalizedCategory } from '../utils/localize';
import { ServiceCard } from '../components/ServiceCard';

const PAGE_SIZE = 9;

function getCategoryIcon(slug: string) {
  switch (slug) {
    case 'homestay-resort':
      return BedDouble;
    case 'diving-snorkeling':
      return Waves;
    case 'open-private-trip':
      return Compass;
    case 'tiket-kapal':
      return Ship;
    case 'transportasi-waisai':
      return Car;
    case 'transportasi-sorong':
      return CarFront;
    case 'merchandise-oleh-oleh':
      return ShoppingBag;
    case 'transportasi-speedboat':
      return Anchor;
    default:
      return MapPin;
  }
}

export function ExplorePage() {
  const { data, locale, t, currentPath } = useApp();
  const categories = data?.categories || [];
  const services = data?.services || [];

  const initialCat = useMemo(() => {
    const query = currentPath.split('?')[1] || '';
    const params = new URLSearchParams(query);
    return params.get('category') || 'all';
  }, [currentPath]);

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setSelectedCategory(initialCat);
    setPage(1);
  }, [initialCat]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    services.forEach((s) => {
      if (s.category_slug) {
        counts.set(s.category_slug, (counts.get(s.category_slug) || 0) + 1);
      }
    });
    return counts;
  }, [services]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'all') return services;
    return services.filter((s) => s.category_slug === selectedCategory);
  }, [services, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div>
      {/* KATALOG SERVICE */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 mb-8">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#123B67]">
              {t('services.title')}
            </h1>
            <p className="text-base text-slate-600 max-w-2xl">{t('services.subtitle')}</p>
          </div>

          {/* Modern Category Selector Buttons */}
          <div
            role="group"
            aria-label={t('services.all_categories')}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5 sm:gap-3 mb-9"
          >
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setPage(1);
              }}
              aria-pressed={selectedCategory === 'all'}
              className={`group flex items-center gap-3 p-3 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-br from-[#123B67] to-[#1687C9] text-white border-transparent shadow-md shadow-[#1687C9]/20 -translate-y-0.5'
                  : 'bg-white text-[#123B67] border-slate-200/90 hover:border-[#1687C9]/60 hover:bg-sky-50/40 hover:shadow-sm'
              }`}
            >
              <span
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-white/15 text-white'
                    : 'bg-sky-50 text-[#1687C9] group-hover:bg-[#1687C9] group-hover:text-white'
                }`}
              >
                <LayoutGrid className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs sm:text-[13px] font-semibold leading-snug line-clamp-2">
                  {t('services.all_categories')}
                </span>
                <span
                  className={`block text-[11px] font-mono tabular-nums mt-0.5 ${
                    selectedCategory === 'all' ? 'text-sky-100' : 'text-slate-400'
                  }`}
                >
                  {services.length}
                </span>
              </span>
            </button>

            {categories.map((cat) => {
              const Icon = getCategoryIcon(cat.slug);
              const isSelected = selectedCategory === cat.slug;
              const count = categoryCounts.get(cat.slug) || 0;
              const localizedName = getLocalizedCategory(cat, locale).name;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.slug);
                    setPage(1);
                  }}
                  aria-pressed={isSelected}
                  className={`group flex items-center gap-3 p-3 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#123B67] to-[#1687C9] text-white border-transparent shadow-md shadow-[#1687C9]/20 -translate-y-0.5'
                      : 'bg-white text-[#123B67] border-slate-200/90 hover:border-[#1687C9]/60 hover:bg-sky-50/40 hover:shadow-sm'
                  }`}
                >
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-white/15 text-white'
                        : 'bg-sky-50 text-[#1687C9] group-hover:bg-[#1687C9] group-hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs sm:text-[13px] font-semibold leading-snug line-clamp-2">
                      {localizedName}
                    </span>
                    <span
                      className={`block text-[11px] font-mono tabular-nums mt-0.5 ${
                        isSelected ? 'text-sky-100' : 'text-slate-400'
                      }`}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {paginated.length === 0 ? (
            <div className="py-16 text-center border border-slate-200 rounded-2xl bg-slate-50/50 space-y-3">
              <p className="text-sm text-slate-600">{t('services.empty')}</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setPage(1);
                }}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#1687C9] rounded-lg cursor-pointer"
              >
                {t('services.reset_filter')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginated.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-10">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  className={`w-9 h-9 rounded-lg text-xs font-mono font-semibold cursor-pointer ${
                    page === num
                      ? 'bg-[#123B67] text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
