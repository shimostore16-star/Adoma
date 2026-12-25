import { Briefcase, Compass, Heart, User } from 'lucide-react';
import { UI_TEXT } from '../i18n/translations';
import type { Language, NavTab } from '../types';

interface BottomNavProps {
  lang: Language;
  activeTab: NavTab;
  onChangeTab: (tab: NavTab) => void;
  favoritesCount: number;
  bookingsCount: number;
}

export function BottomNav({
  lang,
  activeTab,
  onChangeTab,
  favoritesCount,
  bookingsCount,
}: BottomNavProps) {
  const t = UI_TEXT[lang];

  const tabs: {
    id: NavTab;
    label: string;
    icon: typeof Compass;
    badge?: number;
  }[] = [
    { id: 'explore', label: t.navExplore, icon: Compass },
    { id: 'bookings', label: t.navBookings, icon: Briefcase, badge: bookingsCount },
    { id: 'favorites', label: t.navFavorites, icon: Heart, badge: favoritesCount },
    { id: 'account', label: t.navAccount, icon: User },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-line bg-white/95 backdrop-blur-md pb-safe"
    >
      <div className="grid grid-cols-4 h-16">
        {tabs.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeTab(item.id)}
              className={`relative flex flex-col items-center justify-center gap-1 min-h-[44px] cursor-pointer transition-colors focus-visible:outline-none ${
                isActive ? 'text-brand' : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              <span className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.25]' : 'stroke-[1.75]'}`} />
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span
                    className={`absolute -top-1.5 ${
                      lang === 'ar' ? '-left-2.5' : '-right-2.5'
                    } min-w-[17px] h-[17px] px-1 rounded-full bg-brand text-white text-[10px] font-bold flex items-center justify-center tabular-nums`}
                  >
                    {item.badge > 9 ? '9+' : item.badge}
                  </span>
                )}
              </span>
              <span
                className={`text-[11px] leading-none whitespace-nowrap ${
                  isActive ? 'font-bold' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
