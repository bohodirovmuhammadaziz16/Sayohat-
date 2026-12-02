import React, { useState } from 'react';
import { Calendar, Compass, Hotel, MapPin, Plane, Search, Users } from 'lucide-react';
import { CabinClass, LanguageCode } from '../types/travel';
import { UI_COPY } from '../data/i18n';
import { TRAVEL_IMAGES } from '../assets/travelImages';

interface HeroSectionProps {
  language: LanguageCode;
  onSearchFlights: (params: {
    origin: string;
    destination: string;
    departDate: string;
    returnDate: string;
    passengers: number;
    cabin: CabinClass;
  }) => void;
  onSearchHotels: (params: { location: string; checkIn: string; checkOut: string; guests: number }) => void;
  onSearchPackages: (category: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  language,
  onSearchFlights,
  onSearchHotels,
  onSearchPackages,
}) => {
  const t = UI_COPY[language];
  const [activeTab, setActiveTab] = useState<'flight' | 'hotel' | 'package'>('flight');

  // Flight state
  const [origin, setOrigin] = useState('Toshkent (TAS)');
  const [destination, setDestination] = useState('Istanbul (IST)');
  const [departDate, setDepartDate] = useState('2026-12-18');
  const [returnDate, setReturnDate] = useState('2026-12-26');
  const [passengers, setPassengers] = useState(1);
  const [cabin, setCabin] = useState<CabinClass>('Ekonom');

  // Hotel state
  const [hotelLoc, setHotelLoc] = useState('Parij');
  const [checkIn, setCheckIn] = useState('2026-12-20');
  const [checkOut, setCheckOut] = useState('2026-12-25');
  const [guests, setGuests] = useState(2);

  // Package state
  const [pkgCategory, setPkgCategory] = useState('Barchasi');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 'flight') {
      onSearchFlights({
        origin: origin.split('(')[0].trim(),
        destination: destination.split('(')[0].trim(),
        departDate,
        returnDate,
        passengers,
        cabin,
      });
    } else if (activeTab === 'hotel') {
      onSearchHotels({
        location: hotelLoc,
        checkIn,
        checkOut,
        guests,
      });
    } else {
      onSearchPackages(pkgCategory);
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[620px] lg:min-h-[680px] flex items-center py-14 sm:py-20 overflow-hidden bg-[#101C2C]"
    >
      {/* Full-width Cinematic Destination Photography */}
      <img
        src={TRAVEL_IMAGES.heroPanorama}
        alt="Amalfi sohili va O‘rta yer dengizi panoramasi"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      {/* Measured Contrast Scrim */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#101C2C]/75 via-[#101C2C]/55 to-[#101C2C]/85" />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-sm sm:text-base font-medium text-[#C6A66B] tracking-wide mb-3">
            {t.heroTagline}
          </p>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-4"
            style={{ textWrap: 'balance' }}
          >
            {t.heroHeadline}
          </h1>
          <p className="text-base sm:text-lg text-[#E8EDF2]/90 max-w-2xl leading-relaxed">
            {t.heroDesc}
          </p>
        </div>

        {/* Glassmorphic Travel Search Panel */}
        <div className="glass-panel rounded-2xl shadow-2xl border border-white/40 p-4 sm:p-6">
          {/* Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-5 pb-4 border-b border-[#E8EDF2]">
            <button
              type="button"
              onClick={() => setActiveTab('flight')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'flight'
                  ? 'bg-[#101C2C] text-white'
                  : 'text-[#172A40] hover:bg-[#E8EDF2]'
              }`}
            >
              <Plane className="w-4 h-4" />
              <span>{t.tabFlight}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('hotel')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'hotel'
                  ? 'bg-[#101C2C] text-white'
                  : 'text-[#172A40] hover:bg-[#E8EDF2]'
              }`}
            >
              <Hotel className="w-4 h-4" />
              <span>{t.tabHotel}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('package')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'package'
                  ? 'bg-[#101C2C] text-white'
                  : 'text-[#172A40] hover:bg-[#E8EDF2]'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>{t.tabPackage}</span>
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {activeTab === 'flight' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                <div className="bg-white rounded-xl border border-[#E8EDF2] px-3.5 py-2.5 focus-within:border-[#3286C8]">
                  <label className="block text-[11px] font-semibold text-[#172A40]/60 mb-1">
                    Qayerdan?
                  </label>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#3286C8] shrink-0" />
                    <input
                      type="text"
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                      placeholder="Toshkent (TAS)"
                      className="w-full text-sm font-semibold text-[#101C2C] focus:outline-none bg-transparent"
                    />
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-[#E8EDF2] px-3.5 py-2.5 focus-within:border-[#3286C8]">
                  <label className="block text-[11px] font-semibold text-[#172A40]/60 mb-1">
                    Qayerga?
                  </label>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#C6A66B] shrink-0" />
                    <input
                      type="text"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="Istanbul, Parij, Dubay..."
                      className="w-full text-sm font-semibold text-[#101C2C] focus:outline-none bg-transparent"
                    />
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-[#E8EDF2] px-3.5 py-2.5 focus-within:border-[#3286C8]">
                  <label className="block text-[11px] font-semibold text-[#172A40]/60 mb-1">
                    Jo‘nash sanasi
                  </label>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#172A40]/50 shrink-0" />
                    <input
                      type="date"
                      value={departDate}
                      onChange={(e) => setDepartDate(e.target.value)}
                      className="w-full text-xs font-semibold text-[#101C2C] focus:outline-none bg-transparent tabular-nums"
                    />
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-[#E8EDF2] px-3.5 py-2.5 focus-within:border-[#3286C8]">
                  <label className="block text-[11px] font-semibold text-[#172A40]/60 mb-1">
                    Qaytish sanasi
                  </label>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#172A40]/50 shrink-0" />
                    <input
                      type="date"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="w-full text-xs font-semibold text-[#101C2C] focus:outline-none bg-transparent tabular-nums"
                    />
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-[#E8EDF2] px-3.5 py-2.5 focus-within:border-[#3286C8]">
                  <label className="block text-[11px] font-semibold text-[#172A40]/60 mb-1">
                    Yo‘lovchilar va klass
                  </label>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#172A40]/50 shrink-0" />
                    <select
                      aria-label="Yo‘lovchilar soni"
                      value={passengers}
                      onChange={(e) => setPassengers(Number(e.target.value))}
                      className="text-xs font-semibold text-[#101C2C] bg-transparent focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n} nafar
                        </option>
                      ))}
                    </select>
                    <span className="text-[#E8EDF2]">|</span>
                    <select
                      aria-label="Sayohat klassi"
                      value={cabin}
                      onChange={(e) => setCabin(e.target.value as CabinClass)}
                      className="w-full text-xs font-semibold text-[#101C2C] bg-transparent focus:outline-none truncate"
                    >
                      <option value="Ekonom">Ekonom</option>
                      <option value="Biznes klass">Biznes klass</option>
                      <option value="Birinchi klass">Birinchi klass</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#3286C8] hover:bg-[#2770aa] text-white font-semibold text-sm px-5 py-3.5 transition-colors shadow-sm cursor-pointer whitespace-nowrap"
                >
                  <Search className="w-4 h-4" />
                  <span>{t.searchAction}</span>
                </button>
              </div>
            )}

            {activeTab === 'hotel' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <div className="bg-white rounded-xl border border-[#E8EDF2] px-3.5 py-2.5">
                  <label className="block text-[11px] font-semibold text-[#172A40]/60 mb-1">
                    Shahar yoki davlat
                  </label>
                  <input
                    type="text"
                    value={hotelLoc}
                    onChange={(e) => setHotelLoc(e.target.value)}
                    placeholder="Parij, Dubay, Maldiv..."
                    className="w-full text-sm font-semibold text-[#101C2C] focus:outline-none"
                  />
                </div>
                <div className="bg-white rounded-xl border border-[#E8EDF2] px-3.5 py-2.5">
                  <label className="block text-[11px] font-semibold text-[#172A40]/60 mb-1">
                    Kirish sanasi
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full text-xs font-semibold text-[#101C2C] focus:outline-none tabular-nums"
                  />
                </div>
                <div className="bg-white rounded-xl border border-[#E8EDF2] px-3.5 py-2.5">
                  <label className="block text-[11px] font-semibold text-[#172A40]/60 mb-1">
                    Chiqish sanasi
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full text-xs font-semibold text-[#101C2C] focus:outline-none tabular-nums"
                  />
                </div>
                <div className="bg-white rounded-xl border border-[#E8EDF2] px-3.5 py-2.5">
                  <label className="block text-[11px] font-semibold text-[#172A40]/60 mb-1">
                    Mehmonlar soni
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full text-sm font-semibold text-[#101C2C] bg-transparent focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} mehmon
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#3286C8] hover:bg-[#2770aa] text-white font-semibold text-sm px-5 py-3.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Search className="w-4 h-4" />
                  <span>{t.searchAction}</span>
                </button>
              </div>
            )}

            {activeTab === 'package' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2 bg-white rounded-xl border border-[#E8EDF2] px-4 py-2.5">
                  <label className="block text-[11px] font-semibold text-[#172A40]/60 mb-1">
                    Sayohat turi
                  </label>
                  <select
                    value={pkgCategory}
                    onChange={(e) => setPkgCategory(e.target.value)}
                    className="w-full text-sm font-semibold text-[#101C2C] bg-transparent focus:outline-none"
                  >
                    <option value="Barchasi">Barcha sayohat paketlari</option>
                    <option value="Romantik sayohatlar">Romantik sayohatlar</option>
                    <option value="Oilaviy ta’til">Oilaviy ta’til</option>
                    <option value="Sarguzasht turlari">Sarguzasht turlari</option>
                    <option value="Sohil dam olishi">Sohil dam olishi</option>
                    <option value="Lyuks sayohat">Lyuks sayohat</option>
                    <option value="Madaniy turlar">Madaniy turlar</option>
                    <option value="Dam olish kunlari">Dam olish kunlari</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#3286C8] hover:bg-[#2770aa] text-white font-semibold text-sm px-5 py-3.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Search className="w-4 h-4" />
                  <span>{t.searchAction}</span>
                </button>
              </div>
            )}
          </form>

          {/* Concise factual metrics row */}
          <div className="mt-4 pt-3 border-t border-[#E8EDF2]/80 flex flex-wrap items-center justify-between gap-4 text-xs text-[#172A40]/75">
            <div className="flex flex-wrap items-center gap-4">
              <span>195 ta jahon davlati</span>
              <span aria-hidden="true">·</span>
              <span>Xalqaro avia va mehmonxona hamkorlari</span>
              <span aria-hidden="true">·</span>
              <span>24/7 sayohat maslahati</span>
            </div>
            <span className="text-[#172A40]/60">
              Namoyish rejimi: real bronlash uchun tasdiqlangan provayder ulanadi
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
