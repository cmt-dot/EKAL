import React from 'react';
import {
  ArrowRight,
  BarChart3,
  HeartPulse,
  Laptop,
  Sprout,
  Store,
  Users,
  Wrench,
} from 'lucide-react';
import type { FocusArea, Language, ProjectCategory, UpdateItem } from '../types';
import { ASSETS, UI_COPY } from '../data/translations';
import { FOCUS_AREAS, IMPACT_COUNTERS } from '../data/content';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  language: Language;
  onExploreProjects: (category?: ProjectCategory) => void;
  onOpenDonate: () => void;
  onNavigateImpact: () => void;
  featuredStory: UpdateItem;
  onOpenStory: (story: UpdateItem) => void;
}

const FocusIcon: React.FC<{ icon: FocusArea['icon']; className?: string }> = ({
  icon,
  className = 'w-6 h-6',
}) => {
  switch (icon) {
    case 'laptop':
      return <Laptop className={className} strokeWidth={2} />;
    case 'users':
      return <Users className={className} strokeWidth={2} />;
    case 'sprout':
      return <Sprout className={className} strokeWidth={2} />;
    case 'wrench':
      return <Wrench className={className} strokeWidth={2} />;
    case 'heart-pulse':
      return <HeartPulse className={className} strokeWidth={2} />;
    case 'store':
      return <Store className={className} strokeWidth={2} />;
  }
};

