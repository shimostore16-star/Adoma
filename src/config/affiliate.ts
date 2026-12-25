import type {
  AffiliateConfigState,
  AffiliatePartnerId,
  Hotel,
  Language,
  SearchParams,
} from '../types';

/**
 * ============================================================================
 * 1) معرّفات الإحالة المركزية (AFFILIATE_IDS) — عدّل القيم هنا فقط عند التفعيل
 * Central Affiliate IDs & Markers — Replace these demo values with live IDs
 * ============================================================================
 */
export const AFFILIATE_IDS = {
  /** Booking.com Affiliate Partner ID (AID) */
  BOOKING_AID: 'DEMO_BOOKING_AID_001',
  /** Agoda Partners Campaign ID (CID) */
  AGODA_CID: 'DEMO_AGODA_CID_002',
  /** Travelpayouts Partner Marker & Tracking Script ID (TRS) */
  TRAVELPAYOUTS_MARKER: 'DEMO_TP_MARKER_003',
  TRAVELPAYOUTS_TRS: 'DEMO_TRS_900',
  /** Default currency & fallback destination when user leaves search empty */
  DEFAULT_CURRENCY: 'USD',
} as const;

/**
 * ============================================================================
 * 2) إعدادات منصات الإحالة (تفعيل/تعطيل + الهوية البرتقالية Adoma)
 * ============================================================================
 */
export const DEFAULT_AFFILIATE_CONFIG: AffiliateConfigState = {
  partners: {
    booking: {
      id: 'booking',
      name: 'Booking.com',
      enabled: true,
      markerLabel: 'AID',
      markerValue: AFFILIATE_IDS.BOOKING_AID,
      baseUrl: 'https://www.booking.com/searchresults.html',
      accentHex: '#FF6A00',
      noteAr: `استبدل ${AFFILIATE_IDS.BOOKING_AID} برقم AID الخاص بحسابك في Booking.com Affiliate Partner.`,
      noteEn: `Replace ${AFFILIATE_IDS.BOOKING_AID} with your live Booking.com Affiliate Partner AID.`,
    },
    agoda: {
      id: 'agoda',
      name: 'Agoda',
      enabled: true,
      markerLabel: 'CID',
      markerValue: AFFILIATE_IDS.AGODA_CID,
      baseUrl: 'https://www.agoda.com/search',
      accentHex: '#E55F00',
      noteAr: `استبدل ${AFFILIATE_IDS.AGODA_CID} برقم CID الخاص بحسابك في Agoda Partners.`,
      noteEn: `Replace ${AFFILIATE_IDS.AGODA_CID} with your live Agoda Partners CID.`,
    },
    travelpayouts: {
      id: 'travelpayouts',
      name: 'Travelpayouts',
      enabled: true,
      markerLabel: 'Marker',
      markerValue: AFFILIATE_IDS.TRAVELPAYOUTS_MARKER,
      secondaryLabel: 'TRS',
      secondaryValue: AFFILIATE_IDS.TRAVELPAYOUTS_TRS,
      baseUrl: 'https://search.hotellook.com',
      accentHex: '#FF6A00',
      noteAr: `استبدل ${AFFILIATE_IDS.TRAVELPAYOUTS_MARKER} و ${AFFILIATE_IDS.TRAVELPAYOUTS_TRS} بمعرّف Travelpayouts الخاص بك.`,
      noteEn: `Replace ${AFFILIATE_IDS.TRAVELPAYOUTS_MARKER} and ${AFFILIATE_IDS.TRAVELPAYOUTS_TRS} with your Travelpayouts marker and TRS.`,
    },
  },
  showWidgetSlots: true,
  widgetCodes: {
    searchWidget: '',
    resultsWidget: '',
  },
};

export const PARTNER_ORDER: AffiliatePartnerId[] = ['booking', 'agoda', 'travelpayouts'];

/**
 * ============================================================================
 * 3) مولّد روابط الإحالة الديناميكي حسب الوجهة والتواريخ والضيوف والعملة واللغة
 * Dynamic Affiliate URL Builder (no internal checkout; opens partner site)
 * ============================================================================
 */
