import React from 'react';
import {
  ArrowRight,
  Bookmark,
  Globe,
  Heart,
  HeartHandshake,
  RotateCcw,
  User,
} from 'lucide-react';
import type {
  DonationRecord,
  Language,
  UpdateItem,
  VolunteerApplication,
} from '../types';
import { UI_COPY } from '../data/translations';
import { UPDATES } from '../data/content';

interface ProfileViewProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onReplayOnboarding: () => void;
  onOpenDonate: () => void;
  onOpenVolunteer: () => void;
  donations: DonationRecord[];
  volunteers: VolunteerApplication[];
  bookmarkedIds: string[];
  onOpenStory: (story: UpdateItem) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  language,
  onChangeLanguage,
  onReplayOnboarding,
  onOpenDonate,
  onOpenVolunteer,
  donations,
  volunteers,
  bookmarkedIds,
  onOpenStory,
}) => {
  const copy = UI_COPY[language].profile;
  const savedUpdates = UPDATES.filter((u) => bookmarkedIds.includes(u.id));

  return (
    <div className="max-w-5xl mx-auto px-5 md:px-8 pt-6 md:pt-10 pb-12 space-y-7">
      <section>
        <h1 className="text-[28px] md:text-[34px] font-bold text-on-surface tracking-tight">
          {copy.title}
        </h1>
        <p className="text-[15px] md:text-[16px] text-on-surface-variant mt-1">
          {copy.subtitle}
        </p>
      </section>

      {/* Member Overview + Quick Actions */}
      <section className="bg-surface-white rounded-2xl border border-outline-variant/40 p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <User className="w-7 h-7" strokeWidth={2} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-on-surface">{copy.memberName}</h2>
            <p className="text-sm text-on-surface-variant">{copy.memberRole}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onOpenDonate}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container cursor-pointer whitespace-nowrap"
          >
            <Heart className="w-4 h-4" />
            {copy.makeDonation}
          </button>
          <button
            type="button"
            onClick={onOpenVolunteer}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary text-primary text-sm font-semibold hover:bg-primary/5 cursor-pointer whitespace-nowrap"
          >
            <HeartHandshake className="w-4 h-4" />
            {copy.registerVolunteer}
          </button>
        </div>
      </section>

      {/* Language & Welcome Screen */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-surface-white rounded-2xl border border-outline-variant/40 p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <Globe className="w-5 h-5 text-primary" />
            <h3 className="text-base font-bold text-on-surface">
              {copy.languageSection}
            </h3>
          </div>
          <p className="text-sm text-on-surface-variant">{copy.languageHint}</p>
          <div className="inline-flex items-center p-1 rounded-full bg-surface-container-low border border-outline-variant/40">
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                language === 'en'
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('hi')}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                language === 'hi'
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              हिन्दी
            </button>
          </div>
        </div>

        <div className="bg-surface-white rounded-2xl border border-outline-variant/40 p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <RotateCcw className="w-5 h-5 text-secondary" />
              <h3 className="text-base font-bold text-on-surface">
                {copy.replayOnboarding}
              </h3>
            </div>
            <p className="text-sm text-on-surface-variant">
              {copy.replayOnboardingHint}
            </p>
          </div>
          <button
            type="button"
            onClick={onReplayOnboarding}
            className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-container-low text-on-surface text-sm font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            {copy.replayOnboarding}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Saved Updates */}
      <section className="bg-surface-white rounded-2xl border border-outline-variant/40 p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <Bookmark className="w-5 h-5 text-primary" />
          <h3 className="text-base font-bold text-on-surface">
            {copy.bookmarksTitle}
          </h3>
        </div>

        {savedUpdates.length === 0 ? (
          <p className="text-sm text-on-surface-variant">{copy.bookmarksEmpty}</p>
        ) : (
          <div className="divide-y divide-outline-variant/30">
            {savedUpdates.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenStory(item)}
                className="w-full py-3.5 flex items-center justify-between gap-4 text-left hover:text-primary transition-colors cursor-pointer"
              >
                <div>
                  <p className="text-sm font-semibold text-on-surface">
                    {item.title[language]}
                  </p>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    {item.region[language]} · {item.date[language]}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-primary shrink-0" />
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Donations & Volunteer History */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-surface-white rounded-2xl border border-outline-variant/40 p-6 space-y-4">
          <h3 className="text-base font-bold text-on-surface">
            {copy.donationsTitle}
          </h3>
          {donations.length === 0 ? (
            <p className="text-sm text-on-surface-variant">{copy.donationsEmpty}</p>
          ) : (
            <div className="divide-y divide-outline-variant/30">
              {donations.map((rec) => (
                <div key={rec.id} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-on-surface">
                      {rec.projectTitle}
                    </p>
                    <p className="text-xs text-on-surface-variant">
                      {rec.frequency === 'monthly' ? copy.monthly : copy.oneTime} ·{' '}
                      {new Date(rec.createdAt).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-primary tabular-nums">
                    ₹{rec.amount.toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-surface-white rounded-2xl border border-outline-variant/40 p-6 space-y-4">
          <h3 className="text-base font-bold text-on-surface">
            {copy.volunteersTitle}
          </h3>
          {volunteers.length === 0 ? (
            <p className="text-sm text-on-surface-variant">{copy.volunteersEmpty}</p>
          ) : (
            <div className="divide-y divide-outline-variant/30">
              {volunteers.map((app) => (
                <div key={app.id} className="py-3 space-y-0.5">
                  <p className="text-sm font-semibold text-on-surface">
                    {app.fullName} · {app.state}
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    {app.availability} · {new Date(app.createdAt).toLocaleDateString('en-IN')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
