import React, { useMemo, useState } from 'react';
import { Hotel as HotelIcon, MapPin, Plane, Search, X } from 'lucide-react';
import { Country, CurrencyCode, Flight, Hotel } from '../types/travel';
import { ALL_COUNTRIES } from '../data/countries';
import { formatCurrency } from '../services/apiArchitecture';

interface GlobalSearchModalProps {
  flights: Flight[];
  hotels: Hotel[];
  currency: CurrencyCode;
  onClose: () => void;
  onSelectCountry: (id: string) => void;
  onJumpToFlight: (destinationCity: string) => void;
  onJumpToHotel: (city: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  flights,
  hotels,
  currency,
  onClose,
  onSelectCountry,
  onJumpToFlight,
  onJumpToHotel,
}) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        countries: ALL_COUNTRIES.filter((c) => c.popular).slice(0, 6),
        hotels: hotels.slice(0, 3),
        flights: flights.slice(0, 3),
      };
    }
    return {
      countries: ALL_COUNTRIES.filter(
        (c) =>
          c.nameUz.toLowerCase().includes(q) ||
          c.capitalUz.toLowerCase().includes(q) ||
          c.continent.toLowerCase().includes(q)
      ).slice(0, 6),
      hotels: hotels
        .filter(
          (h) =>
            h.name.toLowerCase().includes(q) ||
            h.cityUz.toLowerCase().includes(q) ||
            h.countryUz.toLowerCase().includes(q)
        )
        .slice(0, 4),
      flights: flights
        .filter(
          (f) =>
            f.destinationCity.toLowerCase().includes(q) ||
            f.originCity.toLowerCase().includes(q) ||
            f.airline.name.toLowerCase().includes(q)
        )
        .slice(0, 4),
    };
  }, [query, hotels, flights]);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#101C2C]/70 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Global qidiruv"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-[#E8EDF2] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-[#E8EDF2] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#3286C8] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Davlat, poytaxt, mehmonxona yoki aviareys izlang..."
            className="flex-1 text-sm sm:text-base text-[#101C2C] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Yopish"
            className="p-1.5 rounded-lg hover:bg-[#E8EDF2] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          {results.countries.length > 0 && (
            <div>
              <p className="text-[11px] font-bold text-[#172A40]/55 uppercase tracking-wider mb-2">
                Davlatlar
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {results.countries.map((c: Country) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectCountry(c.id);
                    }}
                    className="p-2.5 rounded-xl hover:bg-[#F8F9FA] border border-transparent hover:border-[#E8EDF2] flex items-center justify-between text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl">{c.flag}</span>
                      <div>
                        <p className="text-sm font-bold text-[#101C2C]">{c.nameUz}</p>
                        <p className="text-xs text-[#172A40]/60">{c.capitalUz}</p>
                      </div>
                    </div>
                    <MapPin className="w-4 h-4 text-[#3286C8]" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.flights.length > 0 && (
            <div>
              <p className="text-[11px] font-bold text-[#172A40]/55 uppercase tracking-wider mb-2">
                Aviareyslar
              </p>
              <div className="space-y-1.5">
                {results.flights.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onJumpToFlight(f.destinationCity);
                    }}
                    className="w-full p-2.5 rounded-xl hover:bg-[#F8F9FA] flex items-center justify-between text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <Plane className="w-4 h-4 text-[#3286C8]" />
                      <span className="text-sm font-semibold text-[#101C2C]">
                        {f.originCity} → {f.destinationCity} ({f.airline.name})
                      </span>
                    </div>
                    <span className="text-xs font-bold text-[#3286C8] tabular-nums">
                      {formatCurrency(f.priceUsd, currency)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.hotels.length > 0 && (
            <div>
              <p className="text-[11px] font-bold text-[#172A40]/55 uppercase tracking-wider mb-2">
                Mehmonxonalar
              </p>
              <div className="space-y-1.5">
                {results.hotels.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onJumpToHotel(h.cityUz);
                    }}
                    className="w-full p-2.5 rounded-xl hover:bg-[#F8F9FA] flex items-center justify-between text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <HotelIcon className="w-4 h-4 text-[#C6A66B]" />
                      <span className="text-sm font-semibold text-[#101C2C]">
                        {h.name} · {h.cityUz}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-[#101C2C] tabular-nums">
                      {formatCurrency(h.pricePerNightUsd, currency)} / kecha
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.countries.length === 0 &&
            results.flights.length === 0 &&
            results.hotels.length === 0 && (
              <p className="text-center text-sm text-[#172A40]/65 py-6">
                “{query}” bo‘yicha natija topilmadi.
              </p>
            )}
        </div>
      </div>
    </div>
  );
};
