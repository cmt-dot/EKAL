import React, { useEffect } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Heart,
  HeartHandshake,
  MapPin,
  X,
} from 'lucide-react';
import type { Language, Project, UpdateItem } from '../types';
import { UI_COPY } from '../data/translations';
import { SafeImage } from './SafeImage';

interface ProjectDetailModalProps {
  project: Project | null;
  language: Language;
  onClose: () => void;
  onSupport: (projectId: string) => void;
  onVolunteer: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  language,
  onClose,
  onSupport,
  onVolunteer,
}) => {
  const copy = UI_COPY[language].projects;

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={project.title[language]}
      onClick={onClose}
    >
      <div
        className="bg-surface-white rounded-2xl w-full max-w-2xl max-h-[90dvh] overflow-y-auto shadow-2xl border border-outline-variant/40"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 w-full overflow-hidden">
          <SafeImage
            src={project.heroImage}
            alt={project.title[language]}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-black/45 text-white flex items-center justify-center absolute top-4 right-4 hover:bg-black/65 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-6 right-6 text-white">
            <p className="text-xs font-medium text-[#8dfa9d] mb-1">
              {project.categoryLabel[language]} ·{' '}
              {project.status === 'active' ? copy.active : copy.completed}
            </p>
            <h2 className="text-2xl font-bold leading-tight">
              {project.title[language]}
            </h2>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex flex-wrap items-center gap-4 text-sm text-on-surface-variant border-b border-outline-variant/30 pb-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-primary" />
              {project.location[language]}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {copy.coordinatorLabel}: <strong className="text-on-surface">{project.coordinator}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {copy.startedLabel} {project.startedYear}
            </span>
          </div>

          <p className="text-[15px] leading-relaxed text-on-surface-variant">
            {project.longDescription[language]}
          </p>

          <div className="grid grid-cols-2 gap-4 bg-surface-container-low rounded-xl p-4">
            <div>
              <p className="text-xl font-bold text-primary tabular-nums">
                {project.beneficiariesCount.toLocaleString('en-IN')}+
              </p>
              <p className="text-xs text-on-surface-variant mt-0.5">
                {copy.beneficiariesLabel}
              </p>
            </div>
            <div>
              <p className="text-xl font-bold text-primary tabular-nums">
                {project.villagesCount.toLocaleString('en-IN')}
              </p>
              <p className="text-xs text-on-surface-variant mt-0.5">
                {copy.villagesLabel}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-on-surface mb-3">
              {copy.milestonesHeading}
            </h3>
            <ul className="space-y-2.5">
              {project.milestones.map((m, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-on-surface-variant">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span>{m[language]}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => onSupport(project.id)}
              className="flex-1 py-3 px-5 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Heart className="w-4 h-4" />
              {copy.supportProject}
            </button>
            <button
              type="button"
              onClick={onVolunteer}
              className="flex-1 py-3 px-5 rounded-full border border-primary text-primary text-sm font-semibold hover:bg-primary/5 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <HeartHandshake className="w-4 h-4" />
              {copy.volunteerForProject}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface StoryReaderModalProps {
  story: UpdateItem | null;
  language: Language;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  onClose: () => void;
}

export const StoryReaderModal: React.FC<StoryReaderModalProps> = ({
  story,
  language,
  isBookmarked,
  onToggleBookmark,
  onClose,
}) => {
  const copy = UI_COPY[language].updates;

  useEffect(() => {
    if (!story) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [story, onClose]);

  if (!story) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={story.title[language]}
      onClick={onClose}
    >
      <div
        className="bg-surface-white rounded-2xl w-full max-w-2xl max-h-[90dvh] overflow-y-auto shadow-2xl border border-outline-variant/40"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-60 w-full overflow-hidden">
          <SafeImage
            src={story.image}
            alt={story.title[language]}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reader"
            className="w-9 h-9 rounded-full bg-black/45 text-white flex items-center justify-center absolute top-4 right-4 hover:bg-black/65 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <article className="p-6 md:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-medium text-on-surface-variant">
              {story.region[language]} · {story.date[language]} · {story.readTime[language]}
            </p>
            <button
              type="button"
              onClick={() => onToggleBookmark(story.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                isBookmarked
                  ? 'bg-primary/10 text-primary'
                  : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
              {isBookmarked ? copy.saved : copy.unsave}
            </button>
          </div>

          <h2 className="text-2xl md:text-[28px] font-bold text-on-surface leading-tight">
            {story.title[language]}
          </h2>

          <p className="text-sm font-semibold text-primary bg-primary/5 rounded-xl px-4 py-3">
            {story.impactHighlight[language]}
          </p>

          <div className="space-y-4 text-[15px] leading-relaxed text-on-surface-variant">
            {story.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph[language]}</p>
            ))}
          </div>

          <div className="pt-4 border-t border-outline-variant/30 text-sm">
            <p className="font-semibold text-on-surface">{story.author}</p>
            <p className="text-xs text-on-surface-variant">
              {story.authorRole[language]}
            </p>
          </div>
        </article>
      </div>
    </div>
  );
};
