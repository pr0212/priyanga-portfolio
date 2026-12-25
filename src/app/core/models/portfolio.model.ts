export interface PersonalInfo {
  name: string;
  role: string;
  tagline: string;
  description: string;
  totalExperience: number;
  angularExperience: number;
  email: string;
  linkedin: string;
  github: string;
  resumeUrl: string;
  profileImage: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  icon: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface PortfolioProject {
  number: string;
  name: string;
  category: string;
  description: string;
  contributions: string[];
  technologies: string[];
  featured: boolean;
}

export interface PortfolioPhoto {
  id: number;
  imageUrl: string;
  title: string;
  description: string;
  alt: string;
}

export interface PortfolioData {
  personal: PersonalInfo;
  skills: SkillCategory[];
  experiences: ExperienceItem[];
  projects: PortfolioProject[];
  photos: PortfolioPhoto[];
}