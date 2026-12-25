import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Sparkles } from 'lucide-react';
import { AFFILIATE_WIDGET_SNIPPETS } from '../config/affiliate';
import { UI_TEXT } from '../i18n/translations';
import type { Language } from '../types';

const TRAVELPAYOUTS_SEARCH_COMMENT =
  ' Travelpayouts Search Form Widget Placeholder (Adoma) ';
const TRAVELPAYOUTS_SEARCH_SRC =
  'https://tp.media/content?trs=DEMO_TRS_900&shmarker=DEMO_TP_MARKER_003&locale=ar&curr=USD&promo_id=4041&campaign_id=101';

interface WidgetSlotProps {
  slot: 'searchWidget' | 'resultsWidget';
  lang: Language;
  visible: boolean;
}

export function WidgetSlot({ slot, lang, visible }: WidgetSlotProps) {
  const [copied, setCopied] = useState(false);
  const widgetContainerRef = useRef<HTMLDivElement>(null);
  const t = UI_TEXT[lang];
  const isSearch = slot === 'searchWidget';

  useEffect(() => {
    if (!visible || !isSearch) return;
    const container = widgetContainerRef.current;
    if (!container) return;

    // Guard against duplicate script injection (e.g. React StrictMode)
    if (container.querySelector(`script[src="${TRAVELPAYOUTS_SEARCH_SRC}"]`)) {
      return;
    }

    const commentNode = document.createComment(TRAVELPAYOUTS_SEARCH_COMMENT);
    const scriptEl = document.createElement('script');
    scriptEl.async = true;
    scriptEl.src = TRAVELPAYOUTS_SEARCH_SRC;
    scriptEl.setAttribute('charset', 'utf-8');

    container.appendChild(commentNode);
    container.appendChild(scriptEl);

    return () => {
      container.innerHTML = '';
    };
  }, [visible, isSearch]);

  if (!visible) return null;

  const title = isSearch ? t.widgetSearchLabel : t.widgetResultsLabel;
  const hint = isSearch ? t.widgetSearchHint : t.widgetResultsHint;
  const snippet = AFFILIATE_WIDGET_SNIPPETS[slot];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      data-widget-slot={slot}
      dir={isSearch ? 'rtl' : undefined}
      className="w-full rounded-2xl border border-dashed border-[#FFD0B0] bg-brand-soft/60 px-4 sm:px-5 py-4 text-center flex flex-col items-center gap-1.5"
    >
      <div className="inline-flex items-center gap-1.5 text-sm font-bold text-neutral-800">
        <Sparkles className="w-4 h-4 text-brand shrink-0" />
        <span>{title}</span>
      </div>
      <p className="text-xs text-neutral-600 max-w-md leading-relaxed">
        {hint}
      </p>

      {isSearch && (
        <div
          id="travelpayouts-search-widget-container"
          ref={widgetContainerRef}
          dir="rtl"
          className="w-full overflow-x-auto empty:hidden"
        />
      )}

      <button
        type="button"
        onClick={handleCopy}
        className="mt-1 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#FFD0B0] bg-white text-xs font-bold text-brand hover:bg-brand hover:text-white transition-colors cursor-pointer whitespace-nowrap"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5" />
            <span>{t.copied}</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" />
            <span>{t.copyWidgetSnippet}</span>
          </>
        )}
      </button>
    </div>
  );
}
