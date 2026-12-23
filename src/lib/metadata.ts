import { Metadata } from 'next';
import { site } from '@/lib/site';

export const siteMetadata: Metadata = {
  title: {
    default: `${site.name} | AI & ML Developer`,
    template: `%s | ${site.name}`,
  },
  description:
    'Roshan Awari is an AI & Machine Learning developer and engineering student at YCCE, Nagpur. Building intelligent systems with Python, PyTorch, Scikit-Learn, and modern web technologies.',
  keywords: [
    'Roshan Awari',
    'AI Developer',
    'Machine Learning',
    'Deep Learning',
    'PyTorch',
    'Data Science',
    'YCCE Nagpur',
    'Portfolio',
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  metadataBase: new URL(site.url),
  alternates: { canonical: './' },
  openGraph: {
    title: `${site.name} | AI & ML Developer`,
    description: site.tagline,
    url: site.url,
    siteName: `${site.name} Portfolio`,
    images: [
      {
        url: '/portfolio-cover-image.png',
        width: 1200,
        height: 630,
        alt: `${site.name} | AI & ML Developer`,
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | AI & ML Developer`,
    description: site.tagline,
    images: ['/portfolio-cover-image.png'],
  },
  robots: { index: true, follow: true },
};
