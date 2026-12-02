import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUp, CheckCircle2 } from 'lucide-react';
import {
  CabinClass,
  Country,
  CurrencyCode,
  DemoBookingRecord,
  DemoUser,
  Flight,
  LanguageCode,
  TripType,
} from './types/travel';
import { ALL_COUNTRIES } from './data/countries';
import {
  DEMO_FLIGHTS,
  DEMO_HOTELS,
  GALLERY_ITEMS,
  POPULAR_DESTINATIONS,
  TRAVEL_PACKAGES,
} from './data/travelData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PopularDestinations } from './components/PopularDestinations';
import { CountriesExplorer } from './components/CountriesExplorer';
import { FlightBookingSection } from './components/FlightBookingSection';
import { FlightReservationModal } from './components/FlightReservationModal';
import { HotelsAndPackages } from './components/HotelsAndPackages';
import { GalleryAndAbout } from './components/GalleryAndAbout';
import { UserDashboardModal } from './components/UserDashboardModal';
import { GlobalSearchModal } from './components/GlobalSearchModal';

const LS_KEYS = {
  user: 'travelex_demo_user',
  favCountries: 'travelex_fav_countries',
  favHotels: 'travelex_fav_hotels',
  recentCountries: 'travelex_recent_countries',
  bookings: 'travelex_demo_bookings',
  currency: 'travelex_currency',
  language: 'travelex_language',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>(() =>
    readStorage<LanguageCode>(LS_KEYS.language, 'UZ')
  );
  const [currency, setCurrency] = useState<CurrencyCode>(() =>
    readStorage<CurrencyCode>(LS_KEYS.currency, 'USD')
  );
  const [user, setUser] = useState<DemoUser | null>(() =>
    readStorage<DemoUser | null>(LS_KEYS.user, null)
  );
  const [favCountries, setFavCountries] = useState<string[]>(() =>
    readStorage<string[]>(LS_KEYS.favCountries, ['fr', 'mv', 'uz'])
  );
  const [favHotels, setFavHotels] = useState<string[]>(() =>
    readStorage<string[]>(LS_KEYS.favHotels, ['ht-paris'])
  );
  const [recentCountryIds, setRecentCountryIds] = useState<string[]>(() =>
    readStorage<string[]>(LS_KEYS.recentCountries, ['tr', 'ae', 'jp'])
  );
  const [bookings, setBookings] = useState<DemoBookingRecord[]>(() =>
    readStorage<DemoBookingRecord[]>(LS_KEYS.bookings, [])
  );

  // Active modals & cross-section search states
  const [selectedCountryId, setSelectedCountryId] = useState<string | null>(null);
  const [flightSearchInit, setFlightSearchInit] = useState<{
    origin: string;
    destination: string;
    cabin: CabinClass;
    passengers: number;
  }>({
    origin: 'Toshkent',
    destination: '',
    cabin: 'Ekonom',
    passengers: 1,
  });
  const [hotelLocationInit, setHotelLocationInit] = useState('');
  const [packageCatInit, setPackageCatInit] = useState('Barchasi');

  const [bookingFlightModal, setBookingFlightModal] = useState<{
    flight: Flight;
    cabin: CabinClass;
    passengers: { adults: number; children: number };
    tripType: TripType;
    departDate: string;
    returnDate: string;
  } | null>(null);

  const [accountModal, setAccountModal] = useState<{
    open: boolean;
    mode: 'auth' | 'dashboard';
    tab: 'profile' | 'favorites' | 'bookings';
  }>({ open: false, mode: 'auth', tab: 'profile' });

  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [showTopBtn, setShowTopBtn] = useState(false);

  // Persist non-sensitive demo state
  useEffect(() => {
    localStorage.setItem(LS_KEYS.language, JSON.stringify(language));
  }, [language]);

  useEffect(() => {
    localStorage.setItem(LS_KEYS.currency, JSON.stringify(currency));
  }, [currency]);

  useEffect(() => {
    localStorage.setItem(LS_KEYS.user, JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem(LS_KEYS.favCountries, JSON.stringify(favCountries));
  }, [favCountries]);

  useEffect(() => {
    localStorage.setItem(LS_KEYS.favHotels, JSON.stringify(favHotels));
  }, [favHotels]);

  useEffect(() => {
    localStorage.setItem(LS_KEYS.recentCountries, JSON.stringify(recentCountryIds));
  }, [recentCountryIds]);

  useEffect(() => {
    localStorage.setItem(LS_KEYS.bookings, JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const notify = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenCountry = (id: string | null) => {
    setSelectedCountryId(id);
    if (id) {
      setRecentCountryIds((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, 6));
    }
  };

  const handleToggleFavoriteCountry = (id: string) => {
    setFavCountries((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [id, ...prev];
      notify(exists ? 'Manzil saqlanganlardan olib tashlandi.' : 'Manzil saqlanganlarga qo‘shildi!');
      return next;
    });
  };

  const handleToggleFavoriteHotel = (id: string) => {
    setFavHotels((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [id, ...prev];
      notify(
        exists
          ? 'Mehmonxona saqlanganlardan olib tashlandi.'
          : 'Mehmonxona saqlanganlarga qo‘shildi!'
      );
      return next;
    });
  };

  const handleConfirmBooking = (record: DemoBookingRecord) => {
    setBookings((prev) => [record, ...prev]);
    notify(`Namoyish broni tasdiqlandi (${record.reference})`);
  };

  const favoriteCountryObjects = useMemo(
    () => ALL_COUNTRIES.filter((c) => favCountries.includes(c.id)),
    [favCountries]
  );

  const favoriteHotelObjects = useMemo(
    () => DEMO_HOTELS.filter((h) => favHotels.includes(h.id)),
    [favHotels]
  );

  const recentCountryObjects = useMemo(
    () =>
      recentCountryIds
        .map((id) => ALL_COUNTRIES.find((c) => c.id === id))
        .filter((c): c is Country => Boolean(c)),
    [recentCountryIds]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#101C2C]">
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        currency={currency}
        onCurrencyChange={setCurrency}
        favoritesCount={favCountries.length + favHotels.length}
        user={user}
        onOpenSearch={() => setSearchModalOpen(true)}
        onOpenDashboard={(tab = 'profile') =>
          setAccountModal({ open: true, mode: user ? 'dashboard' : 'auth', tab })
        }
        onOpenAuth={() => setAccountModal({ open: true, mode: 'auth', tab: 'profile' })}
      />

      <main className="flex-1">
        <HeroSection
          language={language}
          onSearchFlights={(params) => {
            setFlightSearchInit({
              origin: params.origin,
              destination: params.destination,
              cabin: params.cabin,
              passengers: params.passengers,
            });
            scrollToSection('#flights');
          }}
          onSearchHotels={(params) => {
            setHotelLocationInit(params.location);
            scrollToSection('#hotels');
          }}
          onSearchPackages={(category) => {
            setPackageCatInit(category);
            scrollToSection('#packages');
          }}
        />

        <PopularDestinations
          destinations={POPULAR_DESTINATIONS}
          currency={currency}
          language={language}
          favorites={favCountries}
          onToggleFavorite={handleToggleFavoriteCountry}
          onSelectDestination={(countryId) => handleOpenCountry(countryId)}
        />

        <CountriesExplorer
          currency={currency}
          language={language}
          favorites={favCountries}
          hotels={DEMO_HOTELS}
          selectedCountryId={selectedCountryId}
          onSelectCountry={handleOpenCountry}
          onToggleFavorite={handleToggleFavoriteCountry}
          onPlanFlightToCountry={(country) => {
            setFlightSearchInit((prev) => ({
              ...prev,
              destination: country.capitalUz,
            }));
            scrollToSection('#flights');
          }}
          onPlanHotelInCountry={(country) => {
            setHotelLocationInit(country.nameUz);
            scrollToSection('#hotels');
          }}
        />

        <FlightBookingSection
          flights={DEMO_FLIGHTS}
          currency={currency}
          language={language}
          initialOrigin={flightSearchInit.origin}
          initialDestination={flightSearchInit.destination}
          initialCabin={flightSearchInit.cabin}
          initialPassengers={flightSearchInit.passengers}
          onStartBooking={(flight, cabin, passengers, tripType, departDate, returnDate) =>
            setBookingFlightModal({
              flight,
              cabin,
              passengers,
              tripType,
              departDate,
              returnDate,
            })
          }
        />

        <HotelsAndPackages
          hotels={DEMO_HOTELS}
          packages={TRAVEL_PACKAGES}
          currency={currency}
          language={language}
          favoriteHotels={favHotels}
          initialHotelLocation={hotelLocationInit}
          initialPackageCategory={packageCatInit}
          onToggleFavoriteHotel={handleToggleFavoriteHotel}
          onConfirmBooking={handleConfirmBooking}
        />

        <GalleryAndAbout
          gallery={GALLERY_ITEMS}
          language={language}
          onNotify={notify}
          onJumpToSection={scrollToSection}
        />
      </main>

      {/* Multi-step Flight Reservation Modal */}
      {bookingFlightModal && (
        <FlightReservationModal
          flight={bookingFlightModal.flight}
          cabin={bookingFlightModal.cabin}
          passengers={bookingFlightModal.passengers}
          tripType={bookingFlightModal.tripType}
          departDate={bookingFlightModal.departDate}
          returnDate={bookingFlightModal.returnDate}
          currency={currency}
          onClose={() => setBookingFlightModal(null)}
          onConfirmBooking={handleConfirmBooking}
        />
      )}

      {/* Demo Auth & User Dashboard Modal */}
      {accountModal.open && (
        <UserDashboardModal
          mode={accountModal.mode}
          initialTab={accountModal.tab}
          user={user}
          currency={currency}
          favoriteCountries={favoriteCountryObjects}
          favoriteHotels={favoriteHotelObjects}
          recentlyViewedCountries={recentCountryObjects}
          bookings={bookings}
          onClose={() => setAccountModal((p) => ({ ...p, open: false }))}
          onLoginDemo={(newUser) => {
            setUser(newUser);
            setAccountModal({ open: true, mode: 'dashboard', tab: 'profile' });
            notify(`Xush kelibsiz, ${newUser.fullName}!`);
          }}
          onLogoutDemo={() => {
            setUser(null);
            setAccountModal({ open: false, mode: 'auth', tab: 'profile' });
            notify('Tizimdan chiqdingiz.');
          }}
          onUpdateProfile={(updated) => {
            setUser(updated);
            notify('Profil yangilandi.');
          }}
          onSelectCountry={(id) => handleOpenCountry(id)}
          onRemoveFavCountry={handleToggleFavoriteCountry}
          onRemoveFavHotel={handleToggleFavoriteHotel}
        />
      )}

      {/* Global Search Modal */}
      {searchModalOpen && (
        <GlobalSearchModal
          flights={DEMO_FLIGHTS}
          hotels={DEMO_HOTELS}
          currency={currency}
          onClose={() => setSearchModalOpen(false)}
          onSelectCountry={(id) => handleOpenCountry(id)}
          onJumpToFlight={(destCity) => {
            setFlightSearchInit((prev) => ({ ...prev, destination: destCity }));
            scrollToSection('#flights');
          }}
          onJumpToHotel={(city) => {
            setHotelLocationInit(city);
            scrollToSection('#hotels');
          }}
        />
      )}

      {/* Responsive Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#101C2C] text-white text-xs font-semibold shadow-xl border border-white/15 flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 text-[#C6A66B] shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Back to Top Button */}
      {showTopBtn && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Yuqoriga qaytish"
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#101C2C] hover:bg-[#3286C8] text-white shadow-lg flex items-center justify-center transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
