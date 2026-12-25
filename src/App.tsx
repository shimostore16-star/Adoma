import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Building2,
  ChevronDown,
  Flame,
  Heart,
  Info,
  MapPin,
  Palmtree,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Tag,
  TrainFront,
  Users,
  Wallet,
  Waves,
} from 'lucide-react';
import { AccountView } from './components/AccountView';
import {
  BookingConfirmModal,
  type PendingBookingSelection,
} from './components/BookingConfirmModal';
import { BookingsView } from './components/BookingsView';
import { BottomNav } from './components/BottomNav';
import { Header } from './components/Header';
import { HotelCard } from './components/HotelCard';
import { LegalModal, type LegalDocKey } from './components/LegalModal';
import { SearchBar } from './components/SearchBar';
import { WidgetSlot } from './components/WidgetSlot';
import { DEFAULT_AFFILIATE_CONFIG } from './config/affiliate';
import {
  FALLBACK_RATES_FROM_QAR,
  fetchLiveExchangeRates,
  formatMoney,
} from './data/currencies';
import {
  DISTRICT_FILTERS,
  getRotatingHeroImage,
  HOTELS_WITH_GALLERY,
} from './data/hotels';
import { QUICK_FILTER_LABELS, UI_TEXT } from './i18n/translations';
import type {
  AffiliateConfigState,
  AffiliatePartnerId,
  BookingClickRecord,
  ExchangeRateState,
  Hotel,
  Language,
  NavTab,
  PriceRangeKey,
  QuickFilterKey,
  SearchParams,
  SortOption,
} from './types';

const STORAGE_KEYS = {
  lang: 'adooma_booking_lang_v1',
  currency: 'adooma_booking_currency_v2',
  favorites: 'adooma_booking_favorites_v1',
  bookings: 'adooma_booking_bookings_v1',
  affiliate: 'adooma_booking_affiliate_config_v1',
};

const QUICK_FILTERS: QuickFilterKey[] = [
  'all',
  'popular',
  'metro',
  'seaview',
  'resorts',
  'deals',
  'family',
  'budget',
];

const PRICE_RANGES: { key: PriceRangeKey; minQar?: number; maxQar?: number }[] = [
  { key: 'all' },
  { key: 'under_500', maxQar: 500 },
  { key: '500_1000', minQar: 500, maxQar: 1000 },
  { key: '1000_1500', minQar: 1000, maxQar: 1500 },
  { key: 'over_1500', minQar: 1500 },
];

function QuickFilterIcon({ filterKey, active }: { filterKey: QuickFilterKey; active: boolean }) {
  const cls = `w-3.5 h-3.5 shrink-0 ${active ? 'text-white' : 'text-brand'}`;
  switch (filterKey) {
    case 'popular':
      return <Flame className={cls} />;
    case 'metro':
      return <TrainFront className={cls} />;
    case 'seaview':
      return <Waves className={cls} />;
    case 'resorts':
      return <Palmtree className={cls} />;
    case 'deals':
      return <Tag className={cls} />;
    case 'family':
      return <Users className={cls} />;
    case 'budget':
      return <Wallet className={cls} />;
    case 'all':
    default:
      return null;
  }
}

const INITIAL_VISIBLE_COUNT = 8;
const LOAD_MORE_STEP = 8;

function getDefaultDates(): { checkIn: string; checkOut: string } {
  const start = new Date();
  start.setDate(start.getDate() + 3);
  const end = new Date(start);
  end.setDate(end.getDate() + 3);
  return {
    checkIn: start.toISOString().slice(0, 10),
    checkOut: end.toISOString().slice(0, 10),
  };
}

