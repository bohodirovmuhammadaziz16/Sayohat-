import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Heart,
  Hotel as HotelIcon,
  MapPin,
  Plane,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { Continent, Country, CurrencyCode, Hotel, LanguageCode } from '../types/travel';
import { ALL_COUNTRIES, CONTINENTS } from '../data/countries';
import { UI_COPY } from '../data/i18n';
import { formatCurrency } from '../services/apiArchitecture';
import { DestinationVisual } from './DestinationVisual';

interface CountriesExplorerProps {
  currency: CurrencyCode;
  language: LanguageCode;
  favorites: string[];
  hotels: Hotel[];
  selectedCountryId: string | null;
  onSelectCountry: (id: string | null) => void;
  onToggleFavorite: (id: string) => void;
  onPlanFlightToCountry: (country: Country) => void;
  onPlanHotelInCountry: (country: Country) => void;
}

export const CountriesExplorer: React.FC<CountriesExplorerProps> = ({
  currency,
  language,
  favorites,
  hotels,
  selectedCountryId,
  onSelectCountry,
  onToggleFavorite,
  onPlanFlightToCountry,
  onPlanHotelInCountry,
}) => {
  const t = UI_COPY[language];
  const [search, setSearch] = useState('');
  const [continent, setContinent] = useState<'Barchasi' | Continent>('Barchasi');
  const [onlyPopular, setOnlyPopular] = useState(false);
  const [sortBy, setSortBy] = useState<'popular' | 'az' | 'za' | 'price'>('popular');
  const [visibleCount, setVisibleCount] = useState(12);

  const filteredCountries = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = ALL_COUNTRIES.filter((c) => {
      const matchSearch =
        !q ||
        c.nameUz.toLowerCase().includes(q) ||
        c.capitalUz.toLowerCase().includes(q) ||
        c.citiesUz.some((city) => city.toLowerCase().includes(q));
      const matchContinent = continent === 'Barchasi' || c.continent === continent;
      const matchPopular = !onlyPopular || c.popular;
      return matchSearch && matchContinent && matchPopular;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'az') return a.nameUz.localeCompare(b.nameUz, 'uz');
      if (sortBy === 'za') return b.nameUz.localeCompare(a.nameUz, 'uz');
      if (sortBy === 'price') return a.startingPriceUsd - b.startingPriceUsd;
      // popular first, then alphabetical
      if (a.popular !== b.popular) return a.popular ? -1 : 1;
      return a.nameUz.localeCompare(b.nameUz, 'uz');
    });
  }, [search, continent, onlyPopular, sortBy]);

  const activeCountry = useMemo(
    () => ALL_COUNTRIES.find((c) => c.id === selectedCountryId) || null,
    [selectedCountryId]
  );

  const relatedHotels = useMemo(() => {
    if (!activeCountry) return [];
    const matched = hotels.filter((h) => h.countryId === activeCountry.id);
    return matched.length > 0 ? matched : hotels.slice(0, 2);
  }, [activeCountry, hotels]);

  const displayed = filteredCountries.slice(0, visibleCount);

  return (
    <section id="countries" className="py-16 sm:py-24 bg-white border-y border-[#E8EDF2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#3286C8] tracking-wide mb-2">
              Global Atlas · {ALL_COUNTRIES.length} ta davlat
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#101C2C] tracking-tight mb-2">
              {t.countriesTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#172A40]/70 max-w-2xl">
              {t.countriesSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-[#172A40]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setVisibleCount(12);
                }}
                placeholder="Davlat yoki poytaxt izlash..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E8EDF2] bg-[#F8F9FA] text-sm text-[#101C2C] focus:outline-none focus:border-[#3286C8] focus:bg-white"
              />
            </div>

            <select
              aria-label="Saralash"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'popular' | 'az' | 'za' | 'price')}
              className="px-3.5 py-2.5 rounded-xl border border-[#E8EDF2] bg-[#F8F9FA] text-sm font-medium text-[#101C2C] focus:outline-none focus:border-[#3286C8] cursor-pointer"
            >
              <option value="popular">Ommabop bo‘yicha</option>
              <option value="az">Alifbo (A — Z)</option>
              <option value="za">Alifbo (Z — A)</option>
              <option value="price">Arzon narxdan</option>
            </select>

            <button
              type="button"
              onClick={() => {
                setOnlyPopular((p) => !p);
                setVisibleCount(12);
              }}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                onlyPopular
                  ? 'bg-[#101C2C] text-white border-[#101C2C]'
                  : 'bg-[#F8F9FA] text-[#172A40] border-[#E8EDF2] hover:bg-[#E8EDF2]/70'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C6A66B]" />
              <span>Mashhur davlatlar</span>
            </button>
          </div>
        </div>

        {/* Continent Filter Bar */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-8">
          <button
            type="button"
            onClick={() => {
              setContinent('Barchasi');
              setVisibleCount(12);
            }}
            className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              continent === 'Barchasi'
                ? 'bg-[#3286C8] text-white'
                : 'bg-[#F8F9FA] text-[#172A40] hover:bg-[#E8EDF2]'
            }`}
          >
            Barchasi ({ALL_COUNTRIES.length})
          </button>
          {CONTINENTS.map((cont) => {
            const count = ALL_COUNTRIES.filter((c) => c.continent === cont).length;
            return (
              <button
                key={cont}
                type="button"
                onClick={() => {
                  setContinent(cont);
                  setVisibleCount(12);
                }}
                className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  continent === cont
                    ? 'bg-[#3286C8] text-white'
                    : 'bg-[#F8F9FA] text-[#172A40] hover:bg-[#E8EDF2]'
                }`}
              >
                {cont} ({count})
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredCountries.length === 0 ? (
          <div className="py-16 text-center rounded-2xl border border-[#E8EDF2] bg-[#F8F9FA]">
            <p className="text-base font-semibold text-[#101C2C] mb-2">
              Mos davlat topilmadi
            </p>
            <p className="text-sm text-[#172A40]/65 mb-4">
              Qidiruv so‘zini o‘zgartirib yoki qit’a filtrini tozalab ko‘ring.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setContinent('Barchasi');
                setOnlyPopular(false);
              }}
              className="px-4 py-2 rounded-lg bg-[#101C2C] text-white text-xs font-semibold cursor-pointer"
            >
              Filtrlarni tozalash
            </button>
          </div>
        ) : (
          <>
            {/* Country Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {displayed.map((country) => {
                const isFav = favorites.includes(country.id);
                return (
                  <article
                    key={country.id}
                    className="group rounded-2xl border border-[#E8EDF2] bg-[#F8F9FA] hover:bg-white hover:shadow-lg transition-all duration-200 overflow-hidden flex flex-col"
                  >
                    <div
                      onClick={() => onSelectCountry(country.id)}
                      className="relative h-44 cursor-pointer overflow-hidden"
                    >
                      <DestinationVisual
                        imageUrl={country.imageUrl}
                        motif={country.motif}
                        title={`${country.nameUz} — ${country.capitalUz}`}
                        seedKey={country.code + country.nameUz}
                        className="w-full h-full"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#101C2C]/80 via-[#101C2C]/20 to-transparent" />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavorite(country.id);
                        }}
                        aria-label={`${country.nameUz}ni saqlash`}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-sm cursor-pointer"
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            isFav ? 'fill-[#C6A66B] text-[#C6A66B]' : 'text-[#101C2C]'
                          }`}
                        />
                      </button>

                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <div className="flex items-center gap-2">
                          <span className="text-xl leading-none" aria-hidden="true">
                            {country.flag}
                          </span>
                          <h3 className="text-base font-bold truncate">{country.nameUz}</h3>
                        </div>
                        <p className="text-xs text-[#E8EDF2]/85 mt-0.5 truncate">
                          Poytaxt: {country.capitalUz} · {country.continent}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs text-[#172A40]/75 line-clamp-2 mb-3 leading-relaxed">
                          {country.descriptionUz}
                        </p>
                        <p className="text-[11px] text-[#172A40]/60 truncate mb-3">
                          Manzillar: {country.citiesUz.slice(0, 3).join(', ')}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-[#E8EDF2]">
                        <span className="text-xs font-bold text-[#101C2C] tabular-nums">
                          {formatCurrency(country.startingPriceUsd, currency)} dan
                        </span>
                        <button
                          type="button"
                          onClick={() => onSelectCountry(country.id)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#3286C8] hover:text-[#101C2C] transition-colors cursor-pointer"
                        >
                          <span>Batafsil</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Pagination controls */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {visibleCount < filteredCountries.length && (
                <button
                  type="button"
                  onClick={() => setVisibleCount((v) => v + 24)}
                  className="px-6 py-2.5 rounded-xl bg-[#101C2C] hover:bg-[#172A40] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Yana davlatlarni ko‘rish ({filteredCountries.length - visibleCount} ta qoldi)
                </button>
              )}
              {visibleCount < filteredCountries.length && filteredCountries.length <= 195 && (
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredCountries.length)}
                  className="px-6 py-2.5 rounded-xl border border-[#E8EDF2] bg-[#F8F9FA] hover:bg-[#E8EDF2] text-[#101C2C] text-sm font-semibold transition-colors cursor-pointer"
                >
                  Barchasini ko‘rsatish ({filteredCountries.length})
                </button>
              )}
            </div>
          </>
        )}
      </div>

      {/* Country Detail Modal */}
      {activeCountry && (
        <div
          className="fixed inset-0 z-50 bg-[#101C2C]/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeCountry.nameUz}
          onClick={() => onSelectCountry(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#E8EDF2]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 sm:h-72">
              <DestinationVisual
                imageUrl={activeCountry.imageUrl}
                motif={activeCountry.motif}
                title={activeCountry.nameUz}
                seedKey={activeCountry.code + activeCountry.nameUz}
                className="w-full h-full"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101C2C]/85 via-[#101C2C]/30 to-transparent" />
              <button
                type="button"
                onClick={() => onSelectCountry(null)}
                aria-label="Yopish"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#101C2C] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-3xl">{activeCountry.flag}</span>
                  <h3 className="text-2xl sm:text-3xl font-bold">{activeCountry.nameUz}</h3>
                </div>
                <p className="text-sm text-[#E8EDF2]/90">
                  Poytaxt: {activeCountry.capitalUz} · {activeCountry.continent} · Reyting:{' '}
                  {activeCountry.rating}
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h4 className="text-sm font-bold text-[#101C2C] mb-2">Mamlakat haqida</h4>
                <p className="text-sm text-[#172A40]/80 leading-relaxed">
                  {activeCountry.descriptionUz}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EDF2]">
                <div>
                  <span className="block text-xs text-[#172A40]/60 mb-1">Parvoz vaqti</span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101C2C]">
                    <Clock className="w-4 h-4 text-[#3286C8]" />
                    {activeCountry.flightDurationFromTashkent}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#172A40]/60 mb-1">Eng yaxshi mavsum</span>
                  <span className="text-sm font-semibold text-[#101C2C]">
                    {activeCountry.bestSeasonUz}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#172A40]/60 mb-1">Viza tartibi</span>
                  <span className="text-sm font-semibold text-[#101C2C]">
                    {activeCountry.visaInfoUz}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-bold text-[#101C2C] mb-2">Mashhur shaharlar</h4>
                  <ul className="space-y-1.5 text-sm text-[#172A40]/80">
                    {activeCountry.citiesUz.map((city) => (
                      <li key={city} className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#3286C8]" />
                        <span>{city}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#101C2C] mb-2">
                    Diqqatga sazovor joylar
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#172A40]/80">
                    {activeCountry.attractionsUz.map((attr) => (
                      <li key={attr} className="flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-[#C6A66B]" />
                        <span>{attr}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Recommended hotels in / paired with country */}
              <div>
                <h4 className="text-sm font-bold text-[#101C2C] mb-3">
                  Tavsiya etilgan mehmonxonalar
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedHotels.map((hotel) => (
                    <div
                      key={hotel.id}
                      className="flex items-center gap-3 p-3 rounded-xl border border-[#E8EDF2] bg-[#F8F9FA]"
                    >
                      <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0">
                        <DestinationVisual
                          imageUrl={hotel.imageUrl}
                          motif={hotel.motif}
                          title={hotel.name}
                          seedKey={hotel.id}
                          className="w-full h-full"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-[#101C2C] truncate">{hotel.name}</p>
                        <p className="text-xs text-[#172A40]/65 truncate">
                          {hotel.cityUz} · {hotel.stars}★ · {hotel.rating}
                        </p>
                        <p className="text-xs font-semibold text-[#3286C8] mt-1 tabular-nums">
                          {formatCurrency(hotel.pricePerNightUsd, currency)} / kecha
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E8EDF2]">
                <div>
                  <span className="block text-xs text-[#172A40]/60">Taxminiy sayohat narxi</span>
                  <span className="text-xl font-bold text-[#101C2C] tabular-nums">
                    {formatCurrency(activeCountry.startingPriceUsd, currency)} dan
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCountry(null);
                      onPlanHotelInCountry(activeCountry);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E8EDF2] bg-white hover:bg-[#E8EDF2]/60 text-sm font-semibold text-[#101C2C] transition-colors cursor-pointer"
                  >
                    <HotelIcon className="w-4 h-4 text-[#C6A66B]" />
                    <span>Mehmonxona topish</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCountry(null);
                      onPlanFlightToCountry(activeCountry);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3286C8] hover:bg-[#2770aa] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Plane className="w-4 h-4" />
                    <span>Aviabilet qidirish ({activeCountry.airportCode})</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
