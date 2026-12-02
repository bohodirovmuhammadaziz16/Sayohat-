import React, { useState } from 'react';
import { Globe, Heart, Menu, Search, User, X } from 'lucide-react';
import { CurrencyCode, DemoUser, LanguageCode } from '../types/travel';
import { UI_COPY } from '../data/i18n';

interface NavbarProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  currency: CurrencyCode;
  onCurrencyChange: (curr: CurrencyCode) => void;
  favoritesCount: number;
  user: DemoUser | null;
  onOpenSearch: () => void;
  onOpenDashboard: (tab?: 'profile' | 'favorites' | 'bookings') => void;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  onLanguageChange,
  currency,
  onCurrencyChange,
  favoritesCount,
  user,
  onOpenSearch,
  onOpenDashboard,
  onOpenAuth,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = UI_COPY[language];

  const navLinks = [
    { href: '#hero', label: t.navHome },
    { href: '#countries', label: t.navCountries },
    { href: '#destinations', label: t.navDestinations },
    { href: '#flights', label: t.navFlights },
    { href: '#hotels', label: t.navHotels },
    { href: '#about', label: t.navAbout },
  ];

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F8F9FA]/92 backdrop-blur-md border-b border-[#E8EDF2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#hero');
          }}
          className="text-xl font-extrabold tracking-tight text-[#101C2C] whitespace-nowrap shrink-0"
        >
          TRAVELEX
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Asosiy navigatsiya"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#172A40]/80"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#3286C8] transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Compact Utilities & Primary Action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Global qidiruv"
            className="p-2 rounded-lg text-[#172A40] hover:bg-[#E8EDF2] transition-colors"
            title="Umumiy qidiruv"
          >
            <Search className="w-4 h-4" />
          </button>

          <div className="hidden sm:flex items-center gap-1.5 border border-[#E8EDF2] rounded-lg px-2 py-1 bg-white">
            <Globe className="w-3.5 h-3.5 text-[#3286C8]" />
            <select
              aria-label="Tilni tanlash"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
              className="text-xs font-semibold text-[#101C2C] bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="UZ">UZ</option>
              <option value="EN">EN</option>
              <option value="RU">RU</option>
            </select>
          </div>

          <select
            aria-label="Valyutani tanlash"
            value={currency}
            onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
            className="hidden sm:block text-xs font-semibold text-[#101C2C] border border-[#E8EDF2] rounded-lg px-2.5 py-1.5 bg-white focus:outline-none focus:border-[#3286C8] cursor-pointer"
          >
            <option value="USD">USD ($)</option>
            <option value="UZS">UZS (so‘m)</option>
            <option value="EUR">EUR (€)</option>
          </select>

          <button
            type="button"
            onClick={() => onOpenDashboard('favorites')}
            aria-label="Saqlanganlar"
            className="relative p-2 rounded-lg text-[#172A40] hover:bg-[#E8EDF2] transition-colors"
            title="Saqlangan manzillar"
          >
            <Heart className="w-4 h-4" />
            {favoritesCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#3286C8] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {favoritesCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => (user ? onOpenDashboard('profile') : onOpenAuth())}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#101C2C] hover:bg-[#172A40] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <User className="w-3.5 h-3.5" />
            <span>{user ? user.fullName.split(' ')[0] : t.loginBtn}</span>
          </button>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Mobil menyu"
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-lg text-[#101C2C] hover:bg-[#E8EDF2] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out border-t border-[#E8EDF2] bg-white ${
          mobileOpen ? 'max-h-[460px] opacity-100' : 'max-h-0 opacity-0 border-t-0'
        }`}
      >
        <div className="px-4 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#101C2C] hover:bg-[#E8EDF2]/70 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-[#E8EDF2] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <select
                aria-label="Mobil til"
                value={language}
                onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
                className="text-xs font-semibold text-[#101C2C] border border-[#E8EDF2] rounded-lg px-2.5 py-2 bg-[#F8F9FA]"
              >
                <option value="UZ">UZ</option>
                <option value="EN">EN</option>
                <option value="RU">RU</option>
              </select>
              <select
                aria-label="Mobil valyuta"
                value={currency}
                onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
                className="text-xs font-semibold text-[#101C2C] border border-[#E8EDF2] rounded-lg px-2.5 py-2 bg-[#F8F9FA]"
              >
                <option value="USD">USD</option>
                <option value="UZS">UZS</option>
                <option value="EUR">EUR</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                if (user) onOpenDashboard('profile');
                else onOpenAuth();
              }}
              className="px-4 py-2 rounded-lg bg-[#101C2C] text-white text-xs font-semibold"
            >
              {user ? t.accountBtn : t.loginBtn}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
