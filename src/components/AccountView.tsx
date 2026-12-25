import { RotateCcw, ShieldCheck } from 'lucide-react';
import { AFFILIATE_IDS, PARTNER_ORDER } from '../config/affiliate';
import { UI_TEXT } from '../i18n/translations';
import type {
  AffiliateConfigState,
  AffiliatePartnerId,
  Language,
} from '../types';
import type { LegalDocKey } from './LegalModal';

interface AccountViewProps {
  lang: Language;
  onToggleLang: () => void;
  affiliateConfig: AffiliateConfigState;
  onUpdateAffiliateConfig: (next: AffiliateConfigState) => void;
  onResetAffiliateConfig: () => void;
  onOpenLegalDoc: (doc: LegalDocKey) => void;
}

export function AccountView({
  lang,
  onToggleLang,
  affiliateConfig,
  onUpdateAffiliateConfig,
  onResetAffiliateConfig,
  onOpenLegalDoc,
}: AccountViewProps) {
  const t = UI_TEXT[lang];

  const togglePartner = (id: AffiliatePartnerId) => {
    const partner = affiliateConfig.partners[id];
    onUpdateAffiliateConfig({
      ...affiliateConfig,
      partners: {
        ...affiliateConfig.partners,
        [id]: { ...partner, enabled: !partner.enabled },
      },
    });
  };

  const updatePartnerMarker = (
    id: AffiliatePartnerId,
    field: 'markerValue' | 'secondaryValue',
    value: string
  ) => {
    const partner = affiliateConfig.partners[id];
    onUpdateAffiliateConfig({
      ...affiliateConfig,
      partners: {
        ...affiliateConfig.partners,
        [id]: { ...partner, [field]: value },
      },
    });
  };

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="pb-6 border-b border-line">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
          {t.accountTitle}
        </h1>
        <p className="text-sm text-neutral-600 mt-1">{t.accountSubtitle}</p>
      </div>

      {/* General Preferences */}
      <div className="rounded-3xl border border-line bg-white p-5 sm:p-6 space-y-5 shadow-sm shadow-black/[0.02]">
        <h2 className="text-lg font-extrabold text-neutral-900">
          {t.preferencesHeading}
        </h2>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-2">
          <span className="text-sm font-semibold text-neutral-800">
            {t.languageLabel}
          </span>
          <div className="inline-flex items-center p-1 bg-neutral-100 rounded-full self-start sm:self-auto">
            <button
              type="button"
              onClick={() => lang !== 'ar' && onToggleLang()}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-full transition-colors cursor-pointer ${
                lang === 'ar'
                  ? 'bg-brand text-white shadow-sm'
                  : 'text-neutral-700 hover:text-brand'
              }`}
            >
              العربية (RTL)
            </button>
            <button
              type="button"
              onClick={() => lang !== 'en' && onToggleLang()}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-full transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-brand text-white shadow-sm'
                  : 'text-neutral-700 hover:text-brand'
              }`}
            >
              English (LTR)
            </button>
          </div>
        </div>

      </div>

      {/* Central Affiliate Config Controls */}
      <div className="rounded-3xl border border-line bg-white p-5 sm:p-6 space-y-5 shadow-sm shadow-black/[0.02]">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-neutral-900">
              {t.affiliateSettingsHeading}
            </h2>
            <p className="text-xs text-neutral-500 mt-1 max-w-2xl leading-relaxed">
              {t.affiliateSettingsDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={onResetAffiliateConfig}
            className="self-start inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-line text-xs font-bold text-neutral-700 hover:border-brand/50 hover:text-brand cursor-pointer whitespace-nowrap transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.resetAffiliateDefaults}</span>
          </button>
        </div>

        <div className="divide-y divide-neutral-100">
          {PARTNER_ORDER.map((id) => {
            const partner = affiliateConfig.partners[id];
            return (
              <div key={id} className="py-4 first:pt-1 last:pb-1 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-extrabold text-neutral-900">
                      {partner.name}
                    </h3>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      {lang === 'ar' ? partner.noteAr : partner.noteEn}
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={partner.enabled}
                    onClick={() => togglePartner(id)}
                    className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      partner.enabled
                        ? 'bg-brand text-white hover:bg-brand-hover'
                        : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                    }`}
                  >
                    {partner.enabled ? t.enabled : t.disabled}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block">
                    <span className="block text-xs font-semibold text-neutral-700 mb-1">
                      {partner.markerLabel}
                    </span>
                    <input
                      type="text"
                      value={partner.markerValue}
                      onChange={(e) =>
                        updatePartnerMarker(id, 'markerValue', e.target.value)
                      }
                      dir="ltr"
                      placeholder={
                        id === 'booking'
                          ? AFFILIATE_IDS.BOOKING_AID
                          : id === 'agoda'
                            ? AFFILIATE_IDS.AGODA_CID
                            : AFFILIATE_IDS.TRAVELPAYOUTS_MARKER
                      }
                      className="w-full h-10 px-3 rounded-xl border border-line bg-neutral-50 text-xs font-mono text-neutral-900 focus:bg-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                    />
                  </label>
                  {partner.secondaryLabel && (
                    <label className="block">
                      <span className="block text-xs font-semibold text-neutral-700 mb-1">
                        {partner.secondaryLabel}
                      </span>
                      <input
                        type="text"
                        value={partner.secondaryValue ?? ''}
                        onChange={(e) =>
                          updatePartnerMarker(id, 'secondaryValue', e.target.value)
                        }
                        dir="ltr"
                        placeholder={AFFILIATE_IDS.TRAVELPAYOUTS_TRS}
                        className="w-full h-10 px-3 rounded-xl border border-line bg-neutral-50 text-xs font-mono text-neutral-900 focus:bg-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                      />
                    </label>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Toggle Widget Slots visibility */}
        <div className="pt-4 border-t border-neutral-100 flex items-center justify-between gap-3">
          <span className="text-sm font-semibold text-neutral-800">
            {t.widgetSlotsToggle}
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={affiliateConfig.showWidgetSlots}
            onClick={() =>
              onUpdateAffiliateConfig({
                ...affiliateConfig,
                showWidgetSlots: !affiliateConfig.showWidgetSlots,
              })
            }
            className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              affiliateConfig.showWidgetSlots
                ? 'bg-brand text-white hover:bg-brand-hover'
                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
            }`}
          >
            {affiliateConfig.showWidgetSlots ? t.enabled : t.disabled}
          </button>
        </div>
      </div>

      {/* Partner Disclosure & Legal Links */}
      <div className="rounded-2xl bg-brand-soft border border-brand-border px-4 py-3.5 space-y-3">
        <div className="flex items-start gap-2.5 text-xs text-neutral-700 leading-relaxed">
          <ShieldCheck className="w-4 h-4 text-brand shrink-0 mt-0.5" />
          <p>
            <strong className="font-bold text-neutral-900">
              {t.partnerNoticeTitle}
            </strong>{' '}
            {t.partnerNoticeBody}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2 border-t border-brand-border/60 text-xs font-bold">
          <button
            type="button"
            onClick={() => onOpenLegalDoc('privacy')}
            className="text-neutral-700 hover:text-brand underline underline-offset-4 cursor-pointer transition-colors"
          >
            {t.legalPrivacy}
          </button>
          <button
            type="button"
            onClick={() => onOpenLegalDoc('terms')}
            className="text-neutral-700 hover:text-brand underline underline-offset-4 cursor-pointer transition-colors"
          >
            {t.legalTerms}
          </button>
          <button
            type="button"
            onClick={() => onOpenLegalDoc('disclaimer')}
            className="text-neutral-700 hover:text-brand underline underline-offset-4 cursor-pointer transition-colors"
          >
            {t.legalDisclaimer}
          </button>
        </div>
      </div>
    </section>
  );
}
