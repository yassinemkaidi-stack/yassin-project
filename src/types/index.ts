export type ProjectDevelopmentStatus =
  | 'In Development'
  | 'Completed'
  | 'Planned';

export interface StudioProject {
  slug: string;
  title: string;
  shortDescription: string;
  category: string;
  coverImage: string;
  coverAlt?: string;
  technologies: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  status: ProjectDevelopmentStatus;
  overview?: string;
  accentColor?: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  summary: string;
  items: string[];
}

export interface SocialLinkItem {
  label: string;
  handle: string;
  href: string;
  note: string;
}

export interface ContactInquiryInput {
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
}
