import React, { useEffect, useRef, useState } from 'react';
import { Bell, Heart, User } from 'lucide-react';
import type { Language, NavTab, NotificationItem } from '../types';
import { UI_COPY } from '../data/translations';
import { BrandMark } from './BrandMark';

interface AppHeaderProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  language: Language;
  onOpenDonate: () => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onNotificationClick: (item: NotificationItem) => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  activeTab,
  onSelectTab,
  language,
  onOpenDonate,
  notifications,
  onMarkAllRead,
  onNotificationClick,
}) => {
  const copy = UI_COPY[language];
  const [notifOpen, setNotifOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setNotifOpen(false);
      }
    };
    if (notifOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [notifOpen]);

  const navItems: { id: NavTab; label: string }[] = [
    { id: 'home', label: copy.nav.home },
    { id: 'projects', label: copy.nav.projects },
    { id: 'impact', label: copy.nav.impact },
    { id: 'updates', label: copy.nav.updates },
    { id: 'profile', label: copy.nav.profile },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-surface/90 backdrop-blur-xl border-b border-outline-variant/40">
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer"
        >
          <BrandMark className="w-9 h-9" />
          <span className="text-[20px] font-bold tracking-tight text-primary whitespace-nowrap shrink-0">
            {copy.brand}
          </span>
        </button>

        {/* Zone 2: Primary navigation links (desktop) */}
        <nav
          className="hidden md:flex items-center gap-7"
          aria-label="Primary Navigation"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-1.5 text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-primary'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-primary rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary action (desktop) & compact utilities (mobile) */}
        <div className="flex items-center gap-2 shrink-0" ref={popoverRef}>
          <div className="relative md:hidden">
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              className="relative w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer"
              aria-label={copy.notifications.title}
            >
              <Bell className="w-5 h-5" strokeWidth={2} />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-saffron-vibrant" />
              )}
            </button>

            {notifOpen && (
              <div className="fixed sm:absolute right-4 sm:right-0 top-[68px] sm:top-12 w-[calc(100vw-2rem)] max-w-xs bg-surface-white border border-outline-variant/50 rounded-2xl shadow-xl p-4 z-50">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-bold text-on-surface">
                    {copy.notifications.title}
                  </span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={onMarkAllRead}
                      className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                    >
                      {copy.notifications.markAllRead}
                    </button>
                  )}
                </div>
                <div className="divide-y divide-outline-variant/30 max-h-72 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-on-surface-variant py-4 text-center">
                      {copy.notifications.empty}
                    </p>
                  ) : (
                    notifications.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onNotificationClick(item);
                          setNotifOpen(false);
                        }}
                        className="w-full text-left py-3 first:pt-1 last:pb-1 hover:bg-surface-container-low/60 transition-colors rounded-lg px-2 cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-on-surface truncate">
                            {item.title[language]}
                          </span>
                          <span className="text-[11px] text-outline shrink-0">
                            {item.time[language]}
                          </span>
                        </div>
                        <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                          {item.message[language]}
                        </p>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelectTab('profile')}
            className="md:hidden w-9 h-9 rounded-full bg-surface-container-high border border-outline-variant/60 flex items-center justify-center text-primary cursor-pointer"
            aria-label={copy.nav.profile}
          >
            <User className="w-4 h-4" strokeWidth={2.2} />
          </button>

          <button
            type="button"
            onClick={onOpenDonate}
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary text-[13px] font-semibold tracking-wide hover:bg-primary-container active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-[0_4px_14px_rgba(0,107,43,0.18)]"
          >
            <Heart className="w-4 h-4" strokeWidth={2.2} />
            {copy.home.donateNow}
          </button>
        </div>
      </div>
    </header>
  );
};
