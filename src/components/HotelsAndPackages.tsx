import React, { useMemo, useState } from 'react';
import {
  BedDouble,
  Calendar,
  Check,
  CheckCircle2,
  Compass,
  Heart,
  MapPin,
  Search,
  Star,
  Users,
  X,
} from 'lucide-react';
import {
  CurrencyCode,
  DemoBookingRecord,
  Hotel,
  HotelRoom,
  LanguageCode,
  TravelPackage,
} from '../types/travel';
import { UI_COPY } from '../data/i18n';
import { formatCurrency } from '../services/apiArchitecture';
import { DestinationVisual } from './DestinationVisual';

interface HotelsAndPackagesProps {
  hotels: Hotel[];
  packages: TravelPackage[];
  currency: CurrencyCode;
  language: LanguageCode;
  favoriteHotels: string[];
  initialHotelLocation: string;
  initialPackageCategory: string;
  onToggleFavoriteHotel: (hotelId: string) => void;
  onConfirmBooking: (record: DemoBookingRecord) => void;
}

const PACKAGE_CATEGORIES = [
  'Barchasi',
  'Romantik sayohatlar',
  'Oilaviy ta’til',
  'Sarguzasht turlari',
  'Sohil dam olishi',
  'Lyuks sayohat',
  'Madaniy turlar',
  'Dam olish kunlari',
];

