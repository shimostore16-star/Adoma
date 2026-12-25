import { useMemo, useState } from 'react';
import {
  Building2,
  Check,
  ExternalLink,
  Heart,
  MapPin,
  Star,
  TrainFront,
} from 'lucide-react';
import { PARTNER_ORDER } from '../config/affiliate';
import { formatMoney } from '../data/currencies';
import { getRatingWord, UI_TEXT } from '../i18n/translations';
import type {
  AffiliateConfigState,
  AffiliatePartnerId,
  ExchangeRateState,
  Hotel,
  Language,
  SearchParams,
} from '../types';

interface HotelCardProps {
  hotel: Hotel;
  lang: Language;
  currency: string;
  rateState: ExchangeRateState;
  nights: number;
  search: SearchParams;
  affiliateConfig: AffiliateConfigState;
  isFavorite: boolean;
  defaultExpanded?: boolean;
  onToggleFavorite: (hotelId: string) => void;
  onBookPartner: (
    hotel: Hotel,
    partnerId: AffiliatePartnerId,
    nightlyPriceQar: number,
    isBestOffer: boolean
  ) => void;
}

export function HotelCard({
  hotel,
  lang,
  currency,
  rateState,
  nights,
  search,
  affiliateConfig,
  isFavorite,
  onToggleFavorite,
  onBookPartner,
}: HotelCardProps) {
  void search;
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const t = UI_TEXT[lang];

  // Build 3-photo gallery (1 large top + 2 flush thumbnails below)
  const gallery = useMemo(() => {
    return hotel.gallery && hotel.gallery.length >= 3
      ? hotel.gallery.slice(0, 3)
      : [hotel.image, hotel.image, hotel.image];
  }, [hotel.gallery, hotel.image]);

  const sideIndices = useMemo(
    () => [0, 1, 2].filter((idx) => idx !== activePhotoIdx),
    [activePhotoIdx]
  );

  // Show only real consumer-facing booking sites (hide Travelpayouts network from cards)
  const sortedOffers = useMemo(() => {
    return PARTNER_ORDER.filter(
      (id) => id !== 'travelpayouts' && affiliateConfig.partners[id]?.enabled
    )
      .map((id) => hotel.offers.find((o) => o.partnerId === id))
      .filter((offer): offer is NonNullable<typeof offer> => Boolean(offer))
      .sort((a, b) => a.nightlyRateQar - b.nightlyRateQar);
  }, [affiliateConfig.partners, hotel.offers]);

  const primaryOffer = sortedOffers[0] ?? null;
  const secondaryOffers = sortedOffers.slice(1);
  const lowestRateQar = primaryOffer ? primaryOffer.nightlyRateQar : hotel.basePriceQar;

  const hasDiscount =
    Boolean(hotel.originalPriceQar) && (hotel.originalPriceQar ?? 0) > lowestRateQar;

  const discountPct = hasDiscount
    ? Math.round(
        (((hotel.originalPriceQar as number) - lowestRateQar) /
          (hotel.originalPriceQar as number)) *
          100
      )
    : null;

  const originalNightlyDisplay = hasDiscount
    ? formatMoney(hotel.originalPriceQar as number, currency, rateState.rates, lang)
    : null;

  const lowestTotalDisplay = formatMoney(
    lowestRateQar * nights,
    currency,
    rateState.rates,
    lang
  );

  // Concise availability / perk label
  const shortHighlight = hotel.highlight[lang].split('·')[0].trim();

  // Approximate km distance from metro minutes
  const metroKm = hotel.metroDistanceMin
    ? Math.max(0.2, hotel.metroDistanceMin * 0.18).toFixed(1)
    : null;

  const markFailed = (idx: number) => {
    setFailedImages((prev) => ({ ...prev, [idx]: true }));
  };

  return (
    <article className="group flex flex-row items-stretch bg-white rounded-2xl border border-line overflow-hidden shadow-sm shadow-black/[0.03] hover:shadow-md hover:shadow-black/[0.06] transition-shadow">
      {/* Image Column (~40% width, crisp 1px border around EACH of the 3 photos) */}
      <div className="w-[40%] shrink-0 flex flex-col gap-[2px] p-[1px] bg-white overflow-hidden">
        {/* Large Top Main Photo */}
        <div className="relative flex-1 min-h-[124px] sm:min-h-[146px] w-full border border-gray-200 overflow-hidden bg-neutral-100">
          {!failedImages[activePhotoIdx] ? (
            <img
              src={gallery[activePhotoIdx]}
              alt={hotel.name[lang]}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => markFailed(activePhotoIdx)}
              style={{
                objectPosition:
                  activePhotoIdx === 0
                    ? hotel.imagePosition ?? 'center center'
                    : 'center center',
              }}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-brand-soft text-brand">
              <Building2 className="w-7 h-7" />
            </div>
          )}

          {/* Compact Favorite Heart Button */}
          <button
            type="button"
            onClick={() => onToggleFavorite(hotel.id)}
            aria-label={isFavorite ? t.removedFromFavorites : t.savedToFavorites}
            aria-pressed={isFavorite}
            className={`absolute top-1.5 ${
              lang === 'ar' ? 'right-1.5' : 'left-1.5'
            } z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center bg-white/95 backdrop-blur-sm text-neutral-800 hover:bg-white shadow-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60`}
          >
            <Heart
              className={`w-3.5 h-3.5 transition-colors ${
                isFavorite ? 'fill-brand text-brand' : 'text-neutral-800'
              }`}
            />
          </button>
        </div>

        {/* Two Side-by-Side Thumbnails Directly Below (each with crisp 1px border) */}
        <div className="grid grid-cols-2 gap-[2px] w-full shrink-0">
          {sideIndices.map((photoIdx) => (
            <button
              key={photoIdx}
              type="button"
              onClick={() => setActivePhotoIdx(photoIdx)}
              aria-label={`${hotel.name[lang]} — ${photoIdx + 1}`}
              className="relative aspect-[4/3] w-full border border-gray-200 overflow-hidden bg-neutral-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand"
            >
              {!failedImages[photoIdx] ? (
                <img
                  src={gallery[photoIdx]}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => markFailed(photoIdx)}
                  className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-neutral-100 text-neutral-400">
                  <Building2 className="w-4 h-4" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Compact Info Column */}
      <div className="flex-1 min-w-0 flex flex-col justify-between p-2.5 sm:p-3.5 gap-2">
        {/* Top Metadata */}
        <div className="min-w-0 space-y-1">
          <h3 className="text-[14px] sm:text-[16px] font-bold text-neutral-900 leading-snug line-clamp-2">
            {hotel.name[lang]}
          </h3>

          {/* Stars + Rating (#0EA5E9) + Review Count */}
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px]">
            <span
              className="inline-flex items-center gap-0.5 shrink-0"
              aria-label={`${hotel.stars} ${t.stars}`}
            >
              {Array.from({ length: hotel.stars }).map((_, idx) => (
                <Star key={idx} className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-brand text-brand" />
              ))}
            </span>

            <span className="inline-flex items-center gap-1 font-semibold text-sky-dark tabular-nums">
              <span className="px-1.5 py-[1px] rounded-md bg-sky-brand text-white text-[10.5px] sm:text-[11px] font-bold leading-tight">
                {hotel.rating.toFixed(1)}
              </span>
              <span className="text-[11px] font-semibold">
                {getRatingWord(hotel.rating, lang)}
              </span>
            </span>

            <span className="text-[10.5px] sm:text-[11px] font-medium text-neutral-600 tabular-nums">
              (
              {hotel.reviewCount.toLocaleString(
                lang === 'ar' ? 'ar-u-nu-latn' : 'en-US'
              )}
              )
            </span>
          </div>

          {/* Location & Metro */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-[11.5px] text-neutral-700">
            <span className="inline-flex items-center gap-0.5 font-semibold text-neutral-800 truncate">
              <MapPin className="w-3 h-3 text-brand shrink-0" />
              <span className="truncate">{hotel.district[lang]}</span>
            </span>
            {metroKm && (
              <span className="inline-flex items-center gap-0.5 text-sky-dark font-semibold tabular-nums shrink-0">
                <TrainFront className="w-3 h-3 text-sky-brand shrink-0" />
                <span>{metroKm} km</span>
              </span>
            )}
          </div>

          {/* Subtle Availability / Perk Badge (WhatsApp Green #25D366) */}
          <div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-wa-soft border border-wa/55 text-[#0E6E33] text-[10px] sm:text-[10.5px] font-bold max-w-full">
              <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-wa shrink-0 stroke-[3]" />
              <span className="truncate">{shortHighlight}</span>
            </span>
          </div>
        </div>

        {/* Inline Direct-Click Partner Price Strip (No Expansion) */}
        <div className="pt-1.5 border-t border-neutral-100 space-y-1.5">
          {sortedOffers.length === 0 ? (
            <p className="text-[10.5px] text-neutral-500 font-medium">
              {t.allPartnersDisabled}
            </p>
          ) : (
            <>
              {/* Discount Chip + Prominent First Partner Offer (Bordeaux #800020) */}
              {primaryOffer && (() => {
                const partner = affiliateConfig.partners[primaryOffer.partnerId];
                const priceText = formatMoney(
                  primaryOffer.nightlyRateQar,
                  currency,
                  rateState.rates,
                  lang
                );

                return (
                  <div className="flex flex-col items-end gap-0.5">
                    {discountPct && discountPct >= 5 && (
                      <span
                        dir="ltr"
                        className="inline-flex items-center px-1.5 py-[2px] rounded bg-brand text-white text-[9.5px] sm:text-[10px] font-extrabold tabular-nums tracking-tight"
                      >
                        {discountPct}% OFF
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        onBookPartner(
                          hotel,
                          primaryOffer.partnerId,
                          primaryOffer.nightlyRateQar,
                          true
                        )
                      }
                      className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-bordeaux-soft border border-bordeaux hover:bg-bordeaux-hover transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bordeaux/40"
                    >
                      <span className="inline-flex items-center gap-1 min-w-0 text-[10.5px] sm:text-[11.5px] font-bold text-neutral-900 whitespace-nowrap">
                        <span>{t.compareOnPartner} {partner.name}</span>
                        <ExternalLink className="w-3 h-3 text-bordeaux shrink-0" />
                      </span>
                      <span className="text-[16px] sm:text-[18.5px] font-extrabold text-bordeaux tabular-nums leading-none whitespace-nowrap shrink-0">
                        {priceText}
                      </span>
                    </button>

                    {/* Strikethrough price & total stay line stacked cleanly for mobile */}
                    <div className="flex flex-col items-end gap-0.5 text-[10.5px] sm:text-[11px] font-medium text-neutral-600 tabular-nums">
                      {originalNightlyDisplay && (
                        <span className="line-through font-medium text-neutral-400">
                          {originalNightlyDisplay}
                        </span>
                      )}
                      <span>
                        {lang === 'ar' ? 'الإجمالي' : 'Total'} {nights}{' '}
                        {nights === 1 ? t.nightLabel : t.nightsLabel}:{' '}
                        <strong className="font-bold text-bordeaux">
                          {lowestTotalDisplay}
                        </strong>
                      </span>
                    </div>
                  </div>
                );
              })()}

              {/* Remaining Providers Full-Width Stacked Buttons (zero truncation) */}
              {secondaryOffers.length > 0 && (
                <div className="flex flex-col gap-1 w-full">
                  {secondaryOffers.map((offer) => {
                    const partner = affiliateConfig.partners[offer.partnerId];
                    const priceText = formatMoney(
                      offer.nightlyRateQar,
                      currency,
                      rateState.rates,
                      lang
                    );

                    return (
                      <button
                        key={offer.partnerId}
                        type="button"
                        onClick={() =>
                          onBookPartner(
                            hotel,
                            offer.partnerId,
                            offer.nightlyRateQar,
                            false
                          )
                        }
                        className="w-full inline-flex items-center justify-between gap-2 px-2.5 py-1 rounded-lg border border-line bg-neutral-50 hover:border-brand/60 hover:bg-brand-soft/50 text-[11px] sm:text-[11.5px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                      >
                        <span className="inline-flex items-center gap-1 text-[10.5px] sm:text-[11px] font-semibold text-neutral-800 whitespace-nowrap">
                          <span>{t.goToPartner} {partner.name}</span>
                          <ExternalLink className="w-2.5 h-2.5 text-neutral-400 shrink-0" />
                        </span>
                        <span className="font-extrabold text-brand tabular-nums whitespace-nowrap shrink-0">
                          {priceText}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </article>
  );
}
