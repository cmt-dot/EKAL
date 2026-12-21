import React, { useMemo, useState } from 'react';
import { ArrowRight, Bookmark } from 'lucide-react';
import type { Language, UpdateItem } from '../types';
import { UI_COPY } from '../data/translations';
import { UPDATES } from '../data/content';
import { SafeImage } from './SafeImage';

interface UpdatesViewProps {
  language: Language;
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
  onOpenStory: (story: UpdateItem) => void;
}

export const UpdatesView: React.FC<UpdatesViewProps> = ({
  language,
  bookmarkedIds,
  onToggleBookmark,
  onOpenStory,
}) => {
  const copy = UI_COPY[language].updates;
  const [filter, setFilter] = useState<'all' | UpdateItem['type']>('all');

  const items = useMemo(() => {
    if (filter === 'all') return UPDATES;
    return UPDATES.filter((u) => u.type === filter);
  }, [filter]);

  const filterTabs: { id: 'all' | UpdateItem['type']; label: string }[] = [
    { id: 'all', label: copy.all },
    { id: 'story', label: copy.stories },
    { id: 'event', label: copy.events },
    { id: 'report', label: copy.reports },
  ];

  const typeLabel = (type: UpdateItem['type']) => {
    if (type === 'story') return copy.stories;
    if (type === 'event') return copy.events;
    return copy.reports;
  };

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 pt-6 md:pt-10 pb-12 space-y-7">
      <section>
        <h1 className="text-[28px] md:text-[34px] font-bold text-on-surface tracking-tight">
          {copy.title}
        </h1>
        <p className="text-[15px] md:text-[16px] text-on-surface-variant mt-1">
          {copy.subtitle}
        </p>
      </section>

      <section className="flex overflow-x-auto gap-2.5 pb-1 no-scrollbar -mx-5 px-5 md:mx-0 md:px-0">
        {filterTabs.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`shrink-0 px-5 py-2.5 rounded-full text-[13px] font-semibold transition-all whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'bg-surface-white border border-outline-variant/50 text-on-surface-variant hover:border-primary/40 hover:text-primary'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item) => {
          const isSaved = bookmarkedIds.includes(item.id);
          return (
            <article
              key={item.id}
              className="bg-surface-white rounded-2xl border border-outline-variant/40 overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_28px_rgba(0,0,0,0.07)] transition-shadow flex flex-col"
            >
              <button
                type="button"
                onClick={() => onOpenStory(item)}
                className="relative h-52 w-full overflow-hidden text-left cursor-pointer group"
              >
                <SafeImage
                  src={item.image}
                  alt={item.title[language]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </button>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-on-surface-variant mb-2">
                    <span className="font-semibold text-primary">
                      {typeLabel(item.type)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.date[language]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.readTime[language]}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenStory(item)}
                    className="text-left cursor-pointer group"
                  >
                    <h2 className="text-[20px] font-bold text-on-surface group-hover:text-primary transition-colors mb-2">
                      {item.title[language]}
                    </h2>
                  </button>

                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {item.summary[language]}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-outline-variant/30">
                  <button
                    type="button"
                    onClick={() => onOpenStory(item)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-container cursor-pointer"
                  >
                    {copy.readArticle}
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      isSaved
                        ? 'bg-primary/10 text-primary'
                        : 'text-on-surface-variant hover:bg-surface-container-high'
                    }`}
                  >
                    <Bookmark
                      className="w-4 h-4"
                      fill={isSaved ? 'currentColor' : 'none'}
                    />
                    {isSaved ? copy.saved : copy.unsave}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};
