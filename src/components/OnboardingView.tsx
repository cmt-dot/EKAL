import React from 'react';
import { ArrowRight, HeartHandshake } from 'lucide-react';
import type { Language } from '../types';
import { ASSETS, UI_COPY } from '../data/translations';
import { BrandMark } from './BrandMark';
import { SafeImage } from './SafeImage';

interface OnboardingViewProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onGetStarted: () => void;
  onOpenVolunteer: () => void;
}

export const OnboardingView: React.FC<OnboardingViewProps> = ({
  language,
  onChangeLanguage,
  onGetStarted,
  onOpenVolunteer,
}) => {
  const copy = UI_COPY[language].onboarding;

  return (
    <div className="relative min-h-[100dvh] w-full overflow-hidden flex flex-col justify-between bg-[#14180f] text-white">
      {/* Full-bleed Monochrome Portrait Background */}
      <div className="absolute inset-0 z-0">
        <SafeImage
          src={ASSETS.onboardingPortrait}
          alt="Portrait of a smiling rural Indian woman representing resilience and empowerment"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 hero-gradient" />
      </div>

      {/* Top Brand Header */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-12 pt-8 md:pt-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BrandMark className="w-11 h-11 md:w-12 md:h-12" inverted />
          <span className="text-xl font-bold tracking-tight text-white">
            {UI_COPY[language].brand}
          </span>
        </div>

        {/* Language Segmented Selector */}
        <div
          className="inline-flex items-center bg-white/15 backdrop-blur-md p-1 rounded-full border border-white/20"
          role="group"
          aria-label="Language selection"
        >
          <button
            type="button"
            onClick={() => onChangeLanguage('en')}
            className={`px-4 md:px-5 py-1.5 rounded-full text-[13px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
              language === 'en'
                ? 'bg-white text-primary shadow-sm'
                : 'text-white/90 hover:bg-white/10'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => onChangeLanguage('hi')}
            className={`px-4 md:px-5 py-1.5 rounded-full text-[13px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
              language === 'hi'
                ? 'bg-white text-primary shadow-sm'
                : 'text-white/90 hover:bg-white/10'
            }`}
          >
            हिन्दी
          </button>
        </div>
      </div>

      {/* Center / Bottom Onboarding Content */}
      <main className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-12 pb-10 md:pb-16 pt-24 flex flex-col items-center md:items-start text-center md:text-left">
        <p className="text-xs md:text-sm font-medium text-[#8dfa9d] tracking-wide mb-3">
          {copy.exploreDirectly}
        </p>

        <h1 className="text-[32px] sm:text-[42px] md:text-[54px] leading-[1.12] font-bold tracking-tight text-white max-w-2xl [text-wrap:balance] mb-4">
          {copy.headline}
        </h1>

        <p className="text-base md:text-lg text-[#e9e9db] max-w-xl leading-relaxed mb-8">
          {copy.subtitle}
        </p>

        <div className="w-full max-w-md md:max-w-none flex flex-col sm:flex-row gap-3.5 sm:gap-4">
          <button
            type="button"
            onClick={onGetStarted}
            className="w-full sm:w-auto sm:min-w-[210px] py-4 px-8 rounded-xl bg-primary text-on-primary text-[16px] font-semibold shadow-[0_10px_28px_rgba(0,107,43,0.35)] hover:bg-primary-container active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
          >
            <span>{copy.getStarted}</span>
            <ArrowRight className="w-5 h-5" strokeWidth={2.2} />
          </button>

          <button
            type="button"
            onClick={onOpenVolunteer}
            className="w-full sm:w-auto sm:min-w-[210px] py-4 px-8 rounded-xl border border-white/35 bg-white/10 backdrop-blur-sm text-white text-[16px] font-semibold hover:bg-white/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
          >
            <HeartHandshake className="w-5 h-5" strokeWidth={2} />
            <span>{copy.joinVolunteer}</span>
          </button>
        </div>
      </main>
    </div>
  );
};
