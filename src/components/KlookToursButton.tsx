import { Compass, ExternalLink } from 'lucide-react';
import { UI_TEXT } from '../i18n/translations';
import type { Language } from '../types';

export const KLOOK_TOURS_URL = 'https://klook.tpm.lv/es49AeAQ';

interface KlookToursButtonProps {
  lang: Language;
  variant: 'explore' | 'detail';
}

export function KlookToursButton({ lang, variant }: KlookToursButtonProps) {
  const t = UI_TEXT[lang];

  if (variant === 'detail') {
    return (
      <div className="rounded-2xl border border-brand-border bg-brand-soft/60 p-3.5 space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-800">
          <Compass className="w-3.5 h-3.5 text-brand shrink-0" />
          <h3>{t.nearbyActivitiesTitle}</h3>
        </div>
        <a
          href={KLOOK_TOURS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-white hover:bg-brand hover:text-white border border-brand text-brand text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <span>{t.exploreKlookTours}</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
        </a>
        <p className="text-[11px] text-neutral-500 text-center leading-relaxed">
          {t.klookDisclosure}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-1.5">
      <a
        href={KLOOK_TOURS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full sm:w-auto min-h-[44px] px-7 py-2 rounded-full bg-white hover:bg-brand-soft active:scale-[0.99] border-2 border-brand text-brand text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
      >
        <Compass className="w-4 h-4 shrink-0" />
        <span>{t.exploreKlookTours}</span>
        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
      </a>
      <p className="text-[11px] sm:text-xs text-neutral-500 text-center leading-relaxed max-w-md">
        {t.klookDisclosure}
      </p>
    </div>
  );
}
