import { useEffect, useRef } from 'react';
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

export function WidgetSlot({ slot, visible }: WidgetSlotProps) {
  const widgetContainerRef = useRef<HTMLDivElement>(null);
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

  if (!visible || !isSearch) return null;

  return (
    <div
      id="travelpayouts-search-widget-container"
      ref={widgetContainerRef}
      dir="rtl"
      className="w-full overflow-x-auto empty:hidden"
    />
  );
}
