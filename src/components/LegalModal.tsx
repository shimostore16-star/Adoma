import { useEffect } from 'react';
import { FileText, Scale, ShieldCheck, X } from 'lucide-react';
import type { Language } from '../types';

export type LegalDocKey = 'privacy' | 'terms' | 'disclaimer';

interface LegalModalProps {
  activeDoc: LegalDocKey | null;
  lang: Language;
  onSelectDoc: (doc: LegalDocKey) => void;
  onClose: () => void;
}

const LEGAL_CONTENT: Record<
  LegalDocKey,
  {
    title: { ar: string; en: string };
    sections: { heading: { ar: string; en: string }; body: { ar: string; en: string } }[];
  }
> = {
  privacy: {
    title: { ar: 'سياسة الخصوصية', en: 'Privacy Policy' },
    sections: [
      {
        heading: { ar: 'البيانات التي يتم حفظها', en: 'Data Stored Locally' },
        body: {
          ar: 'يحفظ تطبيق Adoma تفضيلاتك فقط (مثل اللغة المختارة، العملة، قائمة المفضلة، وسجل التحويلات الخارجية) محلياً داخل متصفحك عبر LocalStorage. لا نطلب منك إنشاء حساب أو إدخال بيانات بطاقات الدفع داخل التطبيق.',
          en: 'Adoma stores only your preferences (selected language, currency, saved favorites, and external redirect history) locally in your browser using LocalStorage. We never ask for account registration or payment card details inside the app.',
        },
      },
      {
        heading: { ar: 'الانتقال إلى المواقع الشريكة', en: 'External Partner Sites' },
        body: {
          ar: 'عند اختيار عرض فندقي والضغط للانتقال إلى منصة خارجية مثل Booking.com أو Agoda أو Travelpayouts، تخضع أي بيانات تقدمها هناك لسياسة الخصوصية الخاصة بتلك المنصة بشكل مستقل.',
          en: 'When you click through to an external booking platform such as Booking.com, Agoda, or Travelpayouts, any personal or payment information you enter there is governed independently by that platform’s privacy policy.',
        },
      },
      {
        heading: { ar: 'ملفات تعريف الارتباط للإحالة', en: 'Affiliate Attribution Cookies' },
        body: {
          ar: 'قد تستخدم روابط الإحالة معرّفات تتبّع قياسية من الشبكات الشريكة لتسجيل الإحالة واحتساب العمولة عند إتمام الحجز عبر موقع الشريك دون أي تكلفة إضافية عليك.',
          en: 'Affiliate links may include standard tracking parameters provided by partner networks solely to attribute qualifying referrals at no additional cost to you.',
        },
      },
    ],
  },
  terms: {
    title: { ar: 'شروط الاستخدام', en: 'Terms of Use' },
    sections: [
      {
        heading: { ar: 'طبيعة الخدمة', en: 'Nature of the Service' },
        body: {
          ar: 'Adoma منصة مستقلة لمقارنة الأسعار والإحالة فقط، وليست وكالة سفر رسمية ولا موقعاً تابعاً لـ Booking.com أو Agoda أو Travelpayouts. لا يتم تنفيذ أي حجوزات أو تحصيل أي مدفوعات داخل Adoma.',
          en: 'Adoma is an independent price comparison and referral platform only. It is not an official website of Booking.com, Agoda, or Travelpayouts, and no bookings or payments are processed within Adoma.',
        },
      },
      {
        heading: { ar: 'دقة الأسعار والتوافر', en: 'Pricing & Availability' },
        body: {
          ar: 'تُعرض أسعار الغرف وأسعار صرف العملات لأغراض المقارنة التقديرية فقط، وقد تختلف الأسعار النهائية أو الضرائب أو شروط الإلغاء أو التوافر عند الانتقال إلى موقع الشريك الخارجي.',
          en: 'Displayed room rates and currency conversions are approximate estimates for comparison purposes only. Final prices, taxes, cancellation terms, and room availability may vary on the external partner site.',
        },
      },
      {
        heading: { ar: 'مسؤولية الحجز والدفع', en: 'Bookings & Support' },
        body: {
          ar: 'يخضع الحجز وتعديله أو إلغاؤه وطلبات الاسترداد مباشرة للشروط والأحكام الخاصة بالمنصة الشريكة التي أتممت لديها عملية الحجز.',
          en: 'All bookings, modifications, cancellations, refunds, and customer support inquiries are handled directly by the external partner platform where your reservation was completed.',
        },
      },
    ],
  },
  disclaimer: {
    title: { ar: 'إخلاء المسؤولية وإفصاح الإحالة', en: 'Disclaimer & Affiliate Disclosure' },
    sections: [
      {
        heading: { ar: 'إفصاح عمولات الإحالة', en: 'Affiliate Disclosure' },
        body: {
          ar: 'Adoma منصة مستقلة لمقارنة الأسعار والإحالة؛ قد نحصل على عمولة دون أي تكلفة إضافية عليك، ولا تتم معالجة المدفوعات داخل التطبيق.',
          en: 'Adoma is an independent price comparison and referral platform; we may earn a commission at no extra cost to you, and no payments are processed inside the app.',
        },
      },
      {
        heading: { ar: 'استقلالية العلامة التجارية', en: 'Brand Independence' },
        body: {
          ar: 'جميع أسماء العلامات التجارية الخارجية (مثل Booking.com وAgoda وTravelpayouts) هي ملك لأصحابها المعنيين، ويُذكر اسمها في Adoma فقط لتوضيح الجهة الخارجية التي سيتم التحويل إليها لمقارنة السعر أو إتمام الحجز.',
          en: 'All third-party trademarks (including Booking.com, Agoda, and Travelpayouts) belong to their respective owners and are referenced on Adoma strictly to identify the external partner destinations.',
        },
      },
      {
        heading: { ar: 'حدود المسؤولية', en: 'Limitation of Liability' },
        body: {
          ar: 'لا تتحمل Adoma مسؤولية محتوى المواقع الخارجية أو تغيّر الأسعار الفوري أو جودة الخدمات الفندقية المقدّمة عبر المنصات الشريكة.',
          en: 'Adoma is not responsible for external website content, real-time rate changes, or hotel services fulfilled through third-party booking partners.',
        },
      },
    ],
  },
};

