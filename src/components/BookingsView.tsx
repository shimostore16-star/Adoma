import { Briefcase, ExternalLink, ImageOff, Trash2 } from 'lucide-react';
import { isIllustrativePhoto } from '../data/hotels';
import { UI_TEXT } from '../i18n/translations';
import type { BookingClickRecord, Language } from '../types';

interface BookingsViewProps {
  lang: Language;
  records: BookingClickRecord[];
  onClearHistory: () => void;
  onExplore: () => void;
}

export function BookingsView({
  lang,
  records,
  onClearHistory,
  onExplore,
}: BookingsViewProps) {
  const t = UI_TEXT[lang];

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {t.bookingsTitle}
          </h1>
          <p className="text-sm text-slate-600 mt-1">{t.bookingsSubtitle}</p>
        </div>
        {records.length > 0 && (
          <button
            type="button"
            onClick={onClearHistory}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{t.clearHistory}</span>
          </button>
        )}
      </div>

      {records.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <Briefcase className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h2 className="text-lg font-semibold text-slate-900">
            {t.bookingsEmptyTitle}
          </h2>
          <p className="text-sm text-slate-500 mt-1.5 max-w-md mx-auto">
            {t.bookingsEmptyDesc}
          </p>
          <button
            type="button"
            onClick={onExplore}
            className="mt-6 px-5 py-2.5 rounded-xl bg-brand hover:bg-brand-hover text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            {t.exploreHotelsCta}
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {records.map((rec) => (
            <div
              key={rec.id}
              className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4"
            >
              {rec.image ? (
                <div className="relative w-full sm:w-28 h-32 sm:h-20 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                  <img
                    src={rec.image}
                    alt={rec.hotelName[lang]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  {isIllustrativePhoto(rec.image) && (
                    <span className="absolute inset-x-0 bottom-0 bg-black/65 text-white text-[8.5px] font-semibold text-center py-0.5 leading-none pointer-events-none">
                      {t.illustrativePhoto}
                    </span>
                  )}
                </div>
              ) : (
                <div className="w-full sm:w-28 h-32 sm:h-20 rounded-xl shrink-0 bg-neutral-100 border border-gray-200 flex flex-col items-center justify-center gap-1 text-neutral-500 px-2 text-center">
                  <ImageOff className="w-5 h-5 text-neutral-400 shrink-0" />
                  <span className="text-[10px] font-semibold leading-tight">
                    {t.imageUnavailable}
                  </span>
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                  <span className="font-semibold text-brand">{rec.partnerName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{rec.district[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {rec.checkIn} → {rec.checkOut}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-1 truncate">
                  {rec.hotelName[lang]}
                </h3>
                <p className="text-xs text-slate-600 mt-1 tabular-nums">
                  {rec.guestsLabel} · {rec.nights}{' '}
                  {rec.nights === 1 ? t.nightLabel : t.nightsLabel}
                </p>
              </div>
              <a
                href={
                  rec.partnerId === 'booking'
                    ? 'https://www.hotels.com/affiliate/ZD3Fp1T'
                    : rec.affiliateUrl
                }
                target="_blank"
                rel="noopener noreferrer"
                className="self-start sm:self-center shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <span>{t.reopenOffer}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
