import { useMemo, useState } from 'react';
import {
  Building2,
  Check,
  ExternalLink,
  Heart,
  MapPin,
  TrainFront,
} from 'lucide-react';
import { buildTripComHotelUrl, PARTNER_ORDER } from '../config/affiliate';
import { isIllustrativePhoto } from '../data/hotels';
import { UI_TEXT } from '../i18n/translations';
import type {
  AffiliateConfigState,
  AffiliatePartnerId,
  Hotel,
  Language,
  SearchParams,
} from '../types';

interface HotelCardProps {
  hotel: Hotel;
  lang: Language;
  search: SearchParams;
  affiliateConfig: AffiliateConfigState;
  isFavorite: boolean;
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
  search,
  affiliateConfig,
  isFavorite,
  onToggleFavorite,
  onBookPartner,
}: HotelCardProps) {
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

  // Show only consumer-facing booking providers (hide Travelpayouts network from cards)
  const providerOffers = useMemo(() => {
    return PARTNER_ORDER.filter(
      (id) => id !== 'travelpayouts' && affiliateConfig.partners[id]?.enabled
    )
      .map((id) => hotel.offers.find((o) => o.partnerId === id))
      .filter((offer): offer is NonNullable<typeof offer> => Boolean(offer));
  }, [affiliateConfig.partners, hotel.offers]);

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
            <>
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
              {isIllustrativePhoto(gallery[activePhotoIdx]) && (
                <span
                  className={`absolute bottom-1 ${
                    lang === 'ar' ? 'right-1' : 'left-1'
                  } z-10 px-1.5 py-[2px] rounded bg-black/60 backdrop-blur-[2px] text-white text-[9px] sm:text-[9.5px] font-semibold leading-none pointer-events-none`}
                >
                  {t.illustrativePhoto}
                </span>
              )}
            </>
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
                <>
                  <img
                    src={gallery[photoIdx]}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => markFailed(photoIdx)}
                    className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
                  />
                  {isIllustrativePhoto(gallery[photoIdx]) && (
                    <span
                      className={`absolute bottom-0.5 ${
                        lang === 'ar' ? 'right-0.5' : 'left-0.5'
                      } px-1 py-[1px] rounded bg-black/60 text-white text-[7.5px] sm:text-[8px] font-semibold leading-none pointer-events-none whitespace-nowrap`}
                    >
                      {t.illustrativePhoto}
                    </span>
                  )}
                </>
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
      <div className="flex-1 min-w-0 flex flex-col justify-between p-2.5 sm:p-3.5 gap-2.5">
        {/* Top Metadata (No prices, no discounts, no ratings) */}
        <div className="min-w-0 space-y-1.5">
          <h3 className="text-[14px] sm:text-[16px] font-bold text-neutral-900 leading-snug line-clamp-2">
            {hotel.name[lang]}
          </h3>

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

          {/* Availability / Perk Badge (WhatsApp Green #25D366) */}
          <div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-wa-soft border border-wa/55 text-[#0E6E33] text-[10px] sm:text-[10.5px] font-bold max-w-full">
              <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-wa shrink-0 stroke-[3]" />
              <span className="truncate">{shortHighlight}</span>
            </span>
          </div>
        </div>

        {/* Provider "Check price" Buttons */}
        <div className="pt-2 border-t border-neutral-100 space-y-1.5">
          {providerOffers.length === 0 ? (
            <p className="text-[10.5px] text-neutral-500 font-medium">
              {t.allPartnersDisabled}
            </p>
          ) : (
            providerOffers.map((offer, idx) => {
              const partner = affiliateConfig.partners[offer.partnerId];
              const isPrimary = idx === 0;
              const displayName =
                offer.partnerId === 'booking'
                  ? 'Hotels.com'
                  : offer.partnerId === 'agoda'
                  ? 'Expedia'
                  : partner.name;
              const targetUrl =
                offer.partnerId === 'booking'
                  ? 'https://www.hotels.com/affiliate/ZD3Fp1T'
                  : offer.partnerId === 'agoda'
                  ? 'https://expedia.com/affiliate/6ETUxXU'
                  : partner.baseUrl;

              return (
                <a
                  key={offer.partnerId}
                  href={targetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                    isPrimary
                      ? 'bg-bordeaux-soft border border-bordeaux hover:bg-bordeaux-hover focus-visible:ring-bordeaux/40'
                      : 'bg-neutral-50 border border-line hover:border-brand/60 hover:bg-brand-soft/50 focus-visible:ring-brand/40'
                  }`}
                >
                  <span className="text-[11px] sm:text-[12px] font-bold text-neutral-900 whitespace-nowrap truncate">
                    {displayName}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] sm:text-[12px] font-extrabold whitespace-nowrap shrink-0 ${
                      isPrimary ? 'text-bordeaux' : 'text-brand'
                    }`}
                  >
                    <span>{t.checkPrice}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </span>
                </a>
              );
            })
          )}
          <a
            href={buildTripComHotelUrl(hotel, search)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 bg-neutral-50 border border-line hover:border-brand/60 hover:bg-brand-soft/50 focus-visible:ring-brand/40"
          >
            <span className="text-[11px] sm:text-[12px] font-bold text-neutral-900 whitespace-nowrap truncate">
              Trip.com
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] sm:text-[12px] font-extrabold whitespace-nowrap shrink-0 text-brand">
              <span>{t.checkPrice}</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}
