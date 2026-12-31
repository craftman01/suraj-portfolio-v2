export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  organizationNote?: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  detail: string;
}

export interface CapabilityPillar {
  id: string;
  code: string;
  title: string;
  description: string;
  skills: string[];
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  handle: string;
  external?: boolean;
}

export interface ProjectHighlight {
  label: string;
  value: string;
}

export interface ProjectGalleryItem {
  id: string;
  caption: string;
  aspect?: 'video' | 'wide';
  imageKey?: 'brahma-hero' | 'song-bot-hero';
  isConceptVisual?: boolean;
  mockKind?: 'brahma-modules' | 'brahma-responsive' | 'song-architecture' | 'song-flow';
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  year: string;
  role: string;
  tagline: string;
  overview: string;
  problem: string;
  approach: string[];
  techStack: string[];
  highlights: ProjectHighlight[];
  coverKey: 'brahma-hero' | 'song-bot-hero';
  coverIsConceptVisual?: boolean;
  liveUrl?: string;
  repoUrl?: string;
  accentHex: string;
  gallery: ProjectGalleryItem[];
}

export interface ProfileData {
  fullName: string;
  displayName: string;
  headline: string;
  subHeadline: string;
  location: string;
  availabilityLabel: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  githubHandle: string;
  previousPortfolioUrl: string;
  /** Set to e.g. "/cv/Suraj_M_Rajeev_CV.pdf" once an updated CV is added to public/cv/ */
  cvUrl: string | null;
  bio: string[];
  contactPrompt: string;
  capabilities: CapabilityPillar[];
  skillGroups: { label: string; items: string[] }[];
  experience: ExperienceItem[];
  education: EducationItem[];
  socials: SocialLink[];
}
