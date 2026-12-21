export type Language = 'en' | 'hi';

export type NavTab = 'home' | 'projects' | 'impact' | 'updates' | 'profile';

export type ProjectCategory =
  | 'all'
  | 'digital-literacy'
  | 'women-empowerment'
  | 'resource-centers'
  | 'agriculture'
  | 'skill-development'
  | 'health-nutrition';

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface Project {
  id: string;
  title: LocalizedText;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: LocalizedText;
  status: 'active' | 'completed';
  location: LocalizedText;
  state: string;
  description: LocalizedText;
  longDescription: LocalizedText;
  beneficiariesCount: number;
  beneficiariesLabel: LocalizedText;
  villagesCount: number;
  progress?: number;
  completedNote?: LocalizedText;
  avatars?: string[];
  extraCountLabel?: string;
  heroImage?: string;
  accentTone: 'primary' | 'secondary' | 'tertiary' | 'saffron' | 'error';
  milestones: LocalizedText[];
  coordinator: string;
  startedYear: number;
}

export interface FocusArea {
  id: Exclude<ProjectCategory, 'all'>;
  title: LocalizedText;
  description: LocalizedText;
  icon: 'laptop' | 'users' | 'sprout' | 'wrench' | 'heart-pulse' | 'store';
  tone: 'primary' | 'secondary' | 'tertiary' | 'error';
  projectsCount: string;
}

export interface StateImpact {
  code: string;
  name: LocalizedText;
  villages: number;
  beneficiaries: number;
  activeProjects: number;
  flagshipProgram: LocalizedText;
  coverageLevel: 'high' | 'medium' | 'growing';
}

export interface UpdateItem {
  id: string;
  type: 'story' | 'event' | 'report';
  title: LocalizedText;
  summary: LocalizedText;
  body: LocalizedText[];
  date: LocalizedText;
  readTime: LocalizedText;
  region: LocalizedText;
  image?: string;
  author: string;
  authorRole: LocalizedText;
  impactHighlight: LocalizedText;
}

export interface NotificationItem {
  id: string;
  title: LocalizedText;
  message: LocalizedText;
  time: LocalizedText;
  read: boolean;
  targetTab: NavTab;
}

export interface DonationRecord {
  id: string;
  amount: number;
  frequency: 'once' | 'monthly';
  projectId: string;
  projectTitle: string;
  donorName: string;
  donorEmail: string;
  createdAt: string;
}

export interface VolunteerApplication {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  state: string;
  interest: Exclude<ProjectCategory, 'all'>;
  availability: string;
  note: string;
  createdAt: string;
}