export const HomeView: React.FC<HomeViewProps> = ({
  language,
  onExploreProjects,
  onOpenDonate,
  onNavigateImpact,
  featuredStory,
  onOpenStory,
}) => {
  const copy = UI_COPY[language].home;

  const toneStyles: Record<FocusArea['tone'], string> = {
    primary: 'bg-primary-container/10 text-primary',
    secondary: 'bg-secondary-container/25 text-secondary',
    tertiary: 'bg-tertiary-container/10 text-tertiary',
    error: 'bg-error-container/40 text-error',
  };

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 pt-6 md:pt-10 pb-12 space-y-10 md:space-y-14">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-stretch">
        <div className="md:col-span-6 flex flex-col justify-center gap-5 py-2 md:py-6">
          <h1 className="text-[32px] sm:text-[42px] lg:text-[52px] leading-[1.1] font-bold tracking-tight text-primary [text-wrap:balance]">
            {copy.heroTitleLine1}
            <br />
            {copy.heroTitleLine2}
          </h1>
          <p className="text-[16px] md:text-[18px] leading-relaxed text-on-surface-variant max-w-lg">
            {copy.heroSubtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
            <button
              type="button"
              onClick={() => onExploreProjects('all')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-primary text-on-primary text-[14px] font-semibold tracking-wide shadow-[0_8px_24px_rgba(0,107,43,0.16)] hover:bg-primary-container active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
            >
              {copy.exploreWork}
            </button>
            <button
              type="button"
              onClick={onOpenDonate}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full border-2 border-primary text-primary text-[14px] font-semibold tracking-wide hover:bg-primary-container/10 active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
            >
              {copy.donateNow}
            </button>
          </div>
        </div>

        <div className="md:col-span-6 relative rounded-2xl overflow-hidden min-h-[260px] md:min-h-[380px] shadow-[0_6px_28px_rgba(26,28,20,0.08)]">
          <SafeImage
            src={ASSETS.heroHarvestField}
            alt="Rural Indian women smiling and carrying freshly harvested crops across a sunlit green field"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
          <p className="absolute bottom-4 left-5 right-5 text-xs sm:text-sm font-medium text-white/95">
            {copy.captionLocation}
          </p>
        </div>
      </section>

      {/* Our Impact Bento Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-saffron-vibrant" strokeWidth={2.2} />
              <h2 className="text-[22px] md:text-[26px] font-bold text-on-surface tracking-tight">
                {copy.impactHeading}
              </h2>
            </div>
            <p className="text-sm text-on-surface-variant mt-1">{copy.impactSub}</p>
          </div>
          <button
            type="button"
            onClick={onNavigateImpact}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-container transition-colors whitespace-nowrap cursor-pointer"
          >
            {copy.viewFullImpact}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={onNavigateImpact}
            className="col-span-2 bg-surface-white rounded-2xl p-6 md:p-8 border border-outline-variant/40 flex flex-col justify-center items-center text-center shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-shadow cursor-pointer"
          >
            <span className="text-[32px] sm:text-[40px] font-bold text-primary tracking-tight tabular-nums leading-none mb-2">
              {IMPACT_COUNTERS.beneficiaries}
            </span>
            <span className="text-sm font-semibold text-on-surface-variant tracking-wide">
              {copy.totalBeneficiaries}
            </span>
          </button>

          <button
            type="button"
            onClick={onNavigateImpact}
            className="bg-surface-white rounded-2xl p-5 border border-outline-variant/40 flex flex-col justify-center items-center text-center shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-shadow cursor-pointer"
          >
            <span className="text-[24px] md:text-[28px] font-bold text-primary tabular-nums leading-tight mb-1">
              {IMPACT_COUNTERS.villages}
            </span>
            <span className="text-xs sm:text-sm font-medium text-on-surface-variant">
              {copy.villagesCovered}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onExploreProjects('all')}
            className="bg-surface-white rounded-2xl p-5 border border-outline-variant/40 flex flex-col justify-center items-center text-center shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-shadow cursor-pointer"
          >
            <span className="text-[24px] md:text-[28px] font-bold text-primary tabular-nums leading-tight mb-1">
              {IMPACT_COUNTERS.projects}
            </span>
            <span className="text-xs sm:text-sm font-medium text-on-surface-variant">
              {copy.runningProjects}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onExploreProjects('agriculture')}
            className="bg-surface-white rounded-2xl p-5 border border-outline-variant/40 flex flex-col justify-center items-center text-center shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-shadow cursor-pointer"
          >
            <span className="text-[24px] md:text-[28px] font-bold text-primary tabular-nums leading-tight mb-1">
              {IMPACT_COUNTERS.nutritionalGardens}
            </span>
            <span className="text-xs sm:text-sm font-medium text-on-surface-variant">
              {copy.nutritionalGardens}
            </span>
          </button>

          <button
            type="button"
            onClick={onNavigateImpact}
            className="bg-surface-container-low rounded-2xl p-5 border border-outline-variant/40 flex flex-col justify-center items-center text-center shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-shadow cursor-pointer"
          >
            <span className="text-[24px] md:text-[28px] font-bold text-secondary tabular-nums leading-tight mb-1">
              {IMPACT_COUNTERS.states}
            </span>
            <span className="text-xs sm:text-sm font-medium text-on-surface-variant">
              {copy.statesCovered}
            </span>
          </button>

          {/* Compact featured story card fills remaining 2 desktop columns cleanly */}
          <button
            type="button"
            onClick={() => onOpenStory(featuredStory)}
            className="col-span-2 bg-surface-white rounded-2xl border border-outline-variant/40 overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-shadow grid grid-cols-1 sm:grid-cols-12 text-left cursor-pointer group"
          >
            <div className="sm:col-span-5 h-36 sm:h-full relative overflow-hidden">
              <SafeImage
                src={featuredStory.image}
                alt={featuredStory.title[language]}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="sm:col-span-7 p-5 flex flex-col justify-center">
              <span className="text-xs font-medium text-secondary mb-1">
                {copy.featuredStoryLabel} · {featuredStory.region[language]}
              </span>
              <h3 className="text-[16px] font-bold text-on-surface group-hover:text-primary transition-colors mb-1.5">
                {featuredStory.title[language]}
              </h3>
              <p className="text-xs sm:text-sm text-on-surface-variant line-clamp-2 mb-3">
                {featuredStory.summary[language]}
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                {copy.featuredStoryAction}
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* What We Do Grid */}
      <section className="space-y-5">
        <div>
          <h2 className="text-[22px] md:text-[26px] font-bold text-on-surface tracking-tight">
            {copy.whatWeDo}
          </h2>
          <p className="text-sm text-on-surface-variant mt-1">{copy.whatWeDoSub}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {FOCUS_AREAS.map((area) => (
            <button
              key={area.id}
              type="button"
              onClick={() => onExploreProjects(area.id)}
              className="text-left bg-surface-white rounded-2xl p-5 border border-outline-variant/40 flex flex-col gap-3.5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.06)] transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between w-full">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${toneStyles[area.tone]}`}
                >
                  <FocusIcon icon={area.icon} className="w-6 h-6" />
                </div>
                <span className="text-xs font-medium text-outline tabular-nums">
                  {area.projectsCount}
                </span>
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-on-surface group-hover:text-primary transition-colors">
                  {area.title[language]}
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1 leading-relaxed">
                  {area.description[language]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
