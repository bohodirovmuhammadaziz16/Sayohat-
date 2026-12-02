import React, { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  Calendar,
  ChevronDown,
  ChevronUp,
  Info,
  Luggage,
  Plane,
  Search,
  Sparkles,
  Users,
  Zap,
  TrendingDown,
} from 'lucide-react';
import { CabinClass, CurrencyCode, Flight, LanguageCode, TripType } from '../types/travel';
import { AIRLINES } from '../data/travelData';
import { UI_COPY } from '../data/i18n';
import { formatCurrency } from '../services/apiArchitecture';

interface FlightBookingSectionProps {
  flights: Flight[];
  currency: CurrencyCode;
  language: LanguageCode;
  initialOrigin: string;
  initialDestination: string;
  initialCabin: CabinClass;
  initialPassengers: number;
  onStartBooking: (
    flight: Flight,
    cabin: CabinClass,
    passengers: { adults: number; children: number },
    tripType: TripType,
    departDate: string,
    returnDate: string
  ) => void;
}

const PRICE_HISTOGRAM_BARS = [18, 32, 48, 65, 82, 95, 74, 60, 88, 70, 52, 40, 34, 24, 16];

export const FlightBookingSection: React.FC<FlightBookingSectionProps> = ({
  flights,
  currency,
  language,
  initialOrigin,
  initialDestination,
  initialCabin,
  initialPassengers,
  onStartBooking,
}) => {
  const t = UI_COPY[language];

  const [origin, setOrigin] = useState(initialOrigin);
  const [destination, setDestination] = useState(initialDestination);
  const [departDate, setDepartDate] = useState('2026-12-18');
  const [returnDate, setReturnDate] = useState('2026-12-26');
  const [tripType, setTripType] = useState<TripType>('round-trip');
  const [cabin, setCabin] = useState<CabinClass>(initialCabin);
  const [adults, setAdults] = useState(initialPassengers);
  const [children, setChildren] = useState(0);
  const [paxDropdownOpen, setPaxDropdownOpen] = useState(false);

  // Sync external search triggers cleanly
  React.useEffect(() => {
    if (initialOrigin) setOrigin(initialOrigin);
    if (initialDestination) setDestination(initialDestination);
    if (initialCabin) setCabin(initialCabin);
    if (initialPassengers) setAdults(initialPassengers);
  }, [initialOrigin, initialDestination, initialCabin, initialPassengers]);

  // Left sidebar filters
  const [selectedStops, setSelectedStops] = useState<number[]>([]);
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
  const [maxPriceUsd, setMaxPriceUsd] = useState<number>(6000);
  const [maxDurationHours, setMaxDurationHours] = useState<number>(20);
  const [minBaggageKg, setMinBaggageKg] = useState<number>(0);
  const [sortTab, setSortTab] = useState<'recommended' | 'fastest' | 'cheapest'>('recommended');
  const [expandedFlightId, setExpandedFlightId] = useState<string | null>(null);

  const handleSwap = () => {
    const prevOrig = origin;
    setOrigin(destination);
    setDestination(prevOrig);
  };

  const toggleStop = (stopCount: number) => {
    setSelectedStops((prev) =>
      prev.includes(stopCount) ? prev.filter((s) => s !== stopCount) : [...prev, stopCount]
    );
  };

  const toggleAirline = (airlineId: string) => {
    setSelectedAirlines((prev) =>
      prev.includes(airlineId) ? prev.filter((a) => a !== airlineId) : [...prev, airlineId]
    );
  };

  const resetFilters = () => {
    setSelectedStops([]);
    setSelectedAirlines([]);
    setMaxPriceUsd(6000);
    setMaxDurationHours(20);
    setMinBaggageKg(0);
  };

  const filteredFlights = useMemo(() => {
    const qOrig = origin.trim().toLowerCase();
    const qDest = destination.trim().toLowerCase();

    let list = flights.filter((f) => {
      const matchOrig =
        !qOrig ||
        f.originCity.toLowerCase().includes(qOrig) ||
        f.originCode.toLowerCase().includes(qOrig);
      const matchDest =
        !qDest ||
        f.destinationCity.toLowerCase().includes(qDest) ||
        f.destinationCode.toLowerCase().includes(qDest);

      return matchOrig && matchDest;
    });

    // If user typed a city not in the 12 sample routes, show all routes gracefully with a note, or apply sidebar filters
    const usingFallbackRoutes = list.length === 0;
    if (usingFallbackRoutes) {
      list = flights;
    }

    const sidebarFiltered = list.filter((f) => {
      const flightPrice = f.cabinPricesUsd[cabin];
      const matchStops =
        selectedStops.length === 0 ||
        selectedStops.includes(f.stops) ||
        (selectedStops.includes(2) && f.stops >= 2);
      const matchAirline =
        selectedAirlines.length === 0 || selectedAirlines.includes(f.airline.id);
      const matchPrice = flightPrice <= maxPriceUsd;
      const matchDur = f.durationMinutes <= maxDurationHours * 60;
      const matchBag = f.baggageKg >= minBaggageKg;
      return matchStops && matchAirline && matchPrice && matchDur && matchBag;
    });

    const sorted = [...sidebarFiltered].sort((a, b) => {
      if (sortTab === 'cheapest') {
        return a.cabinPricesUsd[cabin] - b.cabinPricesUsd[cabin];
      }
      if (sortTab === 'fastest') {
        return a.durationMinutes - b.durationMinutes;
      }
      // Recommended: balance stops and price
      const scoreA = a.cabinPricesUsd[cabin] + a.stops * 140 + a.durationMinutes * 0.4;
      const scoreB = b.cabinPricesUsd[cabin] + b.stops * 140 + b.durationMinutes * 0.4;
      return scoreA - scoreB;
    });

    return { items: sorted, usingFallbackRoutes };
  }, [
    flights,
    origin,
    destination,
    cabin,
    selectedStops,
    selectedAirlines,
    maxPriceUsd,
    maxDurationHours,
    minBaggageKg,
    sortTab,
  ]);

  const minPriceAll = useMemo(() => {
    if (filteredFlights.items.length === 0) return 0;
    return Math.min(...filteredFlights.items.map((f) => f.cabinPricesUsd[cabin]));
  }, [filteredFlights.items, cabin]);

  const fastestMins = useMemo(() => {
    if (filteredFlights.items.length === 0) return 0;
    return Math.min(...filteredFlights.items.map((f) => f.durationMinutes));
  }, [filteredFlights.items]);

  const formatMins = (mins: number) => `${Math.floor(mins / 60)}s ${mins % 60}daq`;

  return (
    <section id="flights" className="py-16 sm:py-24 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#3286C8] tracking-wide mb-2">
              Xalqaro Aviaqidiruv Tizimi
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#101C2C] tracking-tight">
              {t.flightsTitle}
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#E8EDF2] text-xs text-[#172A40]/80">
            <Info className="w-4 h-4 text-[#3286C8] shrink-0" />
            <span>
              Namoyish (demo) avia jadvali: real chipta rasmiylashtirish vakolatli GDS API orqali
              amalga oshiriladi.
            </span>
          </div>
        </div>

        {/* Screenshot-2 Inspired Top Search Bar */}
        <div className="bg-white rounded-2xl border border-[#E8EDF2] shadow-sm p-4 sm:p-5 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
            {/* Origin & Destination with Swap */}
            <div className="lg:col-span-5 grid grid-cols-[1fr_auto_1fr] gap-2 items-center">
              <div className="rounded-xl border border-[#E8EDF2] bg-[#F8F9FA] px-3 py-2.5 focus-within:border-[#3286C8] focus-within:bg-white">
                <label className="block text-[10px] font-semibold text-[#172A40]/60">Qayerdan</label>
                <div className="flex items-center gap-1.5">
                  <Plane className="w-3.5 h-3.5 text-[#3286C8] shrink-0" />
                  <input
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    placeholder="Toshkent (TAS)"
                    className="w-full text-sm font-semibold text-[#101C2C] bg-transparent focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleSwap}
                aria-label="Yo‘nalishlarni almashtirish"
                className="w-9 h-9 rounded-full border border-[#E8EDF2] bg-white hover:bg-[#3286C8] hover:text-white hover:border-[#3286C8] text-[#3286C8] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeftRight className="w-4 h-4" />
              </button>

              <div className="rounded-xl border border-[#E8EDF2] bg-[#F8F9FA] px-3 py-2.5 focus-within:border-[#3286C8] focus-within:bg-white">
                <label className="block text-[10px] font-semibold text-[#172A40]/60">Qayerga</label>
                <div className="flex items-center gap-1.5">
                  <Plane className="w-3.5 h-3.5 text-[#C6A66B] shrink-0" />
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Barcha shaharlar..."
                    className="w-full text-sm font-semibold text-[#101C2C] bg-transparent focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Dates */}
            <div className="lg:col-span-3 grid grid-cols-2 gap-2">
              <div className="rounded-xl border border-[#E8EDF2] bg-[#F8F9FA] px-3 py-2.5">
                <label className="block text-[10px] font-semibold text-[#172A40]/60">Jo‘nash</label>
                <div className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#172A40]/50 shrink-0" />
                  <input
                    type="date"
                    value={departDate}
                    onChange={(e) => setDepartDate(e.target.value)}
                    className="w-full text-xs font-semibold text-[#101C2C] bg-transparent focus:outline-none tabular-nums"
                  />
                </div>
              </div>
              <div
                className={`rounded-xl border border-[#E8EDF2] bg-[#F8F9FA] px-3 py-2.5 ${
                  tripType === 'one-way' ? 'opacity-45 pointer-events-none' : ''
                }`}
              >
                <label className="block text-[10px] font-semibold text-[#172A40]/60">Qaytish</label>
                <div className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#172A40]/50 shrink-0" />
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    disabled={tripType === 'one-way'}
                    className="w-full text-xs font-semibold text-[#101C2C] bg-transparent focus:outline-none tabular-nums"
                  />
                </div>
              </div>
            </div>

            {/* Passengers Popover */}
            <div className="lg:col-span-2 relative">
              <button
                type="button"
                onClick={() => setPaxDropdownOpen((p) => !p)}
                className="w-full rounded-xl border border-[#E8EDF2] bg-[#F8F9FA] px-3 py-2.5 text-left flex items-center justify-between cursor-pointer"
              >
                <div>
                  <span className="block text-[10px] font-semibold text-[#172A40]/60">
                    Yo‘lovchilar
                  </span>
                  <span className="text-sm font-semibold text-[#101C2C] tabular-nums">
                    {adults + children} nafar
                  </span>
                </div>
                <Users className="w-4 h-4 text-[#172A40]/50" />
              </button>

              {paxDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl border border-[#E8EDF2] shadow-xl p-4 z-20 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-[#101C2C]">Kattalar</p>
                      <p className="text-[11px] text-[#172A40]/60">12+ yosh</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setAdults((a) => Math.max(1, a - 1))}
                        className="w-7 h-7 rounded-lg border border-[#E8EDF2] text-sm font-bold cursor-pointer"
                      >
                        -
                      </button>
                      <span className="w-5 text-center text-sm font-semibold tabular-nums">
                        {adults}
                      </span>
                      <button
                        type="button"
                        onClick={() => setAdults((a) => Math.min(9, a + 1))}
                        className="w-7 h-7 rounded-lg border border-[#E8EDF2] text-sm font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-[#101C2C]">Bolalar</p>
                      <p className="text-[11px] text-[#172A40]/60">2–11 yosh</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setChildren((c) => Math.max(0, c - 1))}
                        className="w-7 h-7 rounded-lg border border-[#E8EDF2] text-sm font-bold cursor-pointer"
                      >
                        -
                      </button>
                      <span className="w-5 text-center text-sm font-semibold tabular-nums">
                        {children}
                      </span>
                      <button
                        type="button"
                        onClick={() => setChildren((c) => Math.min(6, c + 1))}
                        className="w-7 h-7 rounded-lg border border-[#E8EDF2] text-sm font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPaxDropdownOpen(false)}
                    className="w-full py-2 rounded-lg bg-[#101C2C] text-white text-xs font-semibold cursor-pointer"
                  >
                    Tasdiqlash
                  </button>
                </div>
              )}
            </div>

            {/* Search Action */}
            <div className="lg:col-span-2">
              <button
                type="button"
                onClick={() => {
                  // Triggers visual focus to results; filtering is live reactive
                  const el = document.getElementById('flight-results-list');
                  el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#3286C8] hover:bg-[#2770aa] text-white font-semibold text-sm px-4 py-3.5 transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>Qidirish</span>
              </button>
            </div>
          </div>

          {/* Trip Type Radios & Cabin Class Segmented Buttons */}
          <div className="mt-4 pt-4 border-t border-[#E8EDF2] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-[#172A40]">
              {[
                { id: 'round-trip', label: 'Borish-qaytish' },
                { id: 'one-way', label: 'Bir tomonlama' },
                { id: 'multi-city', label: 'Ko‘p shaharli' },
              ].map((opt) => (
                <label key={opt.id} className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="tripType"
                    checked={tripType === opt.id}
                    onChange={() => setTripType(opt.id as TripType)}
                    className="accent-[#3286C8]"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F8F9FA] border border-[#E8EDF2]">
              {(['Ekonom', 'Biznes klass', 'Birinchi klass'] as CabinClass[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCabin(c)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    cabin === c
                      ? 'bg-[#3286C8] text-white shadow-sm'
                      : 'text-[#172A40]/75 hover:text-[#101C2C]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main 2-Column Flight Layout: Left Sidebar Filters + Right Results */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Filter Sidebar */}
          <aside className="lg:col-span-3 bg-white rounded-2xl border border-[#E8EDF2] p-5 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#101C2C]">Filtrlar</h3>
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-[#3286C8] hover:underline cursor-pointer"
              >
                Tozalash
              </button>
            </div>

            {/* Stops Filter */}
            <div className="pt-4 border-t border-[#E8EDF2] space-y-2.5">
              <p className="text-xs font-bold text-[#101C2C]">To‘xtashlar</p>
              {[
                { val: 0, label: 'To‘g‘ridan-to‘g‘ri', price: 345 },
                { val: 1, label: '1 ta to‘xtash', price: 595 },
                { val: 2, label: '2+ to‘xtash', price: 780 },
              ].map((s) => (
                <label
                  key={s.val}
                  className="flex items-center justify-between text-xs text-[#172A40] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedStops.includes(s.val)}
                      onChange={() => toggleStop(s.val)}
                      className="rounded accent-[#3286C8]"
                    />
                    <span>{s.label}</span>
                  </span>
                  <span className="text-[#172A40]/60 tabular-nums">
                    {formatCurrency(s.price, currency)}
                  </span>
                </label>
              ))}
            </div>

            {/* Airlines Filter */}
            <div className="pt-4 border-t border-[#E8EDF2] space-y-2.5">
              <p className="text-xs font-bold text-[#101C2C]">Aviakompaniyalar</p>
              {AIRLINES.map((airline) => {
                const minAirlinePrice = Math.min(
                  ...flights
                    .filter((f) => f.airline.id === airline.id)
                    .map((f) => f.cabinPricesUsd[cabin])
                );
                return (
                  <label
                    key={airline.id}
                    className="flex items-center justify-between text-xs text-[#172A40] cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2 truncate">
                      <input
                        type="checkbox"
                        checked={selectedAirlines.includes(airline.id)}
                        onChange={() => toggleAirline(airline.id)}
                        className="rounded accent-[#3286C8]"
                      />
                      <span className="truncate">{airline.name}</span>
                    </span>
                    <span className="text-[#172A40]/60 tabular-nums shrink-0 ml-2">
                      {formatCurrency(minAirlinePrice, currency)}
                    </span>
                  </label>
                );
              })}
            </div>

            {/* Price Histogram + Slider */}
            <div className="pt-4 border-t border-[#E8EDF2] space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-[#101C2C]">Maksimal narx</p>
                <span className="text-xs font-semibold text-[#3286C8] tabular-nums">
                  {formatCurrency(maxPriceUsd, currency)}
                </span>
              </div>
              <div className="h-12 flex items-end gap-1 px-1" aria-hidden="true">
                {PRICE_HISTOGRAM_BARS.map((height, i) => (
                  <div
                    key={i}
                    style={{ height: `${height}%` }}
                    className={`flex-1 rounded-t-sm transition-colors ${
                      i * 400 <= maxPriceUsd ? 'bg-[#3286C8]' : 'bg-[#E8EDF2]'
                    }`}
                  />
                ))}
              </div>
              <input
                type="range"
                aria-label="Maksimal narx"
                min={350}
                max={6000}
                step={50}
                value={maxPriceUsd}
                onChange={(e) => setMaxPriceUsd(Number(e.target.value))}
                className="w-full accent-[#3286C8]"
              />
            </div>

            {/* Duration Slider */}
            <div className="pt-4 border-t border-[#E8EDF2] space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-[#101C2C]">Parvoz davomiyligi</p>
                <span className="text-xs font-semibold text-[#172A40]/75 tabular-nums">
                  {maxDurationHours} soatgacha
                </span>
              </div>
              <input
                type="range"
                aria-label="Parvoz davomiyligi"
                min={4}
                max={20}
                step={1}
                value={maxDurationHours}
                onChange={(e) => setMaxDurationHours(Number(e.target.value))}
                className="w-full accent-[#3286C8]"
              />
            </div>

            {/* Baggage Filter */}
            <div className="pt-4 border-t border-[#E8EDF2] space-y-2">
              <p className="text-xs font-bold text-[#101C2C]">Bagaj me’yori</p>
              <select
                aria-label="Bagaj me’yori"
                value={minBaggageKg}
                onChange={(e) => setMinBaggageKg(Number(e.target.value))}
                className="w-full rounded-lg border border-[#E8EDF2] bg-[#F8F9FA] px-3 py-2 text-xs font-medium text-[#101C2C]"
              >
                <option value={0}>Barcha variantlar</option>
                <option value={23}>Kamida 23 kg bagaj</option>
                <option value={30}>Kamida 30 kg bagaj</option>
              </select>
            </div>
          </aside>

          {/* Right Flight Results List */}
          <div id="flight-results-list" className="lg:col-span-9 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-bold text-[#101C2C] tabular-nums">
                {filteredFlights.items.length} ta reys topildi
                {filteredFlights.usingFallbackRoutes && destination.trim() !== '' && (
                  <span className="ml-2 text-xs font-normal text-[#172A40]/65">
                    (“{destination}” uchun to‘g‘ridan-to‘g‘ri demo reys topilmadi, mavjud xalqaro
                    reyslar ko‘rsatilmoqda)
                  </span>
                )}
              </p>
              {destination.trim() !== '' && (
                <button
                  type="button"
                  onClick={() => {
                    setOrigin('');
                    setDestination('');
                  }}
                  className="text-xs font-semibold text-[#3286C8] hover:underline cursor-pointer"
                >
                  Barcha yo‘nalishlarni ko‘rsatish
                </button>
              )}
            </div>

            {/* Sort Comparison Tabs (Recommended / Fastest / Cheapest) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 bg-white rounded-2xl border border-[#E8EDF2] overflow-hidden">
              {[
                {
                  id: 'recommended',
                  label: 'Tavsiya etilgan',
                  sub: `${formatCurrency(minPriceAll, currency)} dan`,
                  icon: Sparkles,
                },
                {
                  id: 'fastest',
                  label: 'Eng tezkor',
                  sub: fastestMins ? formatMins(fastestMins) : '—',
                  icon: Zap,
                },
                {
                  id: 'cheapest',
                  label: 'Eng arzon',
                  sub: `${formatCurrency(minPriceAll, currency)} dan`,
                  icon: TrendingDown,
                },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = sortTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSortTab(tab.id as 'recommended' | 'fastest' | 'cheapest')}
                    className={`flex items-center gap-3 px-5 py-3.5 text-left transition-colors border-b-2 sm:border-b-2 cursor-pointer ${
                      active
                        ? 'border-[#3286C8] bg-[#3286C8]/5'
                        : 'border-transparent hover:bg-[#F8F9FA]'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        active ? 'text-[#3286C8]' : 'text-[#172A40]/50'
                      }`}
                    />
                    <div>
                      <p className="text-xs font-bold text-[#101C2C]">{tab.label}</p>
                      <p className="text-[11px] text-[#172A40]/65 tabular-nums">{tab.sub}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Flight Result Cards */}
            {filteredFlights.items.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E8EDF2] p-10 text-center">
                <p className="text-base font-bold text-[#101C2C] mb-1">
                  Tanlangan filtrlar bo‘yicha reys topilmadi
                </p>
                <p className="text-sm text-[#172A40]/65 mb-4">
                  Narx yoki davomiylik chegarasini kengaytirib ko‘ring.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 rounded-lg bg-[#101C2C] text-white text-xs font-semibold cursor-pointer"
                >
                  Filtrlarni tiklash
                </button>
              </div>
            ) : (
              filteredFlights.items.map((flight) => {
                const rawPrice = flight.cabinPricesUsd[cabin];
                const totalPax = adults + children * 0.75;
                const multiplier = tripType === 'round-trip' ? 1.85 : 1;
                const displayPrice = Math.round(rawPrice * multiplier * totalPax);
                const isExpanded = expandedFlightId === flight.id;

                return (
                  <article
                    key={flight.id}
                    className="bg-white rounded-2xl border border-[#E8EDF2] hover:border-[#3286C8]/50 hover:shadow-md transition-all duration-150 overflow-hidden"
                  >
                    <div className="p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                      {/* Airline Brand & Refundability */}
                      <div className="md:col-span-3 flex items-center md:flex-col md:items-start gap-3">
                        <div className="flex items-center gap-2.5">
                          <div
                            className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-extrabold tracking-tight shrink-0"
                            style={{ backgroundColor: flight.airline.color }}
                          >
                            {flight.airline.code}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-[#101C2C] leading-tight">
                              {flight.airline.name}
                            </p>
                            <p className="text-[11px] font-mono text-[#172A40]/60">
                              {flight.flightNumber}
                            </p>
                          </div>
                        </div>
                        <span className="text-[11px] font-medium text-[#172A40]/70">
                          {flight.refundableLabel}
                        </span>
                      </div>

                      {/* Route & Timeline */}
                      <div className="md:col-span-6 grid grid-cols-[auto_1fr_auto] gap-4 items-center">
                        <div>
                          <p className="text-xl font-bold text-[#101C2C] tabular-nums">
                            {flight.departureTime}
                          </p>
                          <p className="text-xs font-semibold text-[#101C2C]">
                            {flight.originCity} ({flight.originCode})
                          </p>
                          <p className="text-[11px] text-[#172A40]/55 truncate max-w-[130px]">
                            {flight.originAirport}
                          </p>
                        </div>

                        <div className="flex flex-col items-center text-center px-2">
                          <span className="text-[11px] font-semibold text-[#172A40]/70 tabular-nums mb-1">
                            {flight.durationLabel}
                          </span>
                          <div className="w-full flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full border border-[#3286C8] bg-white shrink-0" />
                            <div className="flex-1 border-t border-dashed border-[#172A40]/30" />
                            <Plane className="w-3.5 h-3.5 text-[#3286C8] shrink-0" />
                            <div className="flex-1 border-t border-dashed border-[#172A40]/30" />
                            <span className="w-2 h-2 rounded-full bg-[#101C2C] shrink-0" />
                          </div>
                          <span className="text-[11px] text-[#172A40]/65 mt-1">
                            {flight.stops === 0
                              ? 'To‘g‘ridan-to‘g‘ri'
                              : `${flight.stops} ta to‘xtash · ${flight.stopCity}`}
                          </span>
                        </div>

                        <div className="text-right">
                          <p className="text-xl font-bold text-[#101C2C] tabular-nums">
                            {flight.arrivalTime}
                          </p>
                          <p className="text-xs font-semibold text-[#101C2C]">
                            {flight.destinationCity} ({flight.destinationCode})
                          </p>
                          <p className="text-[11px] text-[#172A40]/55 truncate max-w-[130px] ml-auto">
                            {flight.destinationAirport}
                          </p>
                        </div>
                      </div>

                      {/* Price & CTA */}
                      <div className="md:col-span-3 md:border-l md:border-[#E8EDF2] md:pl-5 flex flex-row md:flex-col items-center md:items-end justify-between gap-2">
                        <div className="md:text-right">
                          {flight.tagLabel && (
                            <span className="block text-[11px] font-semibold text-[#3286C8] mb-0.5">
                              {flight.tagLabel}
                            </span>
                          )}
                          <p className="text-2xl font-extrabold text-[#101C2C] tabular-nums">
                            {formatCurrency(displayPrice, currency)}
                          </p>
                          <p className="text-[11px] text-[#172A40]/60">
                            {cabin} · {adults + children} yo‘lovchi
                          </p>
                        </div>

                        <div className="flex items-center gap-2 w-auto md:w-full justify-end">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedFlightId((prev) =>
                                prev === flight.id ? null : flight.id
                              )
                            }
                            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-[#E8EDF2] text-xs font-semibold text-[#172A40] hover:bg-[#F8F9FA] cursor-pointer"
                          >
                            <span>Batafsil</span>
                            {isExpanded ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onStartBooking(
                                { ...flight, priceUsd: displayPrice },
                                cabin,
                                { adults, children },
                                tripType,
                                departDate,
                                returnDate
                              )
                            }
                            className="px-4 py-2 rounded-xl bg-[#3286C8] hover:bg-[#2770aa] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                          >
                            Bron qilish
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Expandable Flight Details */}
                    {isExpanded && (
                      <div className="px-5 py-4 bg-[#F8F9FA] border-t border-[#E8EDF2] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#172A40]">
                        <div>
                          <span className="block font-bold text-[#101C2C] mb-1">
                            Havo kemasi va reys
                          </span>
                          <p>
                            {flight.aircraft} · Reys {flight.flightNumber}
                          </p>
                          <p className="text-[#172A40]/65 mt-0.5">
                            Sayohat turi:{' '}
                            {tripType === 'round-trip'
                              ? 'Borish-qaytish'
                              : tripType === 'one-way'
                              ? 'Bir tomonlama'
                              : 'Ko‘p shaharli'}
                          </p>
                        </div>
                        <div>
                          <span className="block font-bold text-[#101C2C] mb-1">
                            Bagaj imkoniyatlari
                          </span>
                          <p className="inline-flex items-center gap-1.5">
                            <Luggage className="w-3.5 h-3.5 text-[#3286C8]" />
                            <span>
                              Yukxona: {flight.baggageKg} kg · Qo‘l yuki: {flight.carryOnKg} kg
                            </span>
                          </p>
                        </div>
                        <div>
                          <span className="block font-bold text-[#101C2C] mb-1">
                            Tarif shartlari
                          </span>
                          <p>{flight.refundableLabel} · Demo jadval ma’lumoti</p>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
