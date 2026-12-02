import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Globe,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { GalleryItem, LanguageCode } from '../types/travel';
import { UI_COPY } from '../data/i18n';
import { DestinationVisual } from './DestinationVisual';

interface GalleryAndAboutProps {
  gallery: GalleryItem[];
  language: LanguageCode;
  onNotify: (msg: string) => void;
  onJumpToSection: (id: string) => void;
}

const GALLERY_CATEGORIES = [
  'Barchasi',
  'Sohillar',
  'Tog‘lar',
  'Shaharlar',
  'Arxitektura',
  'Tabiat',
  'Tarixiy joylar',
  'Lyuks manzillar',
];

export const GalleryAndAbout: React.FC<GalleryAndAboutProps> = ({
  gallery,
  language,
  onNotify,
  onJumpToSection,
}) => {
  const t = UI_COPY[language];
  const [activeCategory, setActiveCategory] = useState('Barchasi');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Newsletter
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const filteredGallery = useMemo(() => {
    if (activeCategory === 'Barchasi') return gallery;
    return gallery.filter((g) => g.category === activeCategory);
  }, [gallery, activeCategory]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.includes('@')) {
      onNotify('Iltimos, to‘g‘ri elektron pochta manzilini kiriting.');
      return;
    }
    onNotify('Yangiliklar va maxsus takliflarga muvaffaqiyatli obuna bo‘ldingiz!');
    setNewsletterEmail('');
  };

  return (
    <>
      {/* INSPIRATION MASONRY GALLERY */}
      <section id="gallery" className="py-16 sm:py-24 bg-white border-t border-[#E8EDF2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#C6A66B] tracking-wide mb-2">
                Dunyo Manziralari
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#101C2C] tracking-tight">
                {t.galleryTitle}
              </h2>
            </div>
            <p className="text-sm text-[#172A40]/70 max-w-md">
              To‘liq ekranda ko‘rish uchun istalgan manzil tasvirini tanlang.
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-8">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#3286C8] text-white'
                    : 'bg-[#F8F9FA] text-[#172A40] hover:bg-[#E8EDF2]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Responsive Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredGallery.map((item, idx) => (
              <figure
                key={item.id}
                onClick={() => setLightboxIdx(idx)}
                className="group relative break-inside-avoid rounded-2xl overflow-hidden border border-[#E8EDF2] bg-[#101C2C] cursor-pointer"
              >
                <div
                  className={
                    item.aspect === 'tall'
                      ? 'h-80'
                      : item.aspect === 'wide'
                      ? 'h-56'
                      : 'h-64'
                  }
                >
                  <DestinationVisual
                    imageUrl={item.imageUrl}
                    motif={item.motif}
                    title={item.titleUz}
                    seedKey={item.id}
                    className="w-full h-full"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#101C2C]/85 via-[#101C2C]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/85 text-[#101C2C] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </span>
                <figcaption className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-[11px] font-semibold text-[#C6A66B] mb-0.5">
                    {item.countryUz} · {item.cityUz} · {item.category}
                  </p>
                  <p className="text-sm font-bold leading-snug">{item.titleUz}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / TRUST SECTION */}
      <section id="about" className="py-16 sm:py-20 bg-[#101C2C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-semibold text-[#C6A66B] tracking-wide">
                TRAVELEX Haqida
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Dunyoni kashf etish vaqti keldi.
              </h2>
              <p className="text-sm sm:text-base text-[#E8EDF2]/80 leading-relaxed">
                TRAVELEX — sayohatchilar uchun 195 ta davlat bo‘ylab yo‘nalishlarni o‘rganish,
                aviareyslarni solishtirish, mehmonxonalar topish va sayohat rejalarini bir joyda
                tashkil etish imkonini beruvchi zamonaviy platforma.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-[#172A40] border border-white/10">
                <Globe className="w-5 h-5 text-[#3286C8] mb-3" />
                <p className="text-2xl font-extrabold tabular-nums mb-1">195</p>
                <p className="text-xs text-[#E8EDF2]/75">Qamrab olingan jahon davlatlari</p>
              </div>
              <div className="p-5 rounded-2xl bg-[#172A40] border border-white/10">
                <Compass className="w-5 h-5 text-[#C6A66B] mb-3" />
                <p className="text-2xl font-extrabold tabular-nums mb-1">6 ta qit’a</p>
                <p className="text-xs text-[#E8EDF2]/75">To‘liq geografik atlas va tavsiyalar</p>
              </div>
              <div className="p-5 rounded-2xl bg-[#172A40] border border-white/10">
                <ShieldCheck className="w-5 h-5 text-[#3286C8] mb-3" />
                <p className="text-2xl font-extrabold tabular-nums mb-1">API Tayyor</p>
                <p className="text-xs text-[#E8EDF2]/75">
                  Avia, mehmonxona va to‘lov tizimlariga mos arxitektura
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MULTI-COLUMN EDITORIAL FOOTER */}
      <footer className="bg-[#0B1420] text-[#E8EDF2] border-t border-white/10 pt-14 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            <div className="space-y-4">
              <span className="text-xl font-extrabold tracking-tight text-white block">
                TRAVELEX
              </span>
              <p className="text-xs text-[#E8EDF2]/70 leading-relaxed">
                Dunyoni kashf etish vaqti keldi. Xalqaro yo‘nalishlar, aviabiletlar va
                mehmonxonalar bir platformada.
              </p>
              <div className="flex items-center gap-3 text-xs text-[#E8EDF2]/70">
                <a href="#about" className="hover:text-[#C6A66B] transition-colors">
                  Instagram
                </a>
                <span>·</span>
                <a href="#about" className="hover:text-[#C6A66B] transition-colors">
                  Telegram
                </a>
                <span>·</span>
                <a href="#about" className="hover:text-[#C6A66B] transition-colors">
                  YouTube
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
                Yo‘nalishlar
              </h3>
              <ul className="space-y-2.5 text-xs text-[#E8EDF2]/75">
                <li>
                  <button
                    type="button"
                    onClick={() => onJumpToSection('#countries')}
                    className="hover:text-white cursor-pointer"
                  >
                    Barcha davlatlar (195)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onJumpToSection('#destinations')}
                    className="hover:text-white cursor-pointer"
                  >
                    Mashhur manzillar
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onJumpToSection('#packages')}
                    className="hover:text-white cursor-pointer"
                  >
                    Sayohat paketlari
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onJumpToSection('#gallery')}
                    className="hover:text-white cursor-pointer"
                  >
                    Ilhom galereyasi
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
                Bron va Qo‘llab-quvvatlash
              </h3>
              <ul className="space-y-2.5 text-xs text-[#E8EDF2]/75">
                <li>
                  <button
                    type="button"
                    onClick={() => onJumpToSection('#flights')}
                    className="hover:text-white cursor-pointer"
                  >
                    Aviabilet qidiruvi
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onJumpToSection('#hotels')}
                    className="hover:text-white cursor-pointer"
                  >
                    Mehmonxonalar broni
                  </button>
                </li>
                <li className="flex items-center gap-2 pt-1">
                  <Phone className="w-3.5 h-3.5 text-[#C6A66B]" />
                  <span>+998 71 200 45 00</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#C6A66B]" />
                  <span>support@travelex.uz</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#C6A66B]" />
                  <span>Toshkent, Amir Temur shoh ko‘chasi 107</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
                Yangiliklarga obuna
              </h3>
              <p className="text-xs text-[#E8EDF2]/70 mb-3">
                Yangi yo‘nalishlar va mavsumiy takliflar haqida birinchi bo‘lib xabardor bo‘ling.
              </p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Elektron pochtangiz"
                  className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-[#172A40] border border-white/15 text-xs text-white placeholder:text-[#E8EDF2]/45 focus:outline-none focus:border-[#3286C8]"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-lg bg-[#3286C8] hover:bg-[#2770aa] text-white text-xs font-semibold shrink-0 cursor-pointer"
                >
                  Yuborish
                </button>
              </form>
            </div>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#E8EDF2]/60">
            <p>© {new Date().getFullYear()} TRAVELEX. Barcha huquqlar himoyalangan.</p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-white cursor-pointer"
              >
                Maxfiylik siyosati
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="hover:text-white cursor-pointer"
              >
                Foydalanish shartlari
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* LIGHTBOX VIEWER */}
      {lightboxIdx !== null && filteredGallery[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1420]/95 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Yopish"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((prev) =>
                prev === null
                  ? 0
                  : (prev - 1 + filteredGallery.length) % filteredGallery.length
              );
            }}
            aria-label="Oldingi rasm"
            className="absolute left-4 sm:left-8 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            className="max-w-4xl w-full rounded-2xl overflow-hidden bg-[#101C2C] border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-[60vh]">
              <DestinationVisual
                imageUrl={filteredGallery[lightboxIdx].imageUrl}
                motif={filteredGallery[lightboxIdx].motif}
                title={filteredGallery[lightboxIdx].titleUz}
                seedKey={filteredGallery[lightboxIdx].id}
                className="w-full h-full"
                priority
              />
            </div>
            <div className="p-5 text-white flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#C6A66B] font-semibold">
                  {filteredGallery[lightboxIdx].countryUz} · {filteredGallery[lightboxIdx].cityUz}
                </p>
                <h3 className="text-lg font-bold">{filteredGallery[lightboxIdx].titleUz}</h3>
                <p className="text-xs text-[#E8EDF2]/75 mt-1">
                  {filteredGallery[lightboxIdx].descriptionUz}
                </p>
              </div>
              <span className="text-xs font-mono text-[#E8EDF2]/60">
                {lightboxIdx + 1} / {filteredGallery.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((prev) =>
                prev === null ? 0 : (prev + 1) % filteredGallery.length
              );
            }}
            aria-label="Keyingi rasm"
            className="absolute right-4 sm:right-8 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* LEGAL MODALS */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 bg-[#101C2C]/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#101C2C]">
                {legalModal === 'privacy' ? 'Maxfiylik siyosati' : 'Foydalanish shartlari'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="p-1.5 rounded-lg hover:bg-[#E8EDF2] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[#172A40]/80 leading-relaxed">
              {legalModal === 'privacy'
                ? 'TRAVELEX platformasi namoyish rejimida ishlaydi. Maxfiy pasport raqamlari va to‘lov kartalari ma’lumotlari localStorage xotirasida saqlanmaydi. Shaxsiy kabinet va saqlangan manzillar faqat brauzeringizdagi demo tajriba uchun saqlanadi.'
                : 'Ushbu veb-platformadagi barcha parvoz jadvallari, mehmonxona narxlari va bron tasdiqlari namoyish (demo) maqsadida taqdim etilgan. Haqiqiy chipta va turar joy rasmiylashtirish faqat vakolatli hamkor API va to‘lov tizimlari ulanganidan keyin amalga oshiriladi.'}
            </p>
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              className="px-5 py-2 rounded-xl bg-[#101C2C] text-white text-xs font-semibold cursor-pointer"
            >
              Tushunarli
            </button>
          </div>
        </div>
      )}
    </>
  );
};
