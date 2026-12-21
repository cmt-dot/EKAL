import React, { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import type {
  DonationRecord,
  Language,
  NavTab,
  NotificationItem,
  Project,
  ProjectCategory,
  UpdateItem,
  VolunteerApplication,
} from './types';
import { INITIAL_NOTIFICATIONS, UPDATES } from './data/content';
import { UI_COPY } from './data/translations';
import { AppHeader } from './components/AppHeader';
import { MobileBottomNav } from './components/MobileBottomNav';
import { OnboardingView } from './components/OnboardingView';
import { HomeView } from './components/HomeView';
import { ProjectsView } from './components/ProjectsView';
import { ImpactView } from './components/ImpactView';
import { UpdatesView } from './components/UpdatesView';
import { ProfileView } from './components/ProfileView';
import { ProjectDetailModal, StoryReaderModal } from './components/DetailModals';
import { DonateModal } from './components/DonateModal';
import { VolunteerModal } from './components/VolunteerModal';
import { BrandMark } from './components/BrandMark';

const STORAGE_KEYS = {
  onboarded: 'gramothan_onboarded_v1',
  language: 'gramothan_language_v1',
  bookmarks: 'gramothan_bookmarks_v1',
  donations: 'gramothan_donations_v1',
  volunteers: 'gramothan_volunteers_v1',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [hasOnboarded, setHasOnboarded] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.onboarded, false)
  );
  const [language, setLanguage] = useState<Language>(() =>
    readStorage<Language>(STORAGE_KEYS.language, 'en')
  );
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [projectCategory, setProjectCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedStory, setSelectedStory] = useState<UpdateItem | null>(null);

  const [donateOpen, setDonateOpen] = useState(false);
  const [donateProjectId, setDonateProjectId] = useState<string | undefined>(undefined);
  const [volunteerOpen, setVolunteerOpen] = useState(false);

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.bookmarks, [])
  );
  const [donations, setDonations] = useState<DonationRecord[]>(() =>
    readStorage<DonationRecord[]>(STORAGE_KEYS.donations, [])
  );
  const [volunteers, setVolunteers] = useState<VolunteerApplication[]>(() =>
    readStorage<VolunteerApplication[]>(STORAGE_KEYS.volunteers, [])
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS
  );

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.onboarded, JSON.stringify(hasOnboarded));
  }, [hasOnboarded]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.language, JSON.stringify(language));
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarkedIds));
  }, [bookmarkedIds]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.donations, JSON.stringify(donations));
  }, [donations]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.volunteers, JSON.stringify(volunteers));
  }, [volunteers]);

  const handleSelectTab = (tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreProjects = (category: ProjectCategory = 'all') => {
    setProjectCategory(category);
    handleSelectTab('projects');
  };

  const handleToggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleOpenDonate = (projId?: string) => {
    setDonateProjectId(projId);
    setSelectedProject(null);
    setDonateOpen(true);
  };

  const handleSaveDonation = (record: DonationRecord) => {
    setDonations((prev) => [record, ...prev]);
  };

  const handleSaveVolunteer = (application: VolunteerApplication) => {
    setVolunteers((prev) => [application, ...prev]);
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleNotificationClick = (item: NotificationItem) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, read: true } : n))
    );
    handleSelectTab(item.targetTab);
  };

  const featuredStory = UPDATES[0];
  const footerCopy = UI_COPY[language].footer;
  const navCopy = UI_COPY[language].nav;

  if (!hasOnboarded) {
    return (
      <>
        <OnboardingView
          language={language}
          onChangeLanguage={setLanguage}
          onGetStarted={() => {
            setHasOnboarded(true);
            setActiveTab('home');
          }}
          onOpenVolunteer={() => setVolunteerOpen(true)}
        />
        <VolunteerModal
          open={volunteerOpen}
          language={language}
          onClose={() => setVolunteerOpen(false)}
          onSaveVolunteer={(app) => {
            handleSaveVolunteer(app);
          }}
        />
      </>
    );
  }

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-on-background">
      <AppHeader
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        language={language}
        onOpenDonate={() => handleOpenDonate()}
        notifications={notifications}
        onMarkAllRead={handleMarkAllRead}
        onNotificationClick={handleNotificationClick}
      />

      <main className="flex-1 pb-24 md:pb-8">
        {activeTab === 'home' && (
          <HomeView
            language={language}
            onExploreProjects={handleExploreProjects}
            onOpenDonate={() => handleOpenDonate()}
            onNavigateImpact={() => handleSelectTab('impact')}
            featuredStory={featuredStory}
            onOpenStory={(story) => setSelectedStory(story)}
          />
        )}

        {activeTab === 'projects' && (
          <ProjectsView
            language={language}
            selectedCategory={projectCategory}
            onSelectCategory={setProjectCategory}
            onOpenProject={(proj) => setSelectedProject(proj)}
          />
        )}

        {activeTab === 'impact' && (
          <ImpactView
            language={language}
            successStory={featuredStory}
            onOpenStory={(story) => setSelectedStory(story)}
          />
        )}

        {activeTab === 'updates' && (
          <UpdatesView
            language={language}
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={handleToggleBookmark}
            onOpenStory={(story) => setSelectedStory(story)}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            language={language}
            onChangeLanguage={setLanguage}
            onReplayOnboarding={() => setHasOnboarded(false)}
            onOpenDonate={() => handleOpenDonate()}
            onOpenVolunteer={() => setVolunteerOpen(true)}
            donations={donations}
            volunteers={volunteers}
            bookmarkedIds={bookmarkedIds}
            onOpenStory={(story) => setSelectedStory(story)}
          />
        )}
      </main>

      {/* Quiet Editorial Footer (desktop) */}
      <footer className="hidden md:block border-t border-outline-variant/40 bg-surface-container-low/60">
        <div className="max-w-7xl mx-auto px-8 py-10 flex items-center justify-between gap-8">
          <div className="flex items-center gap-3.5 max-w-md">
            <BrandMark className="w-9 h-9" />
            <div>
              <p className="text-sm font-bold text-primary">
                {UI_COPY[language].foundationFull}
              </p>
              <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                {footerCopy.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="flex items-center gap-5 text-xs font-semibold text-on-surface-variant">
              <button
                type="button"
                onClick={() => handleSelectTab('home')}
                className="hover:text-primary cursor-pointer"
              >
                {navCopy.home}
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab('projects')}
                className="hover:text-primary cursor-pointer"
              >
                {navCopy.projects}
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab('impact')}
                className="hover:text-primary cursor-pointer"
              >
                {navCopy.impact}
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab('updates')}
                className="hover:text-primary cursor-pointer"
              >
                {navCopy.updates}
              </button>
              <button
                type="button"
                onClick={() => setVolunteerOpen(true)}
                className="hover:text-primary cursor-pointer"
              >
                {UI_COPY[language].onboarding.joinVolunteer}
              </button>
            </div>
            <p className="text-xs text-outline">{footerCopy.copyright}</p>
          </div>
        </div>
      </footer>

      {/* Floating Donate Action Button on mobile (matching Stitch FAB) */}
      {(activeTab === 'home' || activeTab === 'impact') && (
        <button
          type="button"
          onClick={() => handleOpenDonate()}
          aria-label={UI_COPY[language].home.donateNow}
          className="md:hidden fixed bottom-[84px] right-4 z-30 w-13 h-13 rounded-full bg-saffron-vibrant text-white shadow-[0_8px_24px_rgba(249,115,22,0.34)] flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
        >
          <Heart className="w-6 h-6" fill="currentColor" />
        </button>
      )}

      <MobileBottomNav
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        language={language}
      />

      <ProjectDetailModal
        project={selectedProject}
        language={language}
        onClose={() => setSelectedProject(null)}
        onSupport={(projId) => handleOpenDonate(projId)}
        onVolunteer={() => {
          setSelectedProject(null);
          setVolunteerOpen(true);
        }}
      />

      <StoryReaderModal
        story={selectedStory}
        language={language}
        isBookmarked={selectedStory ? bookmarkedIds.includes(selectedStory.id) : false}
        onToggleBookmark={handleToggleBookmark}
        onClose={() => setSelectedStory(null)}
      />

      <DonateModal
        open={donateOpen}
        initialProjectId={donateProjectId}
        language={language}
        onClose={() => setDonateOpen(false)}
        onSaveDonation={handleSaveDonation}
      />

      <VolunteerModal
        open={volunteerOpen}
        language={language}
        onClose={() => setVolunteerOpen(false)}
        onSaveVolunteer={handleSaveVolunteer}
      />
    </div>
  );
}
