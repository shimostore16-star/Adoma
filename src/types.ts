export type Language = 'ar' | 'en';

export type NavTab = 'explore' | 'bookings' | 'favorites' | 'account';

export type AffiliatePartnerId = 'booking' | 'agoda' | 'travelpayouts';

export type QuickFilterKey =
  | 'all'
  | 'popular'
  | 'metro'
  | 'seaview'
  | 'resorts'
  | 'deals'
  | 'family'
  | 'budget';

export type PriceRangeKey =
  | 'all'
  | 'under_500'
  | '500_1000'
  | '1000_1500'
  | 'over_1500';

export type SortOption = 'recommended' | 'price_asc' | 'price_desc' | 'rating_desc';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface CurrencyInfo {
  code: string;
  nameAr: string;
  nameEn: string;
  symbol: string;
  flag: string;
  decimals: number;
}

export interface ExchangeRateState {
  base: 'QAR';
  rates: Record<string, number>;
  source: 'exchangerate-api' | 'frankfurter' | 'fallback';
  updatedAt: string;
  loading: boolean;
}

export interface PartnerPlatformConfig {
  id: AffiliatePartnerId;
  name: string;
  enabled: boolean;
  markerLabel: string;
  markerValue: string;
  secondaryLabel?: string;
  secondaryValue?: string;
  baseUrl: string;
  accentHex: string;
  noteAr: string;
  noteEn: string;
}

export interface AffiliateConfigState {
  partners: Record<AffiliatePartnerId, PartnerPlatformConfig>;
  showWidgetSlots: boolean;
  widgetCodes: {
    searchWidget: string;
    resultsWidget: string;
  };
}

export interface HotelPartnerOffer {
  partnerId: AffiliatePartnerId;
  nightlyRateQar: number;
  perkAr: string;
  perkEn: string;
  querySlug: string;
}

export interface Hotel {
  id: string;
  name: LocalizedText;
  city: LocalizedText;
  cityKey: string;
  district: LocalizedText;
  districtKey: string;
  image: string;
  gallery?: string[];
  imagePosition?: string;
  stars: 3 | 4 | 5;
  rating: number;
  reviewCount: number;
  basePriceQar: number;
  originalPriceQar?: number;
  highlight: LocalizedText;
  highlightIcon: 'cancellation' | 'breakfast' | 'metro' | 'beach' | 'family' | 'deal';
  categories: Exclude<QuickFilterKey, 'all'>[];
  metroDistanceMin?: number;
  offers: HotelPartnerOffer[];
}

export interface SearchParams {
  destination: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  rooms: number;
}

export interface BookingClickRecord {
  id: string;
  hotelId: string;
  hotelName: LocalizedText;
  district: LocalizedText;
  image: string;
  partnerId: AffiliatePartnerId;
  partnerName: string;
  affiliateUrl: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guestsLabel: string;
  nightlyPriceDisplay: string;
  totalPriceDisplay: string;
  currencyCode: string;
  clickedAt: string;
}
