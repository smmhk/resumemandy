/**
 * Portfolio Type Definitions
 * TypeScript interfaces for portfolio data structures
 */

export interface PersonalInfo {
  name: string;
  title: string;
  subtitle: string;
  location: { city: string; country: string };
  website: string;
  email: string;
  avatar: string;
  bio: string;
  careerHighlights: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string | null;
  description: string;
  highlights: string[];
  bridge?: string;
  emphasis?: "primary" | "standard" | "supporting";
  media?: string;
  current: boolean;
}

export interface Writing {
  id: string;
  title: string;
  publication: string;
  date: string;
  url: string;
  contributors?: string[];
  featured: boolean;
}

export interface Speaking {
  id: string;
  event: string;
  date: string;
  location: string;
  talk: string;
  description?: string;
  url?: string;
  recordingUrl?: string;
  slidesUrl?: string;
  upcoming: boolean;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  liveUrl?: string;
  portfolioUrl?: string;
  dashboardUrl?: string;
  liveUrls?: { label: string; url: string }[];
  githubUrl?: string;
  imageUrl?: string;
  status: "active" | "archived";
  category?: string;
  featured?: boolean;
  highlights?: string[];
  pipeline?: string[];
  plannedVersion?: {
    name: string;
    category: string;
    description: string;
    focusAreas: string[];
    projectStarted: string;
    targetRelease: string;
  };
  additional?: boolean;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startYear: string;
  endYear: string;
  location: string;
  credentialType: "Education" | "Certification";
  details?: string;
}

export interface SocialLink {
  platform: string;
  username?: string;
  url: string;
}
