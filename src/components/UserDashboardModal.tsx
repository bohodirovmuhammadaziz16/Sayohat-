import React, { useState } from 'react';
import {
  Calendar,
  Heart,
  History,
  Hotel as HotelIcon,
  LogOut,
  MapPin,
  Settings,
  User,
  X,
} from 'lucide-react';
import {
  Country,
  CurrencyCode,
  DemoBookingRecord,
  DemoUser,
  Hotel,
} from '../types/travel';
import { formatCurrency } from '../services/apiArchitecture';

interface UserDashboardModalProps {
  mode: 'auth' | 'dashboard';
  initialTab?: 'profile' | 'favorites' | 'bookings';
  user: DemoUser | null;
  currency: CurrencyCode;
  favoriteCountries: Country[];
  favoriteHotels: Hotel[];
  recentlyViewedCountries: Country[];
  bookings: DemoBookingRecord[];
  onClose: () => void;
  onLoginDemo: (user: DemoUser) => void;
  onLogoutDemo: () => void;
  onUpdateProfile: (user: DemoUser) => void;
  onSelectCountry: (id: string) => void;
  onRemoveFavCountry: (id: string) => void;
  onRemoveFavHotel: (id: string) => void;
}

export const UserDashboardModal: React.FC<UserDashboardModalProps> = ({
  mode,
  initialTab = 'profile',
  user,
  currency,
  favoriteCountries,
  favoriteHotels,
  recentlyViewedCountries,
  bookings,
  onClose,
  onLoginDemo,
  onLogoutDemo,
  onUpdateProfile,
  onSelectCountry,
  onRemoveFavCountry,
  onRemoveFavHotel,
}) => {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState(user?.fullName || 'Sardorbek Alimov');
  const [email, setEmail] = useState(user?.email || 'sardor@travelex.uz');
  const [phone, setPhone] = useState(user?.phone || '+998 90 555 12 34');
  const [city, setCity] = useState(user?.city || 'Toshkent');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [tab, setTab] = useState<'profile' | 'favorites' | 'bookings' | 'settings'>(initialTab);
  const [savedNotice, setSavedNotice] = useState('');

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || (authMode === 'register' && !fullName.trim())) {
      setAuthError('Iltimos, ism va elektron pochta maydonlarini to‘g‘ri to‘ldiring.');
      return;
    }
    if (password.length < 4) {
      setAuthError('Parol kamida 4 ta belgidan iborat bo‘lishi kerak.');
      return;
    }
    setAuthError('');
    onLoginDemo({
      id: `demo-${Date.now()}`,
      fullName: fullName.trim() || 'TRAVELEX Foydalanuvchisi',
      email: email.trim(),
      phone: phone.trim(),
      city: city.trim() || 'Toshkent',
      joinedAt: new Date().toLocaleDateString('uz-UZ'),
      isDemoAuth: true,
    });
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    onUpdateProfile({
      ...user,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      city: city.trim(),
    });
    setSavedNotice('Profil ma’lumotlari saqlandi.');
    setTimeout(() => setSavedNotice(''), 2500);
  };

  if (mode === 'auth' || !user) {
    return (
      <div
        className="fixed inset-0 z-50 bg-[#101C2C]/70 backdrop-blur-sm flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        onClick={onClose}
      >
        <div
          className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#E8EDF2]"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-[#101C2C]">
                {authMode === 'login' ? 'Shaxsiy kabinetga kirish' : 'Ro‘yxatdan o‘tish'}
              </h3>
              <p className="text-xs text-[#172A40]/65">
                Namoyish (demo) avtorizatsiyasi — brauzerda saqlanadi
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Yopish"
              className="p-1.5 rounded-lg hover:bg-[#E8EDF2] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex p-1 bg-[#F8F9FA] rounded-xl border border-[#E8EDF2] mb-5">
            <button
              type="button"
              onClick={() => setAuthMode('login')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                authMode === 'login' ? 'bg-white shadow-sm text-[#101C2C]' : 'text-[#172A40]/65'
              }`}
            >
              Kirish
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('register')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                authMode === 'register'
                  ? 'bg-white shadow-sm text-[#101C2C]'
                  : 'text-[#172A40]/65'
              }`}
            >
              Ro‘yxatdan o‘tish
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-3.5">
            {authMode === 'register' && (
              <div>
                <label className="block text-xs font-semibold text-[#101C2C] mb-1">
                  To‘liq ismingiz
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8EDF2] text-sm focus:outline-none focus:border-[#3286C8]"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#101C2C] mb-1">
                Elektron pochta
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8EDF2] text-sm focus:outline-none focus:border-[#3286C8]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#101C2C] mb-1">Parol</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Kamida 4 belgi"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8EDF2] text-sm focus:outline-none focus:border-[#3286C8]"
              />
            </div>

            {authError && <p className="text-xs font-semibold text-red-600">{authError}</p>}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#3286C8] hover:bg-[#2770aa] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {authMode === 'login' ? 'Kirish (Demo)' : 'Hisob yaratish (Demo)'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-[#101C2C]/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#E8EDF2]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-[#101C2C] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#3286C8] flex items-center justify-center text-base font-bold">
              {user.fullName.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 className="text-lg font-bold">{user.fullName}</h3>
              <p className="text-xs text-[#E8EDF2]/75">
                {user.email} · Namoyish kabineti (localStorage)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onLogoutDemo}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Chiqish</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Yopish"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dashboard Tabs */}
        <div className="px-6 py-3 bg-[#F8F9FA] border-b border-[#E8EDF2] flex items-center gap-2 overflow-x-auto no-scrollbar">
          {[
            { id: 'profile', label: 'Profil va ko‘rilganlar', icon: User },
            {
              id: 'favorites',
              label: `Saqlanganlar (${favoriteCountries.length + favoriteHotels.length})`,
              icon: Heart,
            },
            { id: 'bookings', label: `Bronlar tarixi (${bookings.length})`, icon: History },
            { id: 'settings', label: 'Sozlamalar', icon: Settings },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setTab(item.id as 'profile' | 'favorites' | 'bookings' | 'settings')
                }
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  tab === item.id
                    ? 'bg-[#101C2C] text-white'
                    : 'text-[#172A40] hover:bg-[#E8EDF2]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="p-6 space-y-6">
          {tab === 'profile' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-[#E8EDF2] bg-[#F8F9FA]">
                  <span className="text-xs text-[#172A40]/60 block">Shahar</span>
                  <span className="text-base font-bold text-[#101C2C]">{user.city}</span>
                </div>
                <div className="p-4 rounded-xl border border-[#E8EDF2] bg-[#F8F9FA]">
                  <span className="text-xs text-[#172A40]/60 block">Saqlangan manzillar</span>
                  <span className="text-base font-bold text-[#101C2C] tabular-nums">
                    {favoriteCountries.length} ta davlat
                  </span>
                </div>
                <div className="p-4 rounded-xl border border-[#E8EDF2] bg-[#F8F9FA]">
                  <span className="text-xs text-[#172A40]/60 block">Rejalashtirilgan safarlar</span>
                  <span className="text-base font-bold text-[#101C2C] tabular-nums">
                    {bookings.length} ta bron
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#101C2C] mb-3">
                  Oxirgi ko‘rilgan davlatlar
                </h4>
                {recentlyViewedCountries.length === 0 ? (
                  <p className="text-xs text-[#172A40]/65">
                    Hali birorta davlat sahifasi ko‘rilmagan.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {recentlyViewedCountries.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectCountry(c.id);
                        }}
                        className="p-3 rounded-xl border border-[#E8EDF2] hover:border-[#3286C8] text-left flex items-center gap-2.5 cursor-pointer"
                      >
                        <span className="text-2xl">{c.flag}</span>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#101C2C] truncate">{c.nameUz}</p>
                          <p className="text-[11px] text-[#172A40]/60 truncate">{c.capitalUz}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'favorites' && (
            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-bold text-[#101C2C] mb-3">
                  Saqlangan davlatlar ({favoriteCountries.length})
                </h4>
                {favoriteCountries.length === 0 ? (
                  <p className="text-xs text-[#172A40]/65">
                    Sevimli davlatlaringizni yurakcha tugmasi orqali saqlang.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {favoriteCountries.map((c) => (
                      <div
                        key={c.id}
                        className="p-3.5 rounded-xl border border-[#E8EDF2] flex items-center justify-between gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectCountry(c.id);
                          }}
                          className="flex items-center gap-2.5 text-left cursor-pointer"
                        >
                          <span className="text-2xl">{c.flag}</span>
                          <div>
                            <p className="text-sm font-bold text-[#101C2C]">{c.nameUz}</p>
                            <p className="text-xs text-[#172A40]/65">
                              {c.capitalUz} · {formatCurrency(c.startingPriceUsd, currency)} dan
                            </p>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveFavCountry(c.id)}
                          className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                        >
                          O‘chirish
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#101C2C] mb-3">
                  Sevimli mehmonxonalar ({favoriteHotels.length})
                </h4>
                {favoriteHotels.length === 0 ? (
                  <p className="text-xs text-[#172A40]/65">
                    Saqlangan mehmonxonalar ro‘yxati bo‘sh.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {favoriteHotels.map((h) => (
                      <div
                        key={h.id}
                        className="p-3.5 rounded-xl border border-[#E8EDF2] flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <HotelIcon className="w-5 h-5 text-[#C6A66B] shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-[#101C2C] truncate">{h.name}</p>
                            <p className="text-xs text-[#172A40]/65 truncate">
                              {h.cityUz} · {formatCurrency(h.pricePerNightUsd, currency)} / kecha
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveFavHotel(h.id)}
                          className="text-xs font-semibold text-red-600 hover:underline shrink-0 cursor-pointer"
                        >
                          O‘chirish
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'bookings' && (
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-[#101C2C]">
                Bronlar tarixi va kutilayotgan safarlar
              </h4>
              {bookings.length === 0 ? (
                <div className="p-8 text-center rounded-xl border border-[#E8EDF2] bg-[#F8F9FA]">
                  <p className="text-sm font-semibold text-[#101C2C]">Hali bronlar mavjud emas</p>
                  <p className="text-xs text-[#172A40]/65 mt-1">
                    Aviabilet, mehmonxona yoki sayohat paketi bron qilganingizda bu yerda aks etadi.
                  </p>
                </div>
              ) : (
                bookings.map((b) => (
                  <div
                    key={b.reference}
                    className="p-4 rounded-xl border border-[#E8EDF2] bg-[#F8F9FA] flex flex-wrap items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-xs font-bold text-[#3286C8]">
                          {b.reference}
                        </span>
                        <span className="text-xs text-[#172A40]/65">· {b.statusUz}</span>
                      </div>
                      <p className="text-sm font-bold text-[#101C2C]">{b.title}</p>
                      <p className="text-xs text-[#172A40]/70 mt-0.5">
                        {b.subtitle} · {b.dateLabel} · {b.travelersLabel}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="block text-base font-extrabold text-[#101C2C] tabular-nums">
                        {formatCurrency(b.totalUsd, currency)}
                      </span>
                      <span className="text-[11px] text-[#172A40]/60 inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {b.createdAt}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'settings' && (
            <form onSubmit={handleSaveSettings} className="space-y-4 max-w-lg">
              <h4 className="text-sm font-bold text-[#101C2C]">Hisob sozlamalari (Demo)</h4>
              <div>
                <label className="block text-xs font-semibold text-[#101C2C] mb-1">
                  To‘liq ism
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E8EDF2] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#101C2C] mb-1">
                  Telefon raqami
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E8EDF2] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#101C2C] mb-1">Shahar</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E8EDF2] text-sm"
                />
              </div>
              {savedNotice && <p className="text-xs font-semibold text-[#3286C8]">{savedNotice}</p>}
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#3286C8] text-white text-xs font-semibold cursor-pointer"
              >
                O‘zgarishlarni saqlash
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