export const HotelsAndPackages: React.FC<HotelsAndPackagesProps> = ({
  hotels,
  packages,
  currency,
  language,
  favoriteHotels,
  initialHotelLocation,
  initialPackageCategory,
  onToggleFavoriteHotel,
  onConfirmBooking,
}) => {
  const t = UI_COPY[language];

  // Hotel search & filters
  const [hotelQuery, setHotelQuery] = useState(initialHotelLocation);
  const [checkIn, setCheckIn] = useState('2026-12-20');
  const [checkOut, setCheckOut] = useState('2026-12-24');
  const [guests, setGuests] = useState(2);
  const [starFilter, setStarFilter] = useState<number>(0);
  const [typeFilter, setTypeFilter] = useState<string>('Barchasi');
  const [amenityFilter, setAmenityFilter] = useState<string>('');
  const [maxNightUsd, setMaxNightUsd] = useState<number>(800);

  React.useEffect(() => {
    setHotelQuery(initialHotelLocation);
  }, [initialHotelLocation]);

  // Active modals
  const [activeHotel, setActiveHotel] = useState<Hotel | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<HotelRoom | null>(null);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [hotelBookedRef, setHotelBookedRef] = useState<string | null>(null);

  // Packages filter & modal
  const [pkgCat, setPkgCat] = useState(initialPackageCategory || 'Barchasi');
  const [activePackage, setActivePackage] = useState<TravelPackage | null>(null);
  const [pkgBookedRef, setPkgBookedRef] = useState<string | null>(null);

  React.useEffect(() => {
    if (initialPackageCategory) setPkgCat(initialPackageCategory);
  }, [initialPackageCategory]);

  const filteredHotels = useMemo(() => {
    const q = hotelQuery.trim().toLowerCase();
    return hotels.filter((h) => {
      const matchLoc =
        !q ||
        h.cityUz.toLowerCase().includes(q) ||
        h.countryUz.toLowerCase().includes(q) ||
        h.name.toLowerCase().includes(q);
      const matchStar = starFilter === 0 || h.stars === starFilter;
      const matchType = typeFilter === 'Barchasi' || h.typeUz === typeFilter;
      const matchAmenity = !amenityFilter || h.amenitiesUz.includes(amenityFilter);
      const matchPrice = h.pricePerNightUsd <= maxNightUsd;
      return matchLoc && matchStar && matchType && matchAmenity && matchPrice;
    });
  }, [hotels, hotelQuery, starFilter, typeFilter, amenityFilter, maxNightUsd]);

  const filteredPackages = useMemo(() => {
    if (pkgCat === 'Barchasi') return packages;
    return packages.filter((p) => p.categoryUz === pkgCat);
  }, [packages, pkgCat]);

  const nightsCount = useMemo(() => {
    const d1 = new Date(checkIn).getTime();
    const d2 = new Date(checkOut).getTime();
    const diff = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 3;
  }, [checkIn, checkOut]);

  const handleBookHotel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeHotel) return;
    const room = selectedRoom || activeHotel.rooms[0];
    const ref = `HTL-${Math.floor(100000 + Math.random() * 900000)}`;
    const totalUsd = room.pricePerNightUsd * nightsCount;
    onConfirmBooking({
      reference: ref,
      type: 'hotel',
      title: `${activeHotel.name} (${activeHotel.cityUz})`,
      subtitle: `${room.nameUz} · ${nightsCount} kecha`,
      dateLabel: `${checkIn} — ${checkOut}`,
      travelersLabel: `${guests} mehmon`,
      totalUsd,
      currencyAtBooking: currency,
      statusUz: 'Namoyish broni tasdiqlandi',
      createdAt: new Date().toLocaleDateString('uz-UZ'),
      passengerSummary: guestName.trim() || 'Mehmon',
      isDemo: true,
    });
    setHotelBookedRef(ref);
  };

  const handleBookPackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePackage) return;
    const ref = `PKG-${Math.floor(100000 + Math.random() * 900000)}`;
    onConfirmBooking({
      reference: ref,
      type: 'package',
      title: activePackage.titleUz,
      subtitle: `${activePackage.countryUz} · ${activePackage.durationDays} kun`,
      dateLabel: activePackage.datesUz,
      travelersLabel: `${guests} sayohatchi`,
      totalUsd: activePackage.priceUsd * guests,
      currencyAtBooking: currency,
      statusUz: 'Namoyish broni tasdiqlandi',
      createdAt: new Date().toLocaleDateString('uz-UZ'),
      passengerSummary: guestName.trim() || 'Sayohatchi',
      isDemo: true,
    });
    setPkgBookedRef(ref);
  };

  return (
    <>
      {/* HOTELS SECTION */}
      <section id="hotels" className="py-16 sm:py-24 bg-white border-t border-[#E8EDF2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#C6A66B] tracking-wide mb-2">
                Premium Turar Joylar
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#101C2C] tracking-tight">
                {t.hotelsTitle}
              </h2>
            </div>
            <p className="text-sm text-[#172A40]/70 max-w-md">
              Butik mehmonxonalar, dengiz usti villalari va shahar markazidagi 5 yulduzli
              kurortlarni solishtiring.
            </p>
          </div>

          {/* Hotel Search & Filters Bar */}
          <div className="bg-[#F8F9FA] rounded-2xl border border-[#E8EDF2] p-4 sm:p-5 mb-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <div className="bg-white rounded-xl border border-[#E8EDF2] px-3.5 py-2.5">
                <label className="block text-[10px] font-semibold text-[#172A40]/60 mb-1">
                  Shahar yoki davlat
                </label>
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-[#3286C8] shrink-0" />
                  <input
                    type="text"
                    value={hotelQuery}
                    onChange={(e) => setHotelQuery(e.target.value)}
                    placeholder="Parij, Dubay, Maldiv..."
                    className="w-full text-sm font-semibold text-[#101C2C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="bg-white rounded-xl border border-[#E8EDF2] px-3.5 py-2.5">
                <label className="block text-[10px] font-semibold text-[#172A40]/60 mb-1">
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
                <label className="block text-[10px] font-semibold text-[#172A40]/60 mb-1">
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
                <label className="block text-[10px] font-semibold text-[#172A40]/60 mb-1">
                  Mehmonlar
                </label>
                <select
                  aria-label="Mehmonlar soni"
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

              <div className="bg-white rounded-xl border border-[#E8EDF2] px-3.5 py-2.5">
                <div className="flex justify-between text-[10px] font-semibold text-[#172A40]/60 mb-1">
                  <span>Kechalik narx</span>
                  <span className="text-[#3286C8] tabular-nums">
                    {formatCurrency(maxNightUsd, currency)} gacha
                  </span>
                </div>
                <input
                  type="range"
                  aria-label="Maksimal kechalik narx"
                  min={150}
                  max={800}
                  step={30}
                  value={maxNightUsd}
                  onChange={(e) => setMaxNightUsd(Number(e.target.value))}
                  className="w-full accent-[#3286C8]"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#E8EDF2]">
              <select
                aria-label="Yulduzlar darajasi"
                value={starFilter}
                onChange={(e) => setStarFilter(Number(e.target.value))}
                className="px-3 py-1.5 rounded-lg border border-[#E8EDF2] bg-white text-xs font-semibold text-[#101C2C]"
              >
                <option value={0}>Barcha yulduzlar</option>
                <option value={5}>5 yulduzli</option>
                <option value={4}>4 yulduzli</option>
                <option value={3}>3 yulduzli</option>
              </select>

              <select
                aria-label="Mehmonxona turi"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-[#E8EDF2] bg-white text-xs font-semibold text-[#101C2C]"
              >
                <option value="Barchasi">Barcha turlar</option>
                <option value="Kurort">Kurort</option>
                <option value="Butik mehmonxona">Butik mehmonxona</option>
                <option value="Shahar markazi">Shahar markazi</option>
                <option value="Villa">Villa</option>
              </select>

              <select
                aria-label="Qulayliklar"
                value={amenityFilter}
                onChange={(e) => setAmenityFilter(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-[#E8EDF2] bg-white text-xs font-semibold text-[#101C2C]"
              >
                <option value="">Barcha qulayliklar</option>
                <option value="Basseyn">Basseyn</option>
                <option value="Spa">Spa</option>
                <option value="Nonushta">Nonushta</option>
                <option value="Aeroport transferi">Aeroport transferi</option>
              </select>

              {(hotelQuery || starFilter !== 0 || typeFilter !== 'Barchasi' || amenityFilter) && (
                <button
                  type="button"
                  onClick={() => {
                    setHotelQuery('');
                    setStarFilter(0);
                    setTypeFilter('Barchasi');
                    setAmenityFilter('');
                    setMaxNightUsd(800);
                  }}
                  className="text-xs font-semibold text-[#3286C8] hover:underline ml-auto cursor-pointer"
                >
                  Filtrlarni tozalash
                </button>
              )}
            </div>
          </div>

          {/* Hotel Grid */}
          {filteredHotels.length === 0 ? (
            <div className="py-12 text-center rounded-2xl border border-[#E8EDF2] bg-[#F8F9FA]">
              <p className="text-base font-bold text-[#101C2C] mb-1">
                Mos mehmonxona topilmadi
              </p>
              <p className="text-sm text-[#172A40]/65">
                Boshqa shahar nomini kiriting yoki narx chegarasini oshiring.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredHotels.map((hotel) => {
                const isFav = favoriteHotels.includes(hotel.id);
                return (
                  <article
                    key={hotel.id}
                    className="group rounded-2xl border border-[#E8EDF2] bg-white hover:shadow-lg transition-all duration-200 overflow-hidden flex flex-col"
                  >
                    <div
                      onClick={() => {
                        setActiveHotel(hotel);
                        setSelectedRoom(hotel.rooms[0]);
                        setHotelBookedRef(null);
                      }}
                      className="relative h-48 cursor-pointer overflow-hidden"
                    >
                      <DestinationVisual
                        imageUrl={hotel.imageUrl}
                        motif={hotel.motif}
                        title={hotel.name}
                        seedKey={hotel.id}
                        className="w-full h-full"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavoriteHotel(hotel.id);
                        }}
                        aria-label={`${hotel.name}ni saqlash`}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-sm cursor-pointer"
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
                        <div className="flex items-center justify-between text-xs text-[#172A40]/70 mb-1">
                          <span>
                            {hotel.stars}★ · {hotel.typeUz}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#101C2C] tabular-nums">
                            <Star className="w-3.5 h-3.5 fill-[#C6A66B] text-[#C6A66B]" />
                            {hotel.rating}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-[#101C2C] mb-1 line-clamp-1">
                          {hotel.name}
                        </h3>
                        <p className="text-xs text-[#172A40]/65 flex items-center gap-1 mb-2">
                          <MapPin className="w-3.5 h-3.5 text-[#3286C8] shrink-0" />
                          <span className="truncate">
                            {hotel.cityUz}, {hotel.countryUz}
                          </span>
                        </p>
                        <p className="text-[11px] text-[#172A40]/60 truncate mb-3">
                          {hotel.amenitiesUz.join(' · ')}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#E8EDF2] flex items-center justify-between gap-2">
                        <div>
                          <span className="text-base font-extrabold text-[#101C2C] tabular-nums">
                            {formatCurrency(hotel.pricePerNightUsd, currency)}
                          </span>
                          <span className="text-[11px] text-[#172A40]/60"> / kecha</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveHotel(hotel);
                              setSelectedRoom(hotel.rooms[0]);
                              setHotelBookedRef(null);
                            }}
                            className="px-3 py-1.5 rounded-lg border border-[#E8EDF2] text-xs font-semibold text-[#101C2C] hover:bg-[#F8F9FA] cursor-pointer"
                          >
                            Batafsil
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveHotel(hotel);
                              setSelectedRoom(hotel.rooms[0]);
                              setHotelBookedRef(null);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-[#101C2C] hover:bg-[#3286C8] text-white text-xs font-semibold transition-colors cursor-pointer"
                          >
                            Bron
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* TRAVEL PACKAGES SECTION */}
      <section id="packages" className="py-16 sm:py-24 bg-[#F8F9FA] border-t border-[#E8EDF2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#3286C8] tracking-wide mb-2">
                Tayyor Yo‘nalishlar
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#101C2C] tracking-tight">
                {t.packagesTitle}
              </h2>
            </div>
            <p className="text-sm text-[#172A40]/70 max-w-md">
              Aviabilet, mehmonxona, transfer va ekskursiyalarni o‘z ichiga olgan qulay sayohat
              to‘plamlari.
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-8">
            {PACKAGE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setPkgCat(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  pkgCat === cat
                    ? 'bg-[#101C2C] text-white'
                    : 'bg-white border border-[#E8EDF2] text-[#172A40] hover:bg-[#E8EDF2]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPackages.map((pkg) => (
              <article
                key={pkg.id}
                className="group bg-white rounded-2xl border border-[#E8EDF2] overflow-hidden hover:shadow-lg transition-all duration-200 flex flex-col"
              >
                <div className="relative h-52 overflow-hidden">
                  <DestinationVisual
                    imageUrl={pkg.imageUrl}
                    motif={pkg.motif}
                    title={pkg.titleUz}
                    seedKey={pkg.id}
                    className="w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101C2C]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <p className="text-[11px] font-semibold text-[#C6A66B]">
                      {pkg.categoryUz} · {pkg.durationDays} kun
                    </p>
                    <h3 className="text-lg font-bold leading-snug">{pkg.titleUz}</h3>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-[#172A40]/75 mb-2 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#3286C8]" />
                      <span>{pkg.datesUz}</span>
                    </p>
                    <p className="text-xs text-[#172A40]/75 leading-relaxed mb-3">
                      {pkg.descriptionUz}
                    </p>
                    <p className="text-[11px] text-[#172A40]/65">
                      Xizmatlar: {pkg.includedUz.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E8EDF2] flex items-center justify-between">
                    <div>
                      <span className="block text-[10px] text-[#172A40]/60">1 kishi uchun</span>
                      <span className="text-lg font-extrabold text-[#101C2C] tabular-nums">
                        {formatCurrency(pkg.priceUsd, currency)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setActivePackage(pkg);
                        setPkgBookedRef(null);
                      }}
                      className="px-4 py-2 rounded-xl bg-[#3286C8] hover:bg-[#2770aa] text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Batafsil va bron
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOTEL DETAIL & BOOKING MODAL */}
      {activeHotel && (
        <div
          className="fixed inset-0 z-50 bg-[#101C2C]/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveHotel(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#E8EDF2]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-60">
              <DestinationVisual
                imageUrl={activeHotel.imageUrl}
                motif={activeHotel.motif}
                title={activeHotel.name}
                seedKey={activeHotel.id}
                className="w-full h-full"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101C2C]/80 to-transparent" />
              <button
                type="button"
                onClick={() => setActiveHotel(null)}
                aria-label="Yopish"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-[#101C2C] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <p className="text-xs text-[#C6A66B] font-semibold">
                  {activeHotel.stars}★ · {activeHotel.typeUz}
                </p>
                <h3 className="text-2xl font-bold">{activeHotel.name}</h3>
                <p className="text-xs text-[#E8EDF2]/85">{activeHotel.addressUz}</p>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <p className="text-sm text-[#172A40]/80 leading-relaxed">
                {activeHotel.descriptionUz}
              </p>

              <div>
                <h4 className="text-xs font-bold text-[#101C2C] mb-2">Qulayliklar</h4>
                <div className="flex flex-wrap gap-3 text-xs text-[#172A40]">
                  {activeHotel.amenitiesUz.map((a) => (
                    <span key={a} className="inline-flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#3286C8]" />
                      <span>{a}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#101C2C] mb-2">Xona variantini tanlang</h4>
                <div className="space-y-2.5">
                  {activeHotel.rooms.map((room) => {
                    const selected = selectedRoom?.id === room.id;
                    return (
                      <div
                        key={room.id}
                        onClick={() => setSelectedRoom(room)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-colors flex flex-wrap items-center justify-between gap-3 ${
                          selected
                            ? 'border-[#3286C8] bg-[#3286C8]/5'
                            : 'border-[#E8EDF2] hover:bg-[#F8F9FA]'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-bold text-[#101C2C] inline-flex items-center gap-2">
                            <BedDouble className="w-4 h-4 text-[#3286C8]" />
                            {room.nameUz}
                          </p>
                          <p className="text-xs text-[#172A40]/65 mt-0.5">
                            {room.sizeSqm} m² · {room.bedTypeUz} · {room.featuresUz.join(' · ')}
                          </p>
                        </div>
                        <span className="text-sm font-extrabold text-[#101C2C] tabular-nums">
                          {formatCurrency(room.pricePerNightUsd, currency)} / kecha
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {hotelBookedRef ? (
                <div className="p-4 rounded-xl bg-[#3286C8]/10 border border-[#3286C8]/30 flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#3286C8] shrink-0" />
                  <div className="text-xs text-[#101C2C]">
                    <strong>Namoyish broni tasdiqlandi!</strong> Kod:{' '}
                    <span className="font-mono font-bold">{hotelBookedRef}</span>. Tafsilotlarni
                    shaxsiy kabinetingizda ko‘rishingiz mumkin.
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleBookHotel}
                  className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EDF2] space-y-3"
                >
                  <p className="text-xs font-bold text-[#101C2C]">
                    Tezkor namoyish broni ({nightsCount} kecha ·{' '}
                    {formatCurrency(
                      (selectedRoom?.pricePerNightUsd || activeHotel.pricePerNightUsd) * nightsCount,
                      currency
                    )}
                    )
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Ismingiz va familiyangiz"
                      className="px-3.5 py-2 rounded-lg border border-[#E8EDF2] bg-white text-sm"
                    />
                    <input
                      type="email"
                      required
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="Elektron pochta"
                      className="px-3.5 py-2 rounded-lg border border-[#E8EDF2] bg-white text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-[#3286C8] hover:bg-[#2770aa] text-white text-sm font-semibold cursor-pointer"
                  >
                    Mehmonxonani namoyish bron qilish
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* PACKAGE DETAIL MODAL */}
      {activePackage && (
        <div
          className="fixed inset-0 z-50 bg-[#101C2C]/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActivePackage(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#E8EDF2]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56">
              <DestinationVisual
                imageUrl={activePackage.imageUrl}
                motif={activePackage.motif}
                title={activePackage.titleUz}
                seedKey={activePackage.id}
                className="w-full h-full"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101C2C]/80 to-transparent" />
              <button
                type="button"
                onClick={() => setActivePackage(null)}
                aria-label="Yopish"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-[#101C2C] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <p className="text-xs text-[#C6A66B] font-semibold">
                  {activePackage.categoryUz} · {activePackage.durationDays} kun
                </p>
                <h3 className="text-2xl font-bold">{activePackage.titleUz}</h3>
              </div>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm text-[#172A40]/80 leading-relaxed">
                {activePackage.descriptionUz}
              </p>

              <div className="grid grid-cols-2 gap-3 text-xs bg-[#F8F9FA] p-4 rounded-xl border border-[#E8EDF2]">
                <div>
                  <span className="text-[#172A40]/60 block">Sanalar</span>
                  <span className="font-semibold text-[#101C2C]">{activePackage.datesUz}</span>
                </div>
                <div>
                  <span className="text-[#172A40]/60 block">Sayohatchilar</span>
                  <span className="font-semibold text-[#101C2C] inline-flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#3286C8]" /> {guests} nafar
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#101C2C] mb-2">Paket tarkibi</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#172A40]">
                  {activePackage.includedUz.map((inc) => (
                    <li key={inc} className="flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-[#C6A66B]" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {pkgBookedRef ? (
                <div className="p-4 rounded-xl bg-[#3286C8]/10 border border-[#3286C8]/30 flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#3286C8] shrink-0" />
                  <div className="text-xs text-[#101C2C]">
                    <strong>Sayohat paketi namoyish broni yaratildi!</strong> Kod:{' '}
                    <span className="font-mono font-bold">{pkgBookedRef}</span>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleBookPackage}
                  className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EDF2] space-y-3"
                >
                  <div className="flex items-center justify-between text-sm font-bold text-[#101C2C]">
                    <span>Jami namoyish qiymati ({guests} kishi)</span>
                    <span className="tabular-nums text-[#3286C8]">
                      {formatCurrency(activePackage.priceUsd * guests, currency)}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Ismingiz"
                      className="px-3.5 py-2 rounded-lg border border-[#E8EDF2] bg-white text-sm"
                    />
                    <input
                      type="email"
                      required
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="Elektron pochta"
                      className="px-3.5 py-2 rounded-lg border border-[#E8EDF2] bg-white text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-[#101C2C] hover:bg-[#3286C8] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Paketni namoyish bron qilish
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
