export interface NavLinkItem {
  name: string;
  href: string;
}

export const navLinks: readonly NavLinkItem[] = [
  { name: 'Home', href: '/#top' },
  { name: 'About', href: '/#about' },
  { name: 'Education', href: '/#education' },
  { name: 'Expertise', href: '/#services' },
  { name: 'Skills', href: '/#tech-stack' },
  { name: 'Projects', href: '/#projects' },
  { name: 'Contact', href: '/#contact' },
] as const;

export const navigationContent = {
  brandPrimary: 'roshan',
  brandDefaultSuffix: 'dev',
  brandHoverSuffix: 'awari',
  homeAriaLabel: 'Roshan Awari Home',
  menuLabel: 'Navigation',
  getInTouchLabel: 'Get in Touch',
  toggleMenuAriaLabel: 'Toggle menu',
} as const;
