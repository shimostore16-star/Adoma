import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, RefreshCw, Search, X } from 'lucide-react';
import {
  getCurrencyInfo,
  ISO_CURRENCIES,
  POPULAR_CURRENCY_CODES,
} from '../data/currencies';
import { UI_TEXT } from '../i18n/translations';
import type { ExchangeRateState, Language } from '../types';

interface CurrencySwitcherProps {
  lang: Language;
  currency: string;
  onChangeCurrency: (code: string) => void;
  rateState: ExchangeRateState;
  onRefreshRates: () => void;
  compact?: boolean;
}

export function CurrencySwitcher({
  lang,
  currency,
  onChangeCurrency,
  rateState,
  onRefreshRates,
  compact = false,
}: CurrencySwitcherProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const t = UI_TEXT[lang];

  const activeCurrency = useMemo(() => getCurrencyInfo(currency), [currency]);

  // Always close dropdown when global search starts or another overlay opens
  useEffect(() => {
    const closeAll = () => {
      setOpen(false);
      setQuery('');
    };
    window.addEventListener('adooma:close-overlays', closeAll);
    return () => window.removeEventListener('adooma:close-overlays', closeAll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const handleFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        containerRef.current &&
        !containerRef.current.contains(target) &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        setOpen(false);
      }
    };
    // Close dropdown if mobile keyboard opens for a field outside this switcher
    const vv = window.visualViewport;
    const initialHeight = vv?.height ?? window.innerHeight;
    const handleViewportResize = () => {
      const currentHeight = vv?.height ?? window.innerHeight;
      const focusedInside =
        document.activeElement &&
        containerRef.current?.contains(document.activeElement);
      if (!focusedInside && initialHeight - currentHeight > 120) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    document.addEventListener('focusin', handleFocusIn);
    vv?.addEventListener('resize', handleViewportResize);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
      document.removeEventListener('focusin', handleFocusIn);
      vv?.removeEventListener('resize', handleViewportResize);
    };
  }, [open]);

  const normalizedQuery = query.trim().toLowerCase();

  const popularCurrencies = useMemo(
    () =>
      POPULAR_CURRENCY_CODES.map((code) => ISO_CURRENCIES.find((c) => c.code === code)).filter(
        Boolean
      ) as typeof ISO_CURRENCIES,
    []
  );

  const filteredCurrencies = useMemo(() => {
    if (!normalizedQuery) return ISO_CURRENCIES;
    return ISO_CURRENCIES.filter(
      (c) =>
        c.code.toLowerCase().includes(normalizedQuery) ||
        c.nameAr.toLowerCase().includes(normalizedQuery) ||
        c.nameEn.toLowerCase().includes(normalizedQuery) ||
        c.symbol.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const handleSelect = (code: string) => {
    onChangeCurrency(code);
    setOpen(false);
    setQuery('');
  };

  // Display preview rate relative to 1 USD
  const formatSampleRateFromUsd = (code: string) => {
    if (code === 'USD') return '1.00';
    const usdPerQar = rateState.rates.USD || 0.2747;
    const targetPerQar = rateState.rates[code];
    if (!targetPerQar) return '—';
    const rate = targetPerQar / usdPerQar;
    return rate >= 100 ? rate.toFixed(0) : rate >= 1 ? rate.toFixed(2) : rate.toFixed(3);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className={`flex items-center gap-2 rounded-full border border-neutral-200 bg-white text-neutral-900 shadow-sm shadow-black/[0.03] hover:border-brand/60 hover:bg-brand-soft/40 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
          compact
            ? 'h-10 px-3.5 text-sm font-extrabold'
            : 'h-11 sm:h-12 px-3.5 sm:px-4 text-[13px] sm:text-[15px] font-extrabold'
        }`}
      >
        <Globe className="w-[18px] h-[18px] text-brand shrink-0" />
        <span className="tabular-nums tracking-tight">{activeCurrency.code}</span>
        <ChevronDown
          className={`w-4 h-4 text-neutral-500 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          className={`fixed inset-x-3 top-[72px] sm:inset-x-auto sm:top-full sm:mt-2 z-50 sm:w-[360px] rounded-2xl border border-neutral-200 bg-white shadow-xl shadow-black/10 overflow-hidden ${
            lang === 'ar' ? 'sm:left-0' : 'sm:right-0'
          }`}
        >
          {/* Header & Search */}
          <div className="p-3 border-b border-neutral-100 bg-brand-soft/50">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5 text-xs text-neutral-700">
                <Globe className="w-3.5 h-3.5 text-brand" />
                <span className="font-semibold">
                  {rateState.source === 'fallback' ? t.ratesSourceFallback : t.ratesSourceLive}
                </span>
              </div>
              <button
                type="button"
                onClick={onRefreshRates}
                disabled={rateState.loading}
                className="flex items-center gap-1 text-xs font-bold text-brand hover:text-brand-hover cursor-pointer disabled:opacity-50"
                title={t.refreshRates}
              >
                <RefreshCw className={`w-3 h-3 ${rateState.loading ? 'animate-spin' : ''}`} />
                <span>{t.refreshRates}</span>
              </button>
            </div>

            <div className="relative">
              <Search
                className={`w-4 h-4 text-neutral-400 absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                  lang === 'ar' ? 'right-3' : 'left-3'
                }`}
              />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchCurrencyPlaceholder}
                className={`w-full h-10 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 ${
                  lang === 'ar' ? 'pr-9 pl-8' : 'pl-9 pr-8'
                }`}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear"
                  className={`absolute top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-neutral-700 cursor-pointer ${
                    lang === 'ar' ? 'left-2' : 'right-2'
                  }`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="max-h-[320px] overflow-y-auto overscroll-contain p-2">
            {/* Popular quick grid when search is empty */}
            {!normalizedQuery && (
              <div className="mb-3 pb-2 border-b border-neutral-100">
                <p className="px-2 pb-1.5 text-xs font-semibold text-neutral-500">
                  {t.popularCurrencies}
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {popularCurrencies.map((item) => {
                    const isActive = item.code === currency;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => handleSelect(item.code)}
                        className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                          isActive
                            ? 'bg-brand text-white'
                            : 'bg-neutral-50 text-neutral-800 hover:bg-brand-soft hover:text-brand'
                        }`}
                      >
                        <span aria-hidden="true">{item.flag}</span>
                        <span className="tabular-nums">{item.code}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Active ISO 4217 list */}
            <p className="px-2 pb-1.5 text-xs font-semibold text-neutral-500">
              {t.allCurrencies} ({filteredCurrencies.length})
            </p>
            {filteredCurrencies.length === 0 ? (
              <div className="py-8 px-4 text-center text-sm text-neutral-500">
                {t.noCurrencyFound}
              </div>
            ) : (
              <ul role="listbox" className="space-y-0.5">
                {filteredCurrencies.map((item) => {
                  const isActive = item.code === currency;
                  return (
                    <li key={item.code}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onClick={() => handleSelect(item.code)}
                        className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-start transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-brand-soft text-brand'
                            : 'hover:bg-neutral-50 text-neutral-800'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span aria-hidden="true" className="text-base shrink-0">
                            {item.flag}
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-bold truncate">
                              {lang === 'ar' ? item.nameAr : item.nameEn}
                            </span>
                            <span className="block text-xs text-neutral-500 tabular-nums">
                              {item.code} · 1 USD ≈ {formatSampleRateFromUsd(item.code)}
                            </span>
                          </span>
                        </span>
                        <span className="shrink-0 flex items-center gap-1.5">
                          <span className="text-xs font-semibold text-neutral-500 tabular-nums">
                            {item.symbol}
                          </span>
                          {isActive && <Check className="w-4 h-4 text-brand" />}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
