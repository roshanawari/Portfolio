export const site = {
  name: 'Roshan Awari',
  firstName: 'Roshan',
  lastName: 'Awari',
  handle: 'roshanawari',
  brand: 'roshanawari.dev',
  email: 'roshan16a@gmail.com',
  location: 'Nagpur, India',
  timeZone: 'Asia/Kolkata',
  timeZoneLabel: 'IST',
  url: 'https://portfolio-nud2.vercel.app',
  tagline: 'Engineering student building intelligent, scalable AI & ML systems.',
  roles: [
    'AI & ML Developer',
    'Deep Learning & PyTorch',
    'Data Science & Analytics',
    'Problem Solver',
  ],
  resume: '/resume.pdf',
  profileImage: '/Profile.jpeg',
} as const;

export type SocialKey = 'github' | 'linkedin' | 'leetcode';

export const socials: Record<SocialKey, { label: string; href: string }> = {
  github: { label: 'GitHub', href: 'https://github.com/roshanawari/' },
  linkedin: {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/roshan-awari-79552a329?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
  },
  leetcode: { label: 'LeetCode', href: 'https://leetcode.com/u/IP4KlDC3ag/' },
};

export const socialList: Array<{ label: string; href: string }> = [
  socials.linkedin,
  socials.github,
  socials.leetcode,
];

export const commonLabels = {
  skipToContent: 'Skip to content',
  backToProjects: 'Back to Projects',
  scrollToTop: 'Scroll to top',
  loading: 'Loading',
  viewProject: 'View Project',
} as const;

export interface HeadingWord {
  t: string;
  serif?: boolean;
}
