import { CurrencyCode, Flight, Hotel } from '../types/travel';

/**
 * TRAVELEX API Integratsiya Arxitekturasi
 * Kelajakda real aviakompaniya (Amadeus / Sabre / Duffel), mehmonxona,
 * xaritalar, to'lov tizimlari (Stripe / Payme / Click) va valyuta API'larini
 * ulash uchun tayyor modulli interfeyslar.
 */

export interface ApiProviderConfig {
  flightProviderUrl?: string;
  hotelProviderUrl?: string;
  mapsProviderKey?: string;
  paymentGatewayUrl?: string;
  currencyRatesUrl?: string;
  mode: 'demo' | 'live';
}

export const API_CONFIG: ApiProviderConfig = {
  flightProviderUrl: import.meta.env.VITE_FLIGHT_API_URL || undefined,
  hotelProviderUrl: import.meta.env.VITE_HOTEL_API_URL || undefined,
  mapsProviderKey: import.meta.env.VITE_MAPS_API_KEY || undefined,
  paymentGatewayUrl: import.meta.env.VITE_PAYMENT_API_URL || undefined,
  currencyRatesUrl: import.meta.env.VITE_CURRENCY_API_URL || undefined,
  mode: 'demo',
};

export const CURRENCY_RATES: Record<CurrencyCode, { rate: number; symbol: string; label: string }> = {
  USD: { rate: 1, symbol: '$', label: 'USD' },
  UZS: { rate: 12850, symbol: 'so‘m', label: 'UZS' },
  EUR: { rate: 0.92, symbol: '€', label: 'EUR' },
};

export function formatCurrency(amountUsd: number, currency: CurrencyCode): string {
  const cfg = CURRENCY_RATES[currency];
  const converted = Math.round(amountUsd * cfg.rate);
  if (currency === 'UZS') {
    return `${converted.toLocaleString('uz-UZ').replace(/,/g, ' ')} ${cfg.symbol}`;
  }
  return `${cfg.symbol}${converted.toLocaleString('en-US')}`;
}

export interface FlightSearchQuery {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  adults: number;
  children: number;
  cabin: string;
}

export interface HotelSearchQuery {
  location: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

export const TravelApiService = {
  isLiveFlightEnabled(): boolean {
    return Boolean(API_CONFIG.flightProviderUrl);
  },

  isLiveHotelEnabled(): boolean {
    return Boolean(API_CONFIG.hotelProviderUrl);
  },

  async searchFlights(
    query: FlightSearchQuery,
    demoDataset: Flight[]
  ): Promise<{ results: Flight[]; source: 'demo' | 'live' }> {
    if (API_CONFIG.flightProviderUrl) {
      // Real API ulanish nuqtasi:
      // const res = await fetch(`${API_CONFIG.flightProviderUrl}/search`, { ... });
      // return { results: await res.json(), source: 'live' };
    }
    const qOrig = query.origin.trim().toLowerCase();
    const qDest = query.destination.trim().toLowerCase();
    const filtered = demoDataset.filter((f) => {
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
    return {
      results: filtered.length > 0 ? filtered : demoDataset,
      source: 'demo',
    };
  },

  async searchHotels(
    query: HotelSearchQuery,
    demoDataset: Hotel[]
  ): Promise<{ results: Hotel[]; source: 'demo' | 'live' }> {
    if (API_CONFIG.hotelProviderUrl) {
      // Real mehmonxona API ulanish nuqtasi
    }
    const qLoc = query.location.trim().toLowerCase();
    const filtered = demoDataset.filter(
      (h) =>
        !qLoc ||
        h.cityUz.toLowerCase().includes(qLoc) ||
        h.countryUz.toLowerCase().includes(qLoc) ||
        h.name.toLowerCase().includes(qLoc)
    );
    return {
      results: filtered.length > 0 ? filtered : demoDataset,
      source: 'demo',
    };
  },

  async convertCurrencyLive(amountUsd: number, target: CurrencyCode): Promise<number> {
    if (API_CONFIG.currencyRatesUrl) {
      // Real valyuta kursi API nuqtasi
    }
    return Math.round(amountUsd * CURRENCY_RATES[target].rate);
  },
};
