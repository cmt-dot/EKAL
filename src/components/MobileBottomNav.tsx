import React from 'react';
import { BarChart3, FolderKanban, Home, Newspaper, User } from 'lucide-react';
import type { Language, NavTab } from '../types';
import { UI_COPY } from '../data/translations';

interface MobileBottomNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  language: Language;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onSelectTab,
  language,
}) => {
  const copy = UI_COPY[language];

  const items: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string; strokeWidth?: number }> }[] = [
    { id: 'home', label: copy.nav.home, icon: Home },
    { id: 'projects', label: copy.nav.projects, icon: FolderKanban },
    { id: 'impact', label: copy.nav.impact, icon: BarChart3 },
    { id: 'updates', label: copy.nav.updates, icon: Newspaper },
    { id: 'profile', label: copy.nav.profile, icon: User },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur-xl border-t border-outline-variant/40 shadow-[0_-4px_20px_rgba(26,28,20,0.05)] px-2 pt-1.5 pb-safe"
      aria-label="Mobile Navigation"
    >
      <div className="flex items-center justify-around max-w-md mx-auto">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`flex flex-col items-center justify-center min-w-[60px] min-h-[52px] rounded-xl px-2 py-1 transition-all active:scale-95 cursor-pointer ${
                isActive
                  ? 'text-primary bg-primary-container/10'
                  : 'text-on-surface-variant hover:bg-surface-container-high/70'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon className="w-5 h-5 mb-0.5" strokeWidth={isActive ? 2.4 : 1.9} />
              <span className={`text-[11px] leading-tight whitespace-nowrap ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
