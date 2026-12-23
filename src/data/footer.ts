import { site, socialList } from './common';
import { navLinks } from './navigation';

export const footerData = {
  firstName: site.firstName,
  lastName: site.lastName,
  menuHeading: 'Menu',
  socialsHeading: 'Socials',
  localTimeHeading: 'Local Time',
  checkingTimeText: 'Checking the time...',
  timeZone: site.timeZone,
  timeZoneLabel: site.timeZoneLabel,
  scrollToTopAriaLabel: 'Scroll to top',
  links: navLinks,
  socials: socialList,
} as const;
