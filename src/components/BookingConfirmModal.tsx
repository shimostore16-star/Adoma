import { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  ExternalLink,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  Star,
  Users,
  X,
} from 'lucide-react';
import { buildAffiliateUrl } from '../config/affiliate';
import { formatMoney } from '../data/currencies';
import { UI_TEXT } from '../i18n/translations';
import type {
  AffiliateConfigState,
  AffiliatePartnerId,
  ExchangeRateState,
  Hotel,
  Language,
  SearchParams,
} from '../types';

const MONTHS_EN = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
const MONTHS_AR = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

function formatDateLabel(isoDate: string, lang: Language): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const year = Number(parts[0]);
  const monthIdx = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  if (Number.isNaN(year) || Number.isNaN(monthIdx) || Number.isNaN(day)) return isoDate;
  const monthName = (lang === 'ar' ? MONTHS_AR : MONTHS_EN)[monthIdx] ?? parts[1];
  return `${day} ${monthName} ${year}`;
}

function calcNightsCount(checkIn: string, checkOut: string): number {
  const a = new Date(checkIn).getTime();
  const b = new Date(checkOut).getTime();
  if (Number.isNaN(a) || Number.isNaN(b) || b <= a) return 1;
  return Math.max(1, Math.round((b - a) / (1000 * 60 * 60 * 24)));
}

export interface PendingBookingSelection {
  hotel: Hotel;
  partnerId: AffiliatePartnerId;
  nightlyPriceQar: number;
  isBestOffer: boolean;
}

interface BookingConfirmModalProps {
  selection: PendingBookingSelection | null;
  lang: Language;
  currency: string;
  rateState: ExchangeRateState;
  search: SearchParams;
  affiliateConfig: AffiliateConfigState;
  onClose: () => void;
  onConfirmRedirect: (
    hotel: Hotel,
    partnerId: AffiliatePartnerId,
    url: string,
    nightlyPriceQar: number,
    updatedSearch: SearchParams
  ) => void;
}

