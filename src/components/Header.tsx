import { UI_TEXT } from '../i18n/translations';
import type { ExchangeRateState, Language, NavTab } from '../types';
import { CurrencySwitcher } from './CurrencySwitcher';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  currency: string;
  onChangeCurrency: (code: string) => void;
  rateState: ExchangeRateState;
  onRefreshRates: () => void;
  activeTab: NavTab;
  onChangeTab: (tab: NavTab) => void;
  favoritesCount: number;
  bookingsCount: number;
}

export function Header({
  lang,
  onToggleLang,
  currency,
  onChangeCurrency,
  rateState,
  onRefreshRates,
  activeTab,
  onChangeTab,
  favoritesCount,
  bookingsCount,
}: HeaderProps) {
  const t = UI_TEXT[lang];

  const navItems: { id: NavTab; label: string; count?: number }[] = [
    { id: 'explore', label: t.navExplore },
    { id: 'bookings', label: t.navBookings, count: bookingsCount },
    { id: 'favorites', label: t.navFavorites, count: favoritesCount },
    { id: 'account', label: t.navAccount },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-[70px] sm:h-[74px] flex items-center justify-between gap-2.5 sm:gap-6">
        {/* Zone 1: Brand mark & wordmark */}
        <button
          type="button"
          onClick={() => onChangeTab('explore')}
          className="flex items-center gap-1.5 sm:gap-2.5 text-neutral-900 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 rounded-lg"
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0 w-7 h-7 sm:w-8 sm:h-8"
          >
            <rect width="32" height="32" rx="10" fill="#FF6A00" />
            <path
              d="M9 22.5L16 8.5L23 22.5"
              stroke="white"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12.3 18.2C12.3 16.1565 13.9565 14.5 16 14.5C18.0435 14.5 19.7 16.1565 19.7 18.2V22.5H12.3V18.2Z"
              fill="white"
              fillOpacity="0.24"
              stroke="white"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="24.2" cy="22.2" r="1.9" fill="#FFD0B0" />
          </svg>
          <span
            dir="ltr"
            className="text-[16px] sm:text-xl font-extrabold tracking-tight text-neutral-900"
            style={{ fontFamily: '"Plus Jakarta Sans", var(--font-sans)' }}
          >
            <span className="text-neutral-900">Adoma</span>
          </span>
        </button>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-neutral-600"
        >
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeTab(item.id)}
                className={`relative py-2 cursor-pointer whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 rounded-sm ${
                  active
                    ? 'text-brand font-bold'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                <span>{item.label}</span>
                {typeof item.count === 'number' && item.count > 0 && (
                  <span className="ms-1 text-xs text-neutral-400 tabular-nums">
                    ({item.count})
                  </span>
                )}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-0.5 bg-brand rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Enlarged Balanced Currency Switcher & EN/AR Language Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <CurrencySwitcher
            lang={lang}
            currency={currency}
            onChangeCurrency={onChangeCurrency}
            rateState={rateState}
            onRefreshRates={onRefreshRates}
          />

          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center p-1 rounded-full border border-neutral-200 bg-white shadow-sm shadow-black/[0.03] shrink-0"
          >
            <button
              type="button"
              onClick={() => lang !== 'ar' && onToggleLang()}
              className={`h-9 sm:h-10 min-w-[42px] sm:min-w-[48px] px-3 sm:px-3.5 rounded-full text-[13px] sm:text-sm font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                lang === 'ar'
                  ? 'bg-brand text-white hover:bg-brand-hover'
                  : 'text-neutral-700 hover:text-brand'
              }`}
            >
              AR
            </button>
            <button
              type="button"
              onClick={() => lang !== 'en' && onToggleLang()}
              className={`h-9 sm:h-10 min-w-[42px] sm:min-w-[48px] px-3 sm:px-3.5 rounded-full text-[13px] sm:text-sm font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-brand text-white hover:bg-brand-hover'
                  : 'text-neutral-700 hover:text-brand'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
