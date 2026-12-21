import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import type { Language, Project, ProjectCategory } from '../types';
import { UI_COPY } from '../data/translations';
import { PROJECTS } from '../data/content';
import { SafeImage } from './SafeImage';

interface ProjectsViewProps {
  language: Language;
  selectedCategory: ProjectCategory;
  onSelectCategory: (cat: ProjectCategory) => void;
  onOpenProject: (project: Project) => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  language,
  selectedCategory,
  onSelectCategory,
  onOpenProject,
}) => {
  const copy = UI_COPY[language].projects;
  const [query, setQuery] = useState('');

  const categories: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: copy.allFilter },
    { id: 'digital-literacy', label: language === 'en' ? 'Digital Literacy' : 'डिजिटल साक्षरता' },
    { id: 'women-empowerment', label: language === 'en' ? 'Women Empowerment' : 'महिला सशक्तिकरण' },
    { id: 'resource-centers', label: language === 'en' ? 'Resource Centers' : 'संसाधन केंद्र' },
    { id: 'agriculture', label: language === 'en' ? 'Agriculture' : 'कृषि' },
    { id: 'skill-development', label: language === 'en' ? 'Skill Development' : 'कौशल विकास' },
    { id: 'health-nutrition', label: language === 'en' ? 'Health & Nutrition' : 'स्वास्थ्य और पोषण' },
  ];

  const filteredProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCat =
        selectedCategory === 'all' || project.category === selectedCategory;
      if (!matchesCat) return false;
      if (!normalized) return true;
      return (
        project.title.en.toLowerCase().includes(normalized) ||
        project.title.hi.toLowerCase().includes(normalized) ||
        project.location.en.toLowerCase().includes(normalized) ||
        project.location.hi.toLowerCase().includes(normalized) ||
        project.state.toLowerCase().includes(normalized) ||
        project.categoryLabel.en.toLowerCase().includes(normalized) ||
        project.description.en.toLowerCase().includes(normalized)
      );
    });
  }, [query, selectedCategory]);

  const toneText: Record<Project['accentTone'], string> = {
    primary: 'text-primary',
    secondary: 'text-secondary',
    tertiary: 'text-tertiary',
    saffron: 'text-saffron-deep',
    error: 'text-error',
  };

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 pt-6 md:pt-10 pb-12 space-y-7">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
        <div>
          <h1 className="text-[28px] md:text-[34px] font-bold text-on-surface tracking-tight">
            {copy.title}
          </h1>
          <p className="text-[15px] md:text-[16px] text-on-surface-variant mt-1">
            {copy.subtitle}
          </p>
        </div>
        <p className="text-xs font-medium text-on-surface-variant tabular-nums">
          {copy.showingPrefix} {filteredProjects.length} {copy.showingSuffix}
        </p>
      </section>

      {/* Search Bar */}
      <section className="relative">
        <Search className="w-5 h-5 text-outline absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={copy.searchPlaceholder}
          className="w-full h-14 pl-12 pr-12 bg-surface-white border border-outline-variant/60 rounded-xl text-[15px] text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary shadow-[0_2px_10px_rgba(0,0,0,0.02)] transition-shadow"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="w-8 h-8 rounded-full flex items-center justify-center text-outline hover:bg-surface-container-high absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </section>

      {/* Category Filters */}
      <section>
        <div className="flex overflow-x-auto gap-2.5 pb-2 no-scrollbar -mx-5 px-5 md:mx-0 md:px-0">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`shrink-0 px-5 py-2.5 rounded-full text-[13px] font-semibold transition-all active:scale-[0.98] whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-white border border-outline-variant/50 text-on-surface-variant hover:border-primary/40 hover:text-primary'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Project Grid */}
      {filteredProjects.length === 0 ? (
        <div className="bg-surface-white rounded-2xl border border-outline-variant/40 p-10 text-center space-y-3">
          <h2 className="text-lg font-bold text-on-surface">{copy.emptyTitle}</h2>
          <p className="text-sm text-on-surface-variant max-w-md mx-auto">
            {copy.emptySubtitle}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              onSelectCategory('all');
            }}
            className="mt-2 inline-flex items-center px-5 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container cursor-pointer"
          >
            {copy.resetFilters}
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => onOpenProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              className="bg-surface-white rounded-2xl border border-outline-variant/40 p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_28px_rgba(0,0,0,0.07)] transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                {/* Quiet unboxed metadata line */}
                <div className="flex items-center justify-between gap-3 mb-3 text-xs font-medium">
                  <span className={`${toneText[project.accentTone]} font-semibold`}>
                    {project.categoryLabel[language]}
                  </span>
                  <span
                    className={`font-semibold ${
                      project.status === 'active'
                        ? 'text-primary'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {project.status === 'active' ? copy.active : copy.completed}
                  </span>
                </div>

                <h3 className="text-[20px] font-bold text-on-surface group-hover:text-primary transition-colors mb-2">
                  {project.title[language]}
                </h3>

                <p className="text-sm text-on-surface-variant flex items-center gap-1.5 mb-3">
                  <MapPin className="w-4 h-4 text-outline shrink-0" />
                  <span>{project.location[language]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project.beneficiariesLabel[language]}</span>
                </p>

                <p className="text-sm text-on-surface-variant leading-relaxed line-clamp-2">
                  {project.description[language]}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 mt-5 pt-4 border-t border-outline-variant/30">
                {typeof project.progress === 'number' ? (
                  <div className="flex-1 max-w-[200px]">
                    <div className="flex justify-between text-xs mb-1.5 font-medium text-on-surface-variant">
                      <span>{copy.progress}</span>
                      <span className="tabular-nums">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-surface-container-high rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-primary h-1.5 rounded-full"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>
                ) : project.completedNote ? (
                  <div className="text-xs sm:text-sm font-medium text-on-surface-variant flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-saffron-vibrant shrink-0" />
                    <span>{project.completedNote[language]}</span>
                  </div>
                ) : (
                  <div className="flex -space-x-2 items-center">
                    {(project.avatars || []).slice(0, 2).map((src, idx) => (
                      <div
                        key={idx}
                        className="w-8 h-8 rounded-full border-2 border-surface-white overflow-hidden bg-surface-container-high"
                      >
                        <SafeImage src={src} alt={project.title[language]} className="w-full h-full object-cover" />
                      </div>
                    ))}
                    {project.extraCountLabel && (
                      <div className="w-8 h-8 rounded-full border-2 border-surface-white bg-surface-container-high flex items-center justify-center text-[11px] font-semibold text-on-surface-variant tabular-nums">
                        {project.extraCountLabel}
                      </div>
                    )}
                  </div>
                )}

                <span className="text-primary text-[13px] font-semibold inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0">
                  {project.status === 'completed' ? copy.viewReport : copy.learnMore}
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
};