export function BookingConfirmModal({
  selection,
  lang,
  currency,
  rateState,
  search,
  affiliateConfig,
  onClose,
  onConfirmRedirect,
}: BookingConfirmModalProps) {
  const [checkIn, setCheckIn] = useState(search.checkIn);
  const [checkOut, setCheckOut] = useState(search.checkOut);
  const [adults, setAdults] = useState(search.adults);
  const [children, setChildren] = useState(search.children);
  const [rooms, setRooms] = useState(search.rooms);

  const t = UI_TEXT[lang];

  useEffect(() => {
    if (!selection) return;
    setCheckIn(search.checkIn);
    setCheckOut(search.checkOut);
    setAdults(search.adults);
    setChildren(search.children);
    setRooms(search.rooms);
  }, [selection, search]);

  useEffect(() => {
    if (!selection) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleEsc);
    };
  }, [selection, onClose]);

  const draftSearch: SearchParams = useMemo(
    () => ({
      destination: search.destination,
      checkIn,
      checkOut,
      adults,
      children,
      rooms,
    }),
    [search.destination, checkIn, checkOut, adults, children, rooms]
  );

  const nights = useMemo(() => calcNightsCount(checkIn, checkOut), [checkIn, checkOut]);

  if (!selection) return null;

  const { hotel, partnerId, nightlyPriceQar, isBestOffer } = selection;
  const partner = affiliateConfig.partners[partnerId];
  const affiliateUrl = buildAffiliateUrl(
    partnerId,
    affiliateConfig,
    hotel,
    draftSearch,
    currency,
    lang
  );

  const nightlyDisplay = formatMoney(nightlyPriceQar, currency, rateState.rates, lang);
  const totalDisplay = formatMoney(
    nightlyPriceQar * nights,
    currency,
    rateState.rates,
    lang
  );

  const hasDiscount =
    Boolean(hotel.originalPriceQar) && (hotel.originalPriceQar ?? 0) > nightlyPriceQar;
  const discountPct = hasDiscount
    ? Math.round(
        (((hotel.originalPriceQar as number) - nightlyPriceQar) /
          (hotel.originalPriceQar as number)) *
          100
      )
    : null;
  const originalTotalDisplay = hasDiscount
    ? formatMoney((hotel.originalPriceQar as number) * nights, currency, rateState.rates, lang)
    : null;

  const handleCheckInChange = (value: string) => {
    if (!value) return;
    setCheckIn(value);
    if (value >= checkOut) {
      const next = new Date(value);
      next.setDate(next.getDate() + 1);
      setCheckOut(next.toISOString().slice(0, 10));
    }
  };

  const handleCheckOutChange = (value: string) => {
    if (!value) return;
    if (value <= checkIn) {
      const next = new Date(checkIn);
      next.setDate(next.getDate() + 1);
      setCheckOut(next.toISOString().slice(0, 10));
      return;
    }
    setCheckOut(value);
  };

  const updateCount = (field: 'adults' | 'children' | 'rooms', delta: number) => {
    if (field === 'adults') {
      setAdults((prev) => Math.min(12, Math.max(1, prev + delta)));
    } else if (field === 'children') {
      setChildren((prev) => Math.min(12, Math.max(0, prev + delta)));
    } else {
      setRooms((prev) => Math.min(8, Math.max(1, prev + delta)));
    }
  };

  const shortHighlight = hotel.highlight[lang].split('·')[0].trim();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-confirm-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white border border-line shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-5 py-4 bg-white/95 backdrop-blur-sm border-b border-neutral-100">
          <div>
            <h2
              id="booking-confirm-title"
              className="text-base sm:text-lg font-extrabold text-neutral-900"
            >
              {lang === 'ar' ? 'مراجعة التواريخ قبل الانتقال' : 'Review Dates Before Redirect'}
            </h2>
            <p className="text-xs font-medium text-neutral-500 mt-0.5">
              {lang === 'ar'
                ? `ستنتقل إلى الموقع الخارجي لـ ${partner.name} لإتمام الحجز`
                : `You will be redirected externally to ${partner.name} to complete booking`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
            className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-5">
          {/* Hotel Summary Strip */}
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-canvas border border-line">
            <img
              src={hotel.image}
              alt={hotel.name[lang]}
              referrerPolicy="no-referrer"
              className="w-20 h-20 rounded-xl object-cover shrink-0 border border-gray-200"
            />
            <div className="flex-1 min-w-0 space-y-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm sm:text-[15px] font-bold text-neutral-900 leading-snug line-clamp-2">
                  {hotel.name[lang]}
                </h3>
                <span className="shrink-0 px-2 py-0.5 rounded-md bg-sky-brand text-white text-xs font-bold tabular-nums">
                  {hotel.rating.toFixed(1)}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-neutral-600">
                <span className="inline-flex items-center gap-0.5">
                  {Array.from({ length: hotel.stars }).map((_, idx) => (
                    <Star key={idx} className="w-3 h-3 fill-brand text-brand" />
                  ))}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-neutral-700">
                  <MapPin className="w-3 h-3 text-brand shrink-0" />
                  <span>{hotel.district[lang]}</span>
                </span>
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-wa-soft border border-wa/55 text-[#0E6E33] text-[10.5px] font-bold">
                <Check className="w-3 h-3 text-wa shrink-0 stroke-[3]" />
                <span>{shortHighlight}</span>
              </span>
            </div>
          </div>

          {/* Date Selection (Native full-area input overlay; zero showPicker calls) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-neutral-900 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-brand" />
                <span>{lang === 'ar' ? 'تواريخ الإقامة' : 'Stay Dates'}</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-brand-soft border border-brand-border text-brand text-xs font-bold tabular-nums">
                {nights} {nights === 1 ? t.nightLabel : t.nightsLabel}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {/* Check-in */}
              <div className="relative rounded-2xl border border-line bg-white hover:border-brand/60 px-3.5 py-3 transition-colors cursor-pointer">
                <label
                  htmlFor="modal-checkin"
                  className="block text-[11px] font-semibold text-neutral-500 cursor-pointer"
                >
                  {t.checkInLabel}
                </label>
                <div className="mt-1 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-brand shrink-0" />
                  <span className="text-sm font-bold text-neutral-900 tabular-nums whitespace-nowrap">
                    {formatDateLabel(checkIn, lang)}
                  </span>
                </div>
                <input
                  id="modal-checkin"
                  type="date"
                  value={checkIn}
                  onChange={(e) => handleCheckInChange(e.target.value)}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>

              {/* Check-out */}
              <div className="relative rounded-2xl border border-line bg-white hover:border-brand/60 px-3.5 py-3 transition-colors cursor-pointer">
                <label
                  htmlFor="modal-checkout"
                  className="block text-[11px] font-semibold text-neutral-500 cursor-pointer"
                >
                  {t.checkOutLabel}
                </label>
                <div className="mt-1 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-brand shrink-0" />
                  <span className="text-sm font-bold text-neutral-900 tabular-nums whitespace-nowrap">
                    {formatDateLabel(checkOut, lang)}
                  </span>
                </div>
                <input
                  id="modal-checkout"
                  type="date"
                  min={checkIn}
                  value={checkOut}
                  onChange={(e) => handleCheckOutChange(e.target.value)}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Guests & Rooms Quick Adjustment */}
          <div className="rounded-2xl border border-line bg-neutral-50/70 p-3.5 space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-700">
              <Users className="w-3.5 h-3.5 text-brand" />
              <span>{t.guestsLabel}</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {([
                { key: 'adults', val: adults, label: t.adults },
                { key: 'children', val: children, label: t.children },
                { key: 'rooms', val: rooms, label: t.rooms },
              ] as const).map((item) => (
                <div
                  key={item.key}
                  className="flex flex-col items-center gap-1.5 rounded-xl bg-white border border-line py-2 px-1.5"
                >
                  <span className="text-[11px] font-semibold text-neutral-500">
                    {item.label}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateCount(item.key, -1)}
                      aria-label={`Decrease ${item.key}`}
                      className="w-6 h-6 rounded-md border border-neutral-200 flex items-center justify-center text-neutral-700 hover:bg-brand-soft hover:border-brand/40 cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-4 text-center text-xs font-extrabold text-neutral-900 tabular-nums">
                      {item.val}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateCount(item.key, 1)}
                      aria-label={`Increase ${item.key}`}
                      className="w-6 h-6 rounded-md border border-neutral-200 flex items-center justify-center text-neutral-700 hover:bg-brand-soft hover:border-brand/40 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Price Summary Card */}
          <div
            className={`rounded-2xl p-4 border ${
              isBestOffer
                ? 'bg-bordeaux-soft border-bordeaux'
                : 'bg-brand-soft border-brand-border'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-sm font-bold text-neutral-900">
                {partner.name}
              </span>
              {discountPct && discountPct >= 5 && (
                <span
                  dir="ltr"
                  className="px-2 py-0.5 rounded bg-brand text-white text-[10.5px] font-extrabold tabular-nums"
                >
                  {discountPct}% OFF
                </span>
              )}
            </div>

            <div className="flex items-baseline justify-between gap-2 text-xs font-medium text-neutral-600 tabular-nums">
              <span>
                {nightlyDisplay} × {nights} {nights === 1 ? t.nightLabel : t.nightsLabel}
              </span>
              {originalTotalDisplay && (
                <span className="line-through text-neutral-400">
                  {originalTotalDisplay}
                </span>
              )}
            </div>

            <div className="mt-2 pt-2 border-t border-black/10 flex items-baseline justify-between gap-2">
              <span className="text-xs font-bold text-neutral-800">
                {lang === 'ar' ? 'الإجمالي التقريبي' : 'Estimated total'} ({currency})
              </span>
              <span
                className={`text-xl font-extrabold tabular-nums ${
                  isBestOffer ? 'text-bordeaux' : 'text-brand'
                }`}
              >
                {totalDisplay}
              </span>
            </div>
          </div>

          {/* Affiliate Disclosure */}
          <div className="flex items-start gap-2 text-[11px] text-neutral-500 leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-brand shrink-0 mt-0.5" />
            <p>{t.partnerNoticeBody}</p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-5 min-h-[48px] rounded-2xl border border-line bg-white hover:bg-neutral-50 text-neutral-700 text-sm font-bold transition-colors cursor-pointer"
            >
              {lang === 'ar' ? 'إلغاء' : 'Cancel'}
            </button>
            <a
              href={affiliateUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              onClick={() =>
                onConfirmRedirect(hotel, partnerId, affiliateUrl, nightlyPriceQar, draftSearch)
              }
              className="flex-1 min-h-[48px] px-5 rounded-2xl bg-brand hover:bg-brand-hover active:scale-[0.99] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-all"
            >
              <span>
                {lang === 'ar'
                  ? `انتقل إلى ${partner.name} لإتمام الحجز`
                  : `Go to ${partner.name} to complete`}
              </span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
