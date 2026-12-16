import type { SocialLinkItem, StudioProject } from '../types';

export const STUDIO_BRAND = {
  name: 'YASSIN PROJECTS',
  displayName: 'Yassin Projects',
  ownerName: 'Yassin',
  // Replace with your real photograph path (e.g. '/images/yassin.jpg' placed in public/images/)
  profilePhotoUrl: '',
} as const;

/**
 * Reusable project catalog.
 * Leave this array empty until real projects are ready to publish.
 *
 * Example entry when adding a real project later:
 * {
 *   slug: 'my-project-slug',
 *   title: 'Project Title',
 *   shortDescription: 'Concise summary of what this project does.',
 *   category: 'Web Development',
 *   coverImage: '/images/my-project-cover.jpg',
 *   coverAlt: 'Screenshot or cover photo of the project',
 *   technologies: ['React', 'TypeScript', 'Three.js'],
 *   githubUrl: 'https://github.com/username/repo',
 *   liveDemoUrl: 'https://example.com',
 *   status: 'In Development',
 *   overview: 'Detailed story and technical notes for the project detail page.',
 *   accentColor: '#3B82F6',
 * }
 */
export const STUDIO_PROJECTS: StudioProject[] = [];

// Editable contact details — customize your email and social links directly here.
export const CONTACT_CONFIG = {
  emailPlaceholder: 'hello@yassinprojects.example',
  socials: [
    {
      label: 'GitHub',
      handle: 'github.com',
      href: 'https://github.com/',
      note: 'GitHub',
    },
    {
      label: 'LinkedIn',
      handle: 'linkedin.com',
      href: 'https://www.linkedin.com/',
      note: 'LinkedIn',
    },
    {
      label: 'X',
      handle: 'x.com',
      href: 'https://x.com/',
      note: 'X',
    },
  ] as SocialLinkItem[],
};
