import { LanguageCode } from '../types/travel';

export interface UiDictionary {
  navHome: string;
  navCountries: string;
  navDestinations: string;
  navFlights: string;
  navHotels: string;
  navAbout: string;
  loginBtn: string;
  accountBtn: string;
  heroHeadline: string;
  heroTagline: string;
  heroDesc: string;
  tabFlight: string;
  tabHotel: string;
  tabPackage: string;
  searchAction: string;
  popularTitle: string;
  popularSubtitle: string;
  countriesTitle: string;
  countriesSubtitle: string;
  flightsTitle: string;
  hotelsTitle: string;
  packagesTitle: string;
  galleryTitle: string;
}

export const UI_COPY: Record<LanguageCode, UiDictionary> = {
  UZ: {
    navHome: 'Bosh sahifa',
    navCountries: 'Davlatlar',
    navDestinations: 'Yo‘nalishlar',
    navFlights: 'Aviabiletlar',
    navHotels: 'Mehmonxonalar',
    navAbout: 'Biz haqimizda',
    loginBtn: 'Kirish',
    accountBtn: 'Kabinet',
    heroHeadline: 'Dunyo sizni kutmoqda.',
    heroTagline: 'Dunyoni kashf etish vaqti keldi.',
    heroDesc:
      'Orzuyingizdagi manzilni tanlang va unutilmas sayohatingizni bugunoq boshlang.',
    tabFlight: 'Aviabilet',
    tabHotel: 'Mehmonxona',
    tabPackage: 'Sayohat paketi',
    searchAction: 'Sayohatni qidirish',
    popularTitle: 'Dunyoning eng mashhur manzillari',
    popularSubtitle: 'Keyingi sarguzashtingiz shu yerdan boshlanadi.',
    countriesTitle: 'Barcha davlatlarni kashf eting',
    countriesSubtitle:
      'Dunyoning barcha qit’alaridagi 195 ta davlat, poytaxtlar, diqqatga sazovor maskanlar va sayohat imkoniyatlari.',
    flightsTitle: 'Aviabiletlar qidiruvi va bron qilish',
    hotelsTitle: 'Tanlangan mehmonxonalar va kurortlar',
    packagesTitle: 'Tayyor sayohat paketlari',
    galleryTitle: 'Jahon sayohat ilhomi galereyasi',
  },
  EN: {
    navHome: 'Home',
    navCountries: 'Countries',
    navDestinations: 'Destinations',
    navFlights: 'Flights',
    navHotels: 'Hotels',
    navAbout: 'About Us',
    loginBtn: 'Sign In',
    accountBtn: 'Account',
    heroHeadline: 'Dunyo sizni kutmoqda.',
    heroTagline: 'Dunyoni kashf etish vaqti keldi.',
    heroDesc:
      'Orzuyingizdagi manzilni tanlang va unutilmas sayohatingizni bugunoq boshlang.',
    tabFlight: 'Flights',
    tabHotel: 'Hotels',
    tabPackage: 'Packages',
    searchAction: 'Search Travel',
    popularTitle: 'World’s Most Popular Destinations',
    popularSubtitle: 'Your next adventure starts right here.',
    countriesTitle: 'Explore All Countries Worldwide',
    countriesSubtitle:
      '195 countries across every continent with capitals, landmarks, and travel insights.',
    flightsTitle: 'Flight Search & Reservation',
    hotelsTitle: 'Curated Hotels & Resorts',
    packagesTitle: 'Curated Travel Packages',
    galleryTitle: 'Global Travel Inspiration Gallery',
  },
  RU: {
    navHome: 'Главная',
    navCountries: 'Страны',
    navDestinations: 'Направления',
    navFlights: 'Авиабилеты',
    navHotels: 'Отели',
    navAbout: 'О нас',
    loginBtn: 'Войти',
    accountBtn: 'Кабинет',
    heroHeadline: 'Dunyo sizni kutmoqda.',
    heroTagline: 'Dunyoni kashf etish vaqti keldi.',
    heroDesc:
      'Orzuyingizdagi manzilni tanlang va unutilmas sayohatingizni bugunoq boshlang.',
    tabFlight: 'Авиабилеты',
    tabHotel: 'Отели',
    tabPackage: 'Турпакеты',
    searchAction: 'Найти путешествие',
    popularTitle: 'Самые популярные направления мира',
    popularSubtitle: 'Ваше следующее приключение начинается здесь.',
    countriesTitle: 'Исследуйте все страны мира',
    countriesSubtitle:
      '195 стран на всех континентах, столицы, достопримечательности и маршруты.',
    flightsTitle: 'Поиск и бронирование авиабилетов',
    hotelsTitle: 'Избранные отели и курорты',
    packagesTitle: 'Готовые туристические пакеты',
    galleryTitle: 'Галерея вдохновения путешествий',
  },
};
