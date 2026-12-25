import { useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, MapPin, Minus, Plus, Search, Users } from 'lucide-react';
import { POPULAR_DESTINATIONS } from '../data/hotels';
import { UI_TEXT } from '../i18n/translations';
import type { Language, SearchParams } from '../types';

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

function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getTodayIso(): string {
  return toIsoDate(new Date());
}

function addDaysIso(isoDate: string, days: number): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    const fallback = new Date();
    fallback.setDate(fallback.getDate() + days);
    return toIsoDate(fallback);
  }
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  date.setDate(date.getDate() + days);
  return toIsoDate(date);
}

function formatDateLabel(isoDate: string, lang: Language): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const year = Number(parts[0]);
  const monthIdx = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  if (Number.isNaN(year) || Number.isNaN(monthIdx) || Number.isNaN(day)) return isoDate;
  const monthName = (lang === 'ar' ? MONTHS_AR : MONTHS_EN)[monthIdx] ?? parts[1];
  return `${day} ${monthName}`;
}

interface SearchBarProps {
  lang: Language;
  search: SearchParams;
  onChangeSearch: (next: SearchParams) => void;
  onSubmitSearch: () => void;
}

export function SearchBar({
  lang,
  search,
  onChangeSearch,
  onSubmitSearch,
}: SearchBarProps) {
  const [showDestMenu, setShowDestMenu] = useState(false);
  const [showGuestsMenu, setShowGuestsMenu] = useState(false);
  const destRef = useRef<HTMLDivElement>(null);
  const guestsRef = useRef<HTMLDivElement>(null);
  const t = UI_TEXT[lang];

  const todayIso = useMemo(() => getTodayIso(), []);
  const safeCheckIn = search.checkIn && search.checkIn >= todayIso ? search.checkIn : todayIso;
  const minCheckOut = useMemo(() => addDaysIso(safeCheckIn, 1), [safeCheckIn]);
  const safeCheckOut =
    search.checkOut && search.checkOut >= minCheckOut ? search.checkOut : minCheckOut;

  useEffect(() => {
    const handleCloseAll = () => {
      setShowDestMenu(false);
      setShowGuestsMenu(false);
    };
    const handleOutside = (e: MouseEvent) => {
      if (destRef.current && !destRef.current.contains(e.target as Node)) {
        setShowDestMenu(false);
      }
      if (guestsRef.current && !guestsRef.current.contains(e.target as Node)) {
        setShowGuestsMenu(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('adooma:close-overlays', handleCloseAll);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('adooma:close-overlays', handleCloseAll);
    };
  }, []);

  const totalGuests = search.adults + search.children;
  const guestsSummary = `${totalGuests} ${
    totalGuests === 1 ? t.guestSingular : t.guestsPlural
  } · ${search.rooms} ${search.rooms === 1 ? t.roomSingular : t.roomsPlural}`;

  const updateCount = (field: 'adults' | 'children' | 'rooms', delta: number) => {
    const min = field === 'children' ? 0 : 1;
    const max = field === 'rooms' ? 8 : 12;
    const nextValue = Math.min(max, Math.max(min, search[field] + delta));
    onChangeSearch({ ...search, [field]: nextValue });
  };

  const handleCheckInChange = (value: string) => {
    if (!value) return;
    const nextCheckIn = value < todayIso ? todayIso : value;
    const nextMinCheckOut = addDaysIso(nextCheckIn, 1);
    const nextCheckOut =
      safeCheckOut < nextMinCheckOut ? nextMinCheckOut : safeCheckOut;
    onChangeSearch({
      ...search,
      checkIn: nextCheckIn,
      checkOut: nextCheckOut,
    });
  };

  const handleCheckOutChange = (value: string) => {
    if (!value) return;
    const nextCheckOut = value < minCheckOut ? minCheckOut : value;
    onChangeSearch({
      ...search,
      checkIn: safeCheckIn,
      checkOut: nextCheckOut,
    });
  };

  const handleFocusSearchField = () => {
    window.dispatchEvent(new CustomEvent('adooma:close-overlays'));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('adooma:close-overlays'));
    setShowDestMenu(false);
    setShowGuestsMenu(false);
    if (search.checkIn !== safeCheckIn || search.checkOut !== safeCheckOut) {
      onChangeSearch({
        ...search,
        checkIn: safeCheckIn,
        checkOut: safeCheckOut,
      });
    }
    onSubmitSearch();
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      className="bg-white rounded-3xl shadow-xl shadow-black/15 border border-line p-2.5 sm:p-3"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2">
        {/* Destination */}
        <div ref={destRef} className="relative md:col-span-6 lg:col-span-3">
          <label className="block px-3 pt-2 text-xs font-semibold text-neutral-500">
            {t.destinationLabel}
          </label>
          <div className="relative flex items-center px-3 pb-2">
            <MapPin className="w-4 h-4 text-brand shrink-0 me-2" />
            <input
              type="text"
              value={search.destination}
              onFocus={() => {
                handleFocusSearchField();
                setShowGuestsMenu(false);
                setShowDestMenu(true);
              }}
              onChange={(e) =>
                onChangeSearch({ ...search, destination: e.target.value })
              }
              placeholder={t.destinationPlaceholder}
              className="w-full bg-transparent text-sm sm:text-[15px] font-bold text-neutral-900 placeholder:text-neutral-400 placeholder:font-medium focus:outline-none truncate"
            />
          </div>

          {showDestMenu && (
            <div className="absolute inset-x-0 top-full mt-2 z-30 rounded-2xl border border-neutral-200 bg-white shadow-xl shadow-black/10 py-1.5 max-h-60 overflow-y-auto">
              {POPULAR_DESTINATIONS.map((dest) => (
                <button
                  key={dest.key}
                  type="button"
                  onClick={() => {
                    onChangeSearch({
                      ...search,
                      destination: dest.label[lang],
                    });
                    setShowDestMenu(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm text-start text-neutral-800 hover:bg-brand-soft hover:text-brand transition-colors cursor-pointer"
                >
                  <MapPin className="w-4 h-4 text-brand/70 shrink-0" />
                  <span className="font-semibold">{dest.label[lang]}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Check-in & Check-out Dates (No showPicker calls for iframe/mobile safety) */}
        <div className="grid grid-cols-2 md:col-span-6 lg:col-span-4 border-t md:border-t-0 md:border-s border-neutral-100">
          {/* Check-in */}
          <div className="relative hover:bg-neutral-50/70 rounded-xl transition-colors cursor-pointer">
            <label
              htmlFor="search-checkin"
              className="block px-3 pt-2 text-xs font-semibold text-neutral-500 cursor-pointer truncate"
            >
              {t.checkInLabel}
            </label>
            <div className="flex items-center px-3 pb-2 gap-1.5">
              <Calendar className="w-4 h-4 text-brand shrink-0" />
              <span className="text-sm font-bold text-neutral-900 tabular-nums whitespace-nowrap truncate">
                {formatDateLabel(safeCheckIn, lang)}
              </span>
            </div>
            <input
              id="search-checkin"
              type="date"
              min={todayIso}
              value={safeCheckIn}
              onFocus={() => {
                handleFocusSearchField();
                setShowDestMenu(false);
                setShowGuestsMenu(false);
              }}
              onChange={(e) => handleCheckInChange(e.target.value)}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>

          {/* Check-out */}
          <div className="relative border-s border-neutral-100 hover:bg-neutral-50/70 rounded-xl transition-colors cursor-pointer">
            <label
              htmlFor="search-checkout"
              className="block px-3 pt-2 text-xs font-semibold text-neutral-500 cursor-pointer truncate"
            >
              {t.checkOutLabel}
            </label>
            <div className="flex items-center px-3 pb-2 gap-1.5">
              <Calendar className="w-4 h-4 text-brand shrink-0" />
              <span className="text-sm font-bold text-neutral-900 tabular-nums whitespace-nowrap truncate">
                {formatDateLabel(safeCheckOut, lang)}
              </span>
            </div>
            <input
              id="search-checkout"
              type="date"
              min={minCheckOut}
              value={safeCheckOut}
              onFocus={() => {
                handleFocusSearchField();
                setShowDestMenu(false);
                setShowGuestsMenu(false);
              }}
              onChange={(e) => handleCheckOutChange(e.target.value)}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
        </div>

        {/* Guests & Rooms */}
        <div
          ref={guestsRef}
          className="relative md:col-span-6 lg:col-span-3 lg:border-s border-t lg:border-t-0 border-neutral-100"
        >
          <span className="block px-3 pt-2 text-xs font-semibold text-neutral-500">
            {t.guestsLabel}
          </span>
          <button
            type="button"
            onClick={() => {
              const next = !showGuestsMenu;
              window.dispatchEvent(new CustomEvent('adooma:close-overlays'));
              setShowDestMenu(false);
              setShowGuestsMenu(next);
            }}
            className="w-full flex items-center px-3 pb-2 text-start cursor-pointer focus-visible:outline-none"
          >
            <Users className="w-4 h-4 text-brand shrink-0 me-2" />
            <span className="text-sm font-bold text-neutral-900 truncate tabular-nums">
              {guestsSummary}
            </span>
          </button>

          {showGuestsMenu && (
            <div
              className={`absolute top-full mt-2 z-30 w-64 rounded-2xl border border-neutral-200 bg-white shadow-xl shadow-black/10 p-4 space-y-3 ${
                lang === 'ar' ? 'left-0' : 'right-0'
              }`}
            >
              {(['adults', 'children', 'rooms'] as const).map((field) => (
                <div key={field} className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-neutral-800">
                    {t[field]}
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => updateCount(field, -1)}
                      aria-label={`Decrease ${field}`}
                      className="w-8 h-8 rounded-lg border border-neutral-200 flex items-center justify-center text-neutral-700 hover:bg-brand-soft hover:border-brand/40 cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-5 text-center text-sm font-bold text-neutral-900 tabular-nums">
                      {search[field]}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateCount(field, 1)}
                      aria-label={`Increase ${field}`}
                      className="w-8 h-8 rounded-lg border border-neutral-200 flex items-center justify-center text-neutral-700 hover:bg-brand-soft hover:border-brand/40 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() => setShowGuestsMenu(false)}
                className="w-full mt-1 py-2 rounded-xl bg-brand text-white text-xs font-bold hover:bg-brand-hover transition-colors cursor-pointer"
              >
                {t.done}
              </button>
            </div>
          )}
        </div>

        {/* Search Submit */}
        <div className="md:col-span-6 lg:col-span-2 flex items-stretch">
          <button
            type="submit"
            className="w-full min-h-[50px] px-4 py-2.5 rounded-2xl bg-brand hover:bg-brand-hover active:scale-[0.99] text-white text-sm sm:text-[15px] font-bold flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
          >
            <Search className="w-4 h-4 shrink-0" />
            <span>{t.searchButton}</span>
          </button>
        </div>
      </div>
    </form>
  );
}
