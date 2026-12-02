export type Continent =
  | 'Osiyo'
  | 'Yevropa'
  | 'Afrika'
  | 'Shimoliy Amerika'
  | 'Janubiy Amerika'
  | 'Okeaniya';

export type ScenicMotif =
  | 'alpine'
  | 'mediterranean'
  | 'desert_pyramids'
  | 'tropical_lagoon'
  | 'east_asia_pagoda'
  | 'futuristic_skyline'
  | 'islamic_domes'
  | 'european_classic'
  | 'nordic_fjord'
  | 'savanna'
  | 'andes_peaks'
  | 'caribbean_cove'
  | 'metropolis';

export type CurrencyCode = 'USD' | 'UZS' | 'EUR';
export type LanguageCode = 'UZ' | 'EN' | 'RU';
export type CabinClass = 'Ekonom' | 'Biznes klass' | 'Birinchi klass';
export type TripType = 'round-trip' | 'one-way' | 'multi-city';

export interface Country {
  id: string;
  code: string;
  flag: string;
  nameUz: string;
  capitalUz: string;
  continent: Continent;
  popular: boolean;
  imageUrl?: string;
  motif: ScenicMotif;
  accentHex: string;
  descriptionUz: string;
  citiesUz: string[];
  attractionsUz: string[];
  visaInfoUz: string;
  bestSeasonUz: string;
  flightDurationFromTashkent: string;
  startingPriceUsd: number;
  rating: number;
  airportCode: string;
}

export interface Destination {
  id: string;
  countryId: string;
  countryUz: string;
  cityUz: string;
  titleUz: string;
  shortDescUz: string;
  priceUsd: number;
  rating: number;
  imageUrl?: string;
  motif: ScenicMotif;
  category: 'Sohillar' | 'Tog‘lar' | 'Shaharlar' | 'Arxitektura' | 'Tabiat' | 'Tarixiy joylar' | 'Lyuks manzillar';
}

export interface AirlineInfo {
  id: string;
  name: string;
  code: string;
  color: string;
  accentColor: string;
}

export interface Flight {
  id: string;
  airline: AirlineInfo;
  flightNumber: string;
  originCity: string;
  originAirport: string;
  originCode: string;
  destinationCity: string;
  destinationAirport: string;
  destinationCode: string;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  durationLabel: string;
  stops: number;
  stopCity?: string;
  priceUsd: number;
  cabinPricesUsd: Record<CabinClass, number>;
  refundableLabel: 'Qisman qaytariladi' | 'To‘liq qaytariladi' | 'Qaytarilmaydi';
  baggageKg: number;
  carryOnKg: number;
  tagLabel?: 'Eng arzon' | 'Tavsiya etilgan' | 'Eksklyuziv' | 'Eng tezkor';
  aircraft: string;
  isDemo: true;
}

export interface HotelRoom {
  id: string;
  nameUz: string;
  sizeSqm: number;
  maxGuests: number;
  bedTypeUz: string;
  pricePerNightUsd: number;
  featuresUz: string[];
}

export interface Hotel {
  id: string;
  name: string;
  countryId: string;
  countryUz: string;
  cityUz: string;
  addressUz: string;
  stars: 3 | 4 | 5;
  rating: number;
  reviewsCount: number;
  typeUz: 'Kurort' | 'Butik mehmonxona' | 'Shahar markazi' | 'Villa';
  pricePerNightUsd: number;
  imageUrl?: string;
  motif: ScenicMotif;
  amenitiesUz: string[];
  descriptionUz: string;
  rooms: HotelRoom[];
  isDemo: true;
}

export interface TravelPackage {
  id: string;
  titleUz: string;
  countryId: string;
  countryUz: string;
  categoryUz:
    | 'Romantik sayohatlar'
    | 'Oilaviy ta’til'
    | 'Sarguzasht turlari'
    | 'Sohil dam olishi'
    | 'Lyuks sayohat'
    | 'Madaniy turlar'
    | 'Dam olish kunlari';
  durationDays: number;
  datesUz: string;
  priceUsd: number;
  includedUz: string[];
  descriptionUz: string;
  imageUrl?: string;
  motif: ScenicMotif;
  rating: number;
  isDemo: true;
}

export interface GalleryItem {
  id: string;
  titleUz: string;
  countryUz: string;
  cityUz: string;
  category:
    | 'Sohillar'
    | 'Tog‘lar'
    | 'Shaharlar'
    | 'Arxitektura'
    | 'Tabiat'
    | 'Tarixiy joylar'
    | 'Lyuks manzillar';
  aspect: 'tall' | 'wide' | 'square';
  imageUrl?: string;
  motif: ScenicMotif;
  descriptionUz: string;
}

export interface DemoBookingRecord {
  reference: string;
  type: 'flight' | 'hotel' | 'package';
  title: string;
  subtitle: string;
  dateLabel: string;
  travelersLabel: string;
  totalUsd: number;
  currencyAtBooking: CurrencyCode;
  statusUz: 'Namoyish broni tasdiqlandi';
  createdAt: string;
  passengerSummary: string;
  isDemo: true;
}

export interface DemoUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  joinedAt: string;
  isDemoAuth: true;
}