export function buildAffiliateUrl(
  partnerId: AffiliatePartnerId,
  config: AffiliateConfigState,
  hotel: Hotel,
  search: SearchParams,
  currencyCode: string = AFFILIATE_IDS.DEFAULT_CURRENCY,
  lang: Language = 'ar'
): string {
  const partner = config.partners[partnerId];
  const activeCurrency = currencyCode || AFFILIATE_IDS.DEFAULT_CURRENCY;
  const fallbackDestination = search.destination.trim();
  const queryTarget = `${hotel.name.en} ${hotel.city.en || fallbackDestination}`.trim();

  return buildPartnerSearchUrl({
    partnerId,
    config,
    destinationQuery: queryTarget,
    checkIn: search.checkIn,
    checkOut: search.checkOut,
    adults: search.adults,
    children: search.children,
    rooms: search.rooms,
    currencyCode: activeCurrency,
    lang,
    fallbackBaseUrl: partner.baseUrl,
  });
}

export interface PartnerSearchUrlInput {
  partnerId: AffiliatePartnerId;
  config: AffiliateConfigState;
  destinationQuery: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  rooms: number;
  currencyCode?: string;
  lang?: Language;
  fallbackBaseUrl?: string;
}

export function buildPartnerSearchUrl({
  partnerId,
  config,
  destinationQuery,
  checkIn,
  checkOut,
  adults,
  children,
  rooms,
  currencyCode = AFFILIATE_IDS.DEFAULT_CURRENCY,
  lang = 'ar',
  fallbackBaseUrl,
}: PartnerSearchUrlInput): string {
  const partner = config.partners[partnerId];
  const baseUrl = fallbackBaseUrl ?? partner.baseUrl;
  const safeAdults = Math.max(1, adults);
  const safeChildren = Math.max(0, children);
  const safeRooms = Math.max(1, rooms);
  const totalGuests = safeAdults + safeChildren;
  const safeDestination = destinationQuery.trim();

  if (partnerId === 'booking') {
    const params = new URLSearchParams({
      aid: partner.markerValue || AFFILIATE_IDS.BOOKING_AID,
      checkin: checkIn,
      checkout: checkOut,
      group_adults: String(safeAdults),
      group_children: String(safeChildren),
      no_rooms: String(safeRooms),
      selected_currency: currencyCode,
      lang: lang === 'ar' ? 'ar' : 'en-us',
    });
    if (safeDestination) params.set('ss', safeDestination);
    return `${baseUrl}?${params.toString()}`;
  }

  if (partnerId === 'agoda') {
    const params = new URLSearchParams({
      cid: partner.markerValue || AFFILIATE_IDS.AGODA_CID,
      checkIn,
      checkOut,
      rooms: String(safeRooms),
      adults: String(safeAdults),
      children: String(safeChildren),
      currencyCode,
      locale: lang === 'ar' ? 'ar-ae' : 'en-us',
    });
    if (safeDestination) params.set('textToSearch', safeDestination);
    return `${baseUrl}?${params.toString()}`;
  }

  // Travelpayouts / Hotellook
  const params = new URLSearchParams({
    checkIn,
    checkOut,
    adults: String(totalGuests),
    rooms: String(safeRooms),
    currency: currencyCode,
    locale: lang === 'ar' ? 'ar' : 'en',
    marker: partner.markerValue || AFFILIATE_IDS.TRAVELPAYOUTS_MARKER,
    trs: partner.secondaryValue || AFFILIATE_IDS.TRAVELPAYOUTS_TRS,
  });
  if (safeDestination) params.set('destination', safeDestination);
  return `${baseUrl}?${params.toString()}`;
}

/**
 * ============================================================================
 * 4) قوالب جاهزة لأكواد الـ Widgets (بعملة USD الافتراضية وبدون وجهة ثابتة)
 * ============================================================================
 */
export const AFFILIATE_WIDGET_SNIPPETS = {
  searchWidget: `<!-- Travelpayouts Search Form Widget Placeholder (Adoma) -->
<script async src="https://tp.media/content?trs=${AFFILIATE_IDS.TRAVELPAYOUTS_TRS}&shmarker=${AFFILIATE_IDS.TRAVELPAYOUTS_MARKER}&locale=ar&curr=${AFFILIATE_IDS.DEFAULT_CURRENCY}&promo_id=4041&campaign_id=101" charset="utf-8"></script>`,
  resultsWidget: `<!-- Booking.com / Agoda Deals Banner Widget Placeholder (Adoma) -->
<div class="booking-affiliate-widget" data-aid="${AFFILIATE_IDS.BOOKING_AID}" data-currency="${AFFILIATE_IDS.DEFAULT_CURRENCY}"></div>`,
};