const DOC_TABS: { key: LegalDocKey; ar: string; en: string }[] = [
  { key: 'disclaimer', ar: 'إخلاء المسؤولية', en: 'Disclaimer' },
  { key: 'privacy', ar: 'سياسة الخصوصية', en: 'Privacy' },
  { key: 'terms', ar: 'شروط الاستخدام', en: 'Terms' },
];

export function LegalModal({
  activeDoc,
  lang,
  onSelectDoc,
  onClose,
}: LegalModalProps) {
  useEffect(() => {
    if (!activeDoc) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onEsc);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onEsc);
    };
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const doc = LEGAL_CONTENT[activeDoc];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-xl max-h-[88vh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-white border border-line shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-neutral-100 bg-white">
          <div className="flex items-center gap-2 min-w-0">
            {activeDoc === 'privacy' ? (
              <ShieldCheck className="w-5 h-5 text-brand shrink-0" />
            ) : activeDoc === 'terms' ? (
              <FileText className="w-5 h-5 text-brand shrink-0" />
            ) : (
              <Scale className="w-5 h-5 text-brand shrink-0" />
            )}
            <h2
              id="legal-modal-title"
              className="text-base sm:text-lg font-extrabold text-neutral-900 truncate"
            >
              {doc.title[lang]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
            className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Section Switcher */}
        <div className="flex items-center gap-2 px-5 pt-3 pb-2 bg-canvas border-b border-line overflow-x-auto no-scrollbar">
          {DOC_TABS.map((tab) => {
            const active = activeDoc === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onSelectDoc(tab.key)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-brand text-white shadow-sm'
                    : 'bg-white border border-line text-neutral-700 hover:border-brand/50 hover:text-brand'
                }`}
              >
                {tab[lang]}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
          {doc.sections.map((section, idx) => (
            <div key={idx} className="space-y-1.5">
              <h3 className="text-sm font-extrabold text-neutral-900">
                {section.heading[lang]}
              </h3>
              <p className="text-xs sm:text-[13px] font-medium text-neutral-600 leading-relaxed">
                {section.body[lang]}
              </p>
            </div>
          ))}

          <div className="pt-3 border-t border-neutral-100 text-xs sm:text-[13px] font-medium text-neutral-600 flex flex-wrap items-center gap-1.5">
            <span>{lang === 'ar' ? 'للتواصل:' : 'Contact:'}</span>
            <a
              href="mailto:adomatravel3@gmail.com"
              dir="ltr"
              className="font-bold text-brand hover:text-brand-hover underline underline-offset-4 transition-colors"
            >
              adomatravel3@gmail.com
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-neutral-100 bg-white flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-brand hover:bg-brand-hover text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          >
            {lang === 'ar' ? 'إغلاق' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
}
