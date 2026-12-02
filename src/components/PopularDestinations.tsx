import React, { useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Heart, MapPin, Star, Tag } from 'lucide-react';
import { CurrencyCode, Destination, LanguageCode } from '../types/travel';
import { UI_COPY } from '../data/i18n';
import { formatCurrency } from '../services/apiArchitecture';
import { DestinationVisual } from './DestinationVisual';

interface PopularDestinationsProps {
  destinations: Destination[];
  currency: CurrencyCode;
  language: LanguageCode;
  favorites: string[];
  onToggleFavorite: (countryId: string) => void;
  onSelectDestination: (countryId: string) => void;
}

export const PopularDestinations: React.FC<PopularDestinationsProps> = ({
  destinations,
  currency,
  language,
  favorites,
  onToggleFavorite,
  onSelectDestination,
}) => {
  const t = UI_COPY[language];
  const [showAll, setShowAll] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'carousel'>('grid');
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const visibleItems = showAll ? destinations : destinations.slice(0, 8);

  const scrollCarousel = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const step = 340;
    scrollRef.current.scrollBy({
      left: dir === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  return (
    <section id="destinations" className="py-16 sm:py-24 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Centered / Clean Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2
              className="text-3xl sm:text-4xl font-bold text-[#101C2C] tracking-tight mb-2"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {t.popularTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#172A40]/70">{t.popularSubtitle}</p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <div className="inline-flex items-center p-1 bg-[#E8EDF2]/80 rounded-lg">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#101C2C] shadow-sm'
                    : 'text-[#172A40]/70 hover:text-[#101C2C]'
                }`}
              >
                To‘r ko‘rinish
              </button>
              <button
                type="button"
                onClick={() => setViewMode('carousel')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  viewMode === 'carousel'
                    ? 'bg-white text-[#101C2C] shadow-sm'
                    : 'text-[#172A40]/70 hover:text-[#101C2C]'
                }`}
              >
                Karusel
              </button>
            </div>

            {viewMode === 'carousel' && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollCarousel('left')}
                  aria-label="Oldingi manzillar"
                  className="p-2 rounded-lg border border-[#E8EDF2] bg-white hover:bg-[#E8EDF2] text-[#101C2C] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel('right')}
                  aria-label="Keyingi manzillar"
                  className="p-2 rounded-lg border border-[#E8EDF2] bg-white hover:bg-[#E8EDF2] text-[#101C2C] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Cards Layout */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleItems.map((dest) => {
              const isFav = favorites.includes(dest.countryId);
              return (
                <article
                  key={dest.id}
                  onClick={() => onSelectDestination(dest.countryId)}
                  className="group bg-white rounded-2xl overflow-hidden border border-[#E8EDF2] hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col"
                >
                  <div className="relative h-56 overflow-hidden">
                    <DestinationVisual
                      imageUrl={dest.imageUrl}
                      motif={dest.motif}
                      title={dest.titleUz}
                      seedKey={dest.id}
                      className="w-full h-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101C2C]/45 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(dest.countryId);
                      }}
                      aria-label={`${dest.cityUz}ni sevimlilarga qo‘shish`}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-sm transition-transform active:scale-95 cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 transition-colors ${
                          isFav ? 'fill-[#C6A66B] text-[#C6A66B]' : 'text-[#101C2C]'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Clean Screenshot-1 inspired metadata footer */}
                  <div className="p-4 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <div className="flex items-center gap-1.5 text-sm font-bold text-[#101C2C] mb-1">
                        <MapPin className="w-3.5 h-3.5 text-[#3286C8] shrink-0" />
                        <span className="truncate">
                          {dest.countryUz} · {dest.cityUz}
                        </span>
                      </div>
                      <p className="text-xs text-[#172A40]/65 line-clamp-2 mb-3">
                        {dest.shortDescUz}
                      </p>
                    </div>

                    <div className="flex items-end justify-between pt-2 border-t border-[#E8EDF2]/70">
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center gap-1.5 text-[#101C2C] font-semibold tabular-nums">
                          <Tag className="w-3.5 h-3.5 text-[#C6A66B]" />
                          <span>{formatCurrency(dest.priceUsd, currency)} dan</span>
                        </div>
                        <div className="flex items-center gap-1 text-[#172A40]/75 tabular-nums">
                          <Star className="w-3.5 h-3.5 fill-[#C6A66B] text-[#C6A66B]" />
                          <span className="font-semibold">{dest.rating}</span>
                        </div>
                      </div>

                      <span
                        className="w-8 h-8 rounded-lg bg-[#F8F9FA] group-hover:bg-[#101C2C] text-[#101C2C] group-hover:text-white flex items-center justify-center transition-colors"
                        aria-hidden="true"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory"
          >
            {destinations.map((dest) => {
              const isFav = favorites.includes(dest.countryId);
              return (
                <article
                  key={dest.id}
                  onClick={() => onSelectDestination(dest.countryId)}
                  className="group min-w-[290px] sm:min-w-[310px] snap-start bg-white rounded-2xl overflow-hidden border border-[#E8EDF2] hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col"
                >
                  <div className="relative h-56 overflow-hidden">
                    <DestinationVisual
                      imageUrl={dest.imageUrl}
                      motif={dest.motif}
                      title={dest.titleUz}
                      seedKey={dest.id}
                      className="w-full h-full"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(dest.countryId);
                      }}
                      aria-label={`${dest.cityUz}ni sevimlilarga qo‘shish`}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-sm cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          isFav ? 'fill-[#C6A66B] text-[#C6A66B]' : 'text-[#101C2C]'
                        }`}
                      />
                    </button>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 text-sm font-bold text-[#101C2C] mb-1">
                        <MapPin className="w-3.5 h-3.5 text-[#3286C8]" />
                        <span className="truncate">
                          {dest.countryUz} · {dest.cityUz}
                        </span>
                      </div>
                      <p className="text-xs text-[#172A40]/65 line-clamp-2 mb-3">
                        {dest.shortDescUz}
                      </p>
                    </div>
                    <div className="flex items-end justify-between pt-2 border-t border-[#E8EDF2]/70">
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center gap-1.5 font-semibold text-[#101C2C] tabular-nums">
                          <Tag className="w-3.5 h-3.5 text-[#C6A66B]" />
                          <span>{formatCurrency(dest.priceUsd, currency)} dan</span>
                        </div>
                        <div className="flex items-center gap-1 text-[#172A40]/75 tabular-nums">
                          <Star className="w-3.5 h-3.5 fill-[#C6A66B] text-[#C6A66B]" />
                          <span className="font-semibold">{dest.rating}</span>
                        </div>
                      </div>
                      <span className="w-8 h-8 rounded-lg bg-[#F8F9FA] group-hover:bg-[#101C2C] text-[#101C2C] group-hover:text-white flex items-center justify-center transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {viewMode === 'grid' && destinations.length > 8 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="px-7 py-2.5 rounded-xl bg-[#E8EDF2] hover:bg-[#101C2C] text-[#101C2C] hover:text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {showAll ? 'Qisqartirish' : 'Ko‘proq ko‘rish'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