function calcNights(checkIn: string, checkOut: string): number {
  const a = new Date(checkIn).getTime();
  const b = new Date(checkOut).getTime();
  if (Number.isNaN(a) || Number.isNaN(b) || b <= a) return 1;
  return Math.max(1, Math.round((b - a) / (1000 * 60 * 60 * 24)));
}

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(() =>
    readStored<Language>(STORAGE_KEYS.lang, 'ar')
  );
  const [currency, setCurrency] = useState<string>(() =>
    readStored<string>(STORAGE_KEYS.currency, 'USD')
  );
  const [activeTab, setActiveTab] = useState<NavTab>('explore');
  const [activeFilter, setActiveFilter] = useState<QuickFilterKey>('all');
  const [priceRange, setPriceRange] = useState<PriceRangeKey>('all');
  const [districtFilter, setDistrictFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE_COUNT);
  const [favorites, setFavorites] = useState<string[]>(() =>
    readStored<string[]>(STORAGE_KEYS.favorites, [])
  );
  const [bookingHistory, setBookingHistory] = useState<BookingClickRecord[]>(() =>
    readStored<BookingClickRecord[]>(STORAGE_KEYS.bookings, [])
  );
  const [affiliateConfig, setAffiliateConfig] = useState<AffiliateConfigState>(() =>
    readStored<AffiliateConfigState>(STORAGE_KEYS.affiliate, DEFAULT_AFFILIATE_CONFIG)
  );
  const [toast, setToast] = useState<string | null>(null);
  const [pendingBooking, setPendingBooking] =
    useState<PendingBookingSelection | null>(null);
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocKey | null>(null);

  const defaultDates = useMemo(() => getDefaultDates(), []);
  const activeHeroImage = useMemo(() => getRotatingHeroImage(), []);
  const [search, setSearch] = useState<SearchParams>({
    destination: '',
    checkIn: defaultDates.checkIn,
    checkOut: defaultDates.checkOut,
    adults: 2,
    children: 0,
    rooms: 1,
  });

  const [rateState, setRateState] = useState<ExchangeRateState>({
    base: 'QAR',
    rates: { ...FALLBACK_RATES_FROM_QAR },
    source: 'fallback',
    updatedAt: new Date().toISOString(),
    loading: true,
  });

  const resultsRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<number | null>(null);
  const t = UI_TEXT[lang];

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  // Sync HTML lang & dir dynamically on language switch
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'Adoma — مقارنة وحجز الفنادق حول العالم'
        : 'Adoma — Compare & Book Hotels Worldwide';
    try {
      localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.currency, JSON.stringify(currency));
    } catch {
      // ignore
    }
  }, [currency]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
    } catch {
      // ignore
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookingHistory));
    } catch {
      // ignore
    }
  }, [bookingHistory]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.affiliate, JSON.stringify(affiliateConfig));
    } catch {
      // ignore
    }
  }, [affiliateConfig]);

  const loadExchangeRates = useCallback(async () => {
    setRateState((prev) => ({ ...prev, loading: true }));
    const next = await fetchLiveExchangeRates();
    setRateState({ ...next, loading: false });
  }, []);

  useEffect(() => {
    void loadExchangeRates();
  }, [loadExchangeRates]);

  const handleToggleLang = () => {
    const nextLang: Language = lang === 'ar' ? 'en' : 'ar';
    setLang(nextLang);
  };

  const handleToggleFavorite = (hotelId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(hotelId);
      showToast(exists ? t.removedFromFavorites : t.savedToFavorites);
      return exists ? prev.filter((id) => id !== hotelId) : [...prev, hotelId];
    });
  };

  const nights = useMemo(
    () => calcNights(search.checkIn, search.checkOut),
    [search.checkIn, search.checkOut]
  );

  const handleOpenBookingModal = (
    hotel: Hotel,
    partnerId: AffiliatePartnerId,
    nightlyPriceQar: number,
    isBestOffer: boolean
  ) => {
    setPendingBooking({
      hotel,
      partnerId,
      nightlyPriceQar,
      isBestOffer,
    });
  };

  const handleConfirmBookingRedirect = (
    hotel: Hotel,
    partnerId: AffiliatePartnerId,
    url: string,
    nightlyPriceQar: number,
    updatedSearch: SearchParams
  ) => {
    setSearch(updatedSearch);
    const chosenNights = calcNights(updatedSearch.checkIn, updatedSearch.checkOut);
    const partnerName = affiliateConfig.partners[partnerId].name;
    const totalGuests = updatedSearch.adults + updatedSearch.children;
    const guestsLabel = `${totalGuests} ${
      totalGuests === 1 ? t.guestSingular : t.guestsPlural
    } · ${updatedSearch.rooms} ${
      updatedSearch.rooms === 1 ? t.roomSingular : t.roomsPlural
    }`;

    const record: BookingClickRecord = {
      id: `${hotel.id}_${partnerId}_${Date.now()}`,
      hotelId: hotel.id,
      hotelName: hotel.name,
      district: hotel.district,
      image: hotel.image,
      partnerId,
      partnerName,
      affiliateUrl: url,
      checkIn: updatedSearch.checkIn,
      checkOut: updatedSearch.checkOut,
      nights: chosenNights,
      guestsLabel,
      nightlyPriceDisplay: formatMoney(
        nightlyPriceQar,
        currency,
        rateState.rates,
        lang
      ),
      totalPriceDisplay: formatMoney(
        nightlyPriceQar * chosenNights,
        currency,
        rateState.rates,
        lang
      ),
      currencyCode: currency,
      clickedAt: new Date().toISOString(),
    };

    setBookingHistory((prev) => [record, ...prev.slice(0, 29)]);
    setPendingBooking(null);
    showToast(`${t.openingPartner} ${partnerName}`);
  };

  // Compute lowest active price for accurate sorting
  const getEffectivePrice = useCallback(
    (hotel: Hotel) => {
      const activeRates = hotel.offers
        .filter((o) => affiliateConfig.partners[o.partnerId]?.enabled)
        .map((o) => o.nightlyRateQar);
      return activeRates.length > 0 ? Math.min(...activeRates) : hotel.basePriceQar;
    },
    [affiliateConfig.partners]
  );

  const filteredHotels = useMemo(() => {
    const destQ = search.destination.trim().toLowerCase();
    const activePriceBucket = PRICE_RANGES.find((p) => p.key === priceRange);

    let list = HOTELS_WITH_GALLERY.filter((hotel) => {
      if (activeFilter !== 'all' && !hotel.categories.includes(activeFilter)) {
        return false;
      }
      if (
        districtFilter !== 'all' &&
        hotel.districtKey !== districtFilter &&
        hotel.cityKey !== districtFilter
      ) {
        return false;
      }
      if (activePriceBucket && activePriceBucket.key !== 'all') {
        const effPrice = getEffectivePrice(hotel);
        if (activePriceBucket.minQar !== undefined && effPrice < activePriceBucket.minQar) {
          return false;
        }
        if (activePriceBucket.maxQar !== undefined && effPrice >= activePriceBucket.maxQar) {
          return false;
        }
      }
      if (destQ) {
        const matchesDest =
          hotel.name.ar.toLowerCase().includes(destQ) ||
          hotel.name.en.toLowerCase().includes(destQ) ||
          hotel.district.ar.toLowerCase().includes(destQ) ||
          hotel.district.en.toLowerCase().includes(destQ) ||
          hotel.city.ar.toLowerCase().includes(destQ) ||
          hotel.city.en.toLowerCase().includes(destQ);
        if (!matchesDest) return false;
      }
      return true;
    });

    if (sortBy === 'price_asc') {
      list = [...list].sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
    } else if (sortBy === 'price_desc') {
      list = [...list].sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
    } else if (sortBy === 'rating_desc') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [activeFilter, districtFilter, priceRange, search.destination, sortBy, getEffectivePrice]);

  const visibleHotels = useMemo(
    () => filteredHotels.slice(0, visibleCount),
    [filteredHotels, visibleCount]
  );

  const favoriteHotels = useMemo(
    () => HOTELS_WITH_GALLERY.filter((h) => favorites.includes(h.id)),
    [favorites]
  );

  const getPriceRangeLabel = (bucket: (typeof PRICE_RANGES)[number]): string => {
    if (bucket.key === 'all') return t.allPrices;
    if (bucket.key === 'under_500' && bucket.maxQar !== undefined) {
      return `${t.underLabel} ${formatMoney(bucket.maxQar, currency, rateState.rates, lang)}`;
    }
    if (bucket.key === 'over_1500' && bucket.minQar !== undefined) {
      return `+${formatMoney(bucket.minQar, currency, rateState.rates, lang)}`;
    }
    if (bucket.minQar !== undefined && bucket.maxQar !== undefined) {
      return `${formatMoney(bucket.minQar, currency, rateState.rates, lang)} – ${formatMoney(
        bucket.maxQar,
        currency,
        rateState.rates,
        lang
      )}`;
    }
    return t.allPrices;
  };

  const handleResetFilters = () => {
    setActiveFilter('all');
    setPriceRange('all');
    setDistrictFilter('all');
    setSortBy('recommended');
    setSearch((prev) => ({
      ...prev,
      destination: '',
    }));
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const handleSubmitSearch = () => {
    setActiveTab('explore');
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleChangeTab = (tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const hasMore = visibleCount < filteredHotels.length;

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink pb-20 md:pb-0">
      <Header
        lang={lang}
        onToggleLang={handleToggleLang}
        currency={currency}
        onChangeCurrency={setCurrency}
        rateState={rateState}
        onRefreshRates={() => void loadExchangeRates()}
        activeTab={activeTab}
        onChangeTab={handleChangeTab}
        favoritesCount={favorites.length}
        bookingsCount={bookingHistory.length}
      />

      <main className="flex-1">
        {activeTab === 'explore' && (
          <>
            {/* Hero & Main Search Section */}
            <section className="relative bg-neutral-950">
              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-9 pb-8 sm:pt-14 sm:pb-12">
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    src={activeHeroImage}
                    alt={lang === 'ar' ? 'منتجعات فاخرة ليلية مطلة على البحر' : 'Luxury coastal resorts at night'}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center opacity-90"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65"
                  />
                </div>

                <div className="relative z-10 max-w-4xl mx-auto">
                  <div className="max-w-lg mx-auto text-center mb-5 sm:mb-7">
                    <h1
                      className="text-2xl sm:text-4xl font-extrabold text-white leading-snug drop-shadow-sm"
                      style={{ textWrap: 'balance' }}
                    >
                      {t.heroTitle}
                    </h1>
                    <p className="mt-2 text-sm sm:text-[15px] font-medium text-neutral-100/95 leading-relaxed drop-shadow-sm">
                      {t.heroSubtitle}
                    </p>
                  </div>

                  <SearchBar
                    lang={lang}
                    search={search}
                    onChangeSearch={setSearch}
                    onSubmitSearch={handleSubmitSearch}
                  />
                </div>
              </div>
            </section>

            {/* Partner Widget Area + Horizontal Filter Strip */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-5">
              <WidgetSlot
                slot="searchWidget"
                lang={lang}
                visible={affiliateConfig.showWidgetSlots}
              />

              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
                {QUICK_FILTERS.map((key) => {
                  const isActive = activeFilter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setActiveFilter(key);
                        setVisibleCount(INITIAL_VISIBLE_COUNT);
                      }}
                      className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
                        isActive
                          ? 'bg-brand text-white shadow-sm'
                          : 'bg-white border border-line text-neutral-800 hover:border-brand/50 hover:text-brand'
                      }`}
                    >
                      <QuickFilterIcon filterKey={key} active={isActive} />
                      <span>{QUICK_FILTER_LABELS[key][lang]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Price-Range Quick Bar (dynamically formatted in active currency) */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-neutral-600 whitespace-nowrap shrink-0 pe-1">
                  <Wallet className="w-3.5 h-3.5 text-brand shrink-0" />
                  <span>{t.priceRangeLabel}:</span>
                </span>
                {PRICE_RANGES.map((bucket) => {
                  const active = priceRange === bucket.key;
                  return (
                    <button
                      key={bucket.key}
                      type="button"
                      onClick={() => {
                        setPriceRange(bucket.key);
                        setVisibleCount(INITIAL_VISIBLE_COUNT);
                      }}
                      className={`px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap shrink-0 tabular-nums transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
                        active
                          ? 'bg-brand text-white shadow-sm'
                          : 'bg-brand-soft/65 border border-brand-border/80 text-brand hover:bg-brand-soft hover:border-brand/50'
                      }`}
                    >
                      {getPriceRangeLabel(bucket)}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Main Results Area */}
            <section
              ref={resultsRef}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-5 scroll-mt-20"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-sm text-neutral-600 tabular-nums">
                  <Building2 className="w-4 h-4 text-brand shrink-0" />
                  <span>
                    <strong className="font-extrabold text-neutral-900">
                      {filteredHotels.length}
                    </strong>{' '}
                    {t.hotelsUnit} · {t.pricesShownIn}{' '}
                    <strong className="font-bold text-brand">{currency}</strong>
                    {search.destination.trim() ? ` · ${search.destination.trim()}` : ''}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      rateState.source === 'fallback'
                        ? 'bg-brand-soft text-brand border border-brand-border'
                        : 'bg-wa-soft text-[#0E6E33] border border-wa/55'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        rateState.source === 'fallback' ? 'bg-brand' : 'bg-wa'
                      }`}
                    />
                    {rateState.source === 'fallback' ? t.approxRates : t.ratesSourceLive}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <MapPin
                      className={`w-4 h-4 text-brand absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                        lang === 'ar' ? 'right-3.5' : 'left-3.5'
                      }`}
                    />
                    <select
                      aria-label={t.districtLabel}
                      value={districtFilter}
                      onChange={(e) => {
                        setDistrictFilter(e.target.value);
                        setVisibleCount(INITIAL_VISIBLE_COUNT);
                      }}
                      className={`h-10 appearance-none rounded-full border border-line bg-white text-xs sm:text-sm font-bold text-neutral-800 cursor-pointer focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 ${
                        lang === 'ar' ? 'pr-9 pl-9' : 'pl-9 pr-9'
                      }`}
                    >
                      {DISTRICT_FILTERS.map((d) => (
                        <option key={d.key} value={d.key}>
                          {d.label[lang]}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className={`w-4 h-4 text-neutral-500 absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                        lang === 'ar' ? 'left-3' : 'right-3'
                      }`}
                    />
                  </div>

                  <div className="relative">
                    <SlidersHorizontal
                      className={`w-4 h-4 text-brand absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                        lang === 'ar' ? 'right-3.5' : 'left-3.5'
                      }`}
                    />
                    <select
                      aria-label={t.sortBy}
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      className={`h-10 appearance-none rounded-full border border-line bg-white text-xs sm:text-sm font-bold text-neutral-800 cursor-pointer focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 ${
                        lang === 'ar' ? 'pr-9 pl-9' : 'pl-9 pr-9'
                      }`}
                    >
                      <option value="recommended">{t.sortRecommended}</option>
                      <option value="price_asc">{t.sortPriceAsc}</option>
                      <option value="price_desc">{t.sortPriceDesc}</option>
                      <option value="rating_desc">{t.sortRatingDesc}</option>
                    </select>
                    <ChevronDown
                      className={`w-4 h-4 text-neutral-500 absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                        lang === 'ar' ? 'left-3' : 'right-3'
                      }`}
                    />
                  </div>
                </div>
              </div>

              {visibleHotels.length === 0 ? (
                <div className="rounded-3xl border border-line bg-white p-10 text-center">
                  <Info className="w-8 h-8 text-neutral-300 mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-neutral-900">
                    {t.noHotelsTitle}
                  </h3>
                  <p className="text-sm text-neutral-500 mt-1">{t.noHotelsDesc}</p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand hover:bg-brand-hover text-white text-sm font-bold transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{t.resetFilters}</span>
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 sm:gap-4 items-stretch">
                    {visibleHotels.map((hotel, idx) => (
                      <HotelCard
                        key={hotel.id}
                        hotel={hotel}
                        lang={lang}
                        currency={currency}
                        rateState={rateState}
                        nights={nights}
                        search={search}
                        affiliateConfig={affiliateConfig}
                        isFavorite={favorites.includes(hotel.id)}
                        defaultExpanded={idx === 0}
                        onToggleFavorite={handleToggleFavorite}
                        onBookPartner={handleOpenBookingModal}
                      />
                    ))}
                  </div>

                  <WidgetSlot
                    slot="resultsWidget"
                    lang={lang}
                    visible={affiliateConfig.showWidgetSlots}
                  />

                  <div className="pt-2 flex flex-col items-center gap-2">
                    {hasMore ? (
                      <button
                        type="button"
                        onClick={() =>
                          setVisibleCount((prev) => prev + LOAD_MORE_STEP)
                        }
                        className="min-h-[46px] px-8 py-2.5 rounded-full border-2 border-brand bg-white hover:bg-brand hover:text-white text-brand text-sm font-bold transition-colors cursor-pointer"
                      >
                        {t.loadMore}
                      </button>
                    ) : (
                      <p className="text-xs font-medium text-neutral-500">{t.allLoaded}</p>
                    )}
                    <p className="text-xs text-neutral-400 tabular-nums">
                      {t.showingPrefix} {visibleHotels.length} {t.showingOf}{' '}
                      {filteredHotels.length} {t.hotelsUnit}
                    </p>
                  </div>
                </>
              )}
            </section>
          </>
        )}

        {activeTab === 'bookings' && (
          <BookingsView
            lang={lang}
            records={bookingHistory}
            onClearHistory={() => setBookingHistory([])}
            onExplore={() => handleChangeTab('explore')}
          />
        )}

        {activeTab === 'favorites' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
            <div className="pb-6 border-b border-line">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
                {t.favoritesTitle}
              </h1>
              <p className="text-sm text-neutral-600 mt-1">{t.favoritesSubtitle}</p>
            </div>

            {favoriteHotels.length === 0 ? (
              <div className="mt-10 rounded-3xl border border-line bg-white p-10 text-center">
                <Heart className="w-10 h-10 text-neutral-300 mx-auto mb-3" />
                <h2 className="text-lg font-bold text-neutral-900">
                  {t.favoritesEmptyTitle}
                </h2>
                <p className="text-sm text-neutral-500 mt-1.5 max-w-md mx-auto">
                  {t.favoritesEmptyDesc}
                </p>
                <button
                  type="button"
                  onClick={() => handleChangeTab('explore')}
                  className="mt-6 px-6 py-2.5 rounded-full bg-brand hover:bg-brand-hover text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  {t.exploreHotelsCta}
                </button>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-3.5 sm:gap-4 items-stretch">
                {favoriteHotels.map((hotel) => (
                  <HotelCard
                    key={hotel.id}
                    hotel={hotel}
                    lang={lang}
                    currency={currency}
                    rateState={rateState}
                    nights={nights}
                    search={search}
                    affiliateConfig={affiliateConfig}
                    isFavorite={true}
                    onToggleFavorite={handleToggleFavorite}
                    onBookPartner={handleOpenBookingModal}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === 'account' && (
          <AccountView
            lang={lang}
            onToggleLang={handleToggleLang}
            currency={currency}
            onChangeCurrency={setCurrency}
            rateState={rateState}
            onRefreshRates={() => void loadExchangeRates()}
            affiliateConfig={affiliateConfig}
            onUpdateAffiliateConfig={setAffiliateConfig}
            onResetAffiliateConfig={() =>
              setAffiliateConfig(DEFAULT_AFFILIATE_CONFIG)
            }
            onOpenLegalDoc={setActiveLegalDoc}
          />
        )}
      </main>

      {/* Clean Footer with Affiliate Disclosure Notice */}
      <footer className="border-t border-line bg-white mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
          <div className="flex items-start justify-center sm:justify-start gap-2 rounded-2xl bg-brand-soft border border-brand-border px-4 py-3 text-xs text-neutral-700 leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-brand shrink-0 mt-0.5" />
            <p>{t.partnerNoticeBody}</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500 text-center sm:text-start">
            <p>{t.footerNote}</p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 font-semibold shrink-0">
              <button
                type="button"
                onClick={() => setActiveLegalDoc('privacy')}
                className="text-neutral-600 hover:text-brand underline underline-offset-4 cursor-pointer transition-colors"
              >
                {t.legalPrivacy}
              </button>
              <button
                type="button"
                onClick={() => setActiveLegalDoc('terms')}
                className="text-neutral-600 hover:text-brand underline underline-offset-4 cursor-pointer transition-colors"
              >
                {t.legalTerms}
              </button>
              <button
                type="button"
                onClick={() => setActiveLegalDoc('disclaimer')}
                className="text-neutral-600 hover:text-brand underline underline-offset-4 cursor-pointer transition-colors"
              >
                {t.legalDisclaimer}
              </button>
              <a
                href={`mailto:${t.contactEmail}`}
                className="inline-flex items-center gap-1 text-neutral-600 hover:text-brand transition-colors"
              >
                <span>{t.contactEmailLabel}</span>
                <span dir="ltr" className="font-bold text-brand underline underline-offset-4">
                  {t.contactEmail}
                </span>
              </a>
            </div>
            <p className="tabular-nums shrink-0 font-semibold text-neutral-600">
              <span className="text-brand font-bold">{currency}</span> ·{' '}
              {rateState.source === 'fallback'
                ? t.ratesSourceFallback
                : t.ratesSourceLive}
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <BottomNav
        lang={lang}
        activeTab={activeTab}
        onChangeTab={handleChangeTab}
        favoritesCount={favorites.length}
        bookingsCount={bookingHistory.length}
      />

      {/* Booking Date Confirmation Modal */}
      <BookingConfirmModal
        selection={pendingBooking}
        lang={lang}
        currency={currency}
        rateState={rateState}
        search={search}
        affiliateConfig={affiliateConfig}
        onClose={() => setPendingBooking(null)}
        onConfirmRedirect={handleConfirmBookingRedirect}
      />

      {/* Legal Policies & Disclaimer Modal */}
      <LegalModal
        activeDoc={activeLegalDoc}
        lang={lang}
        onSelectDoc={setActiveLegalDoc}
        onClose={() => setActiveLegalDoc(null)}
      />

      {/* Lightweight Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-lg whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
