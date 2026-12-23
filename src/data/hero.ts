import { site } from './common';

export const heroData = {
  firstName: site.firstName,
  lastName: site.lastName,
  fullName: site.name,
  tagline: site.tagline,
  roles: site.roles,
  earthVideoUrl:
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260613_180732_a54afbf6-b30d-470e-861f-669871f09f67.mp4',
  earthFallbackGradient:
    'radial-gradient(ellipse 85% 60% at 50% 118%, #1a56d6 0%, #0b2a7a 40%, rgba(5,10,40,0) 70%), radial-gradient(ellipse 90% 62% at 50% 124%, #0a0d22 55%, transparent 56%), #02030a',
  stampText: "AVAILABLE FOR WORK • LET'S BUILD • ",
  stampAriaLabel: 'Scroll to contact section',
  buttons: {
    projects: {
      topText: 'PROJECTS',
      bottomText: 'VIEW WORK →',
      targetId: 'projects',
    },
    contact: {
      topText: 'CONTACT',
      bottomText: 'GET IN TOUCH →',
      targetId: 'contact',
    },
    resume: {
      topText: 'RESUME',
      bottomText: 'DOWNLOAD →',
      href: site.resume,
    },
  },
} as const;
