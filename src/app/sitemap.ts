import type { MetadataRoute } from 'next';
import { technologies } from '../../content/technologies.mjs';
import { JOURNAL_ARTICLES } from '@/data/journal';
import { ABOUT_SUBPAGES } from '@/data/about-pages';
import { EVENT_FORMAT_PAGES } from '@/data/events-formats';
import { COMMUNITY_PROGRAMMES } from '@/data/community-pages';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || 'https://hydbuilders.org').replace(/\/$/, '');
  const now = new Date();

  const staticRoutes = [
    '',
    '/about',
    '/explore',
    '/technologies',
    '/events',
    '/community',
    '/community/join',
    '/community/volunteers',
    '/community/speakers',
    '/innovation',
    '/projects',
    '/projects/submit',
    '/partners',
    '/partners/request-proposal',
    '/resources',
    '/resources/learning-paths',
    '/resources/technical-glossary',
    '/resources/developer-tools',
    '/opportunities',
    '/journal',
    '/media',
    '/contact',
    '/faq',
    '/privacy',
    '/terms',
    '/code-of-conduct',
    '/accessibility',
    '/responsible-disclosure',
  ];

  const dynamicRoutes = [
    ...(technologies as { slug: string }[]).map((t) => `/technologies/${t.slug}`),
    ...JOURNAL_ARTICLES.map((a) => `/journal/${a.slug}`),
    ...Object.keys(ABOUT_SUBPAGES).map((s) => `/about/${s}`),
    ...Object.keys(EVENT_FORMAT_PAGES).map((s) => `/events/${s}`),
    ...Object.keys(COMMUNITY_PROGRAMMES).map((s) => `/community/${s}`),
  ];

  return [...staticRoutes, ...dynamicRoutes].map((route) => ({
    url: `${base}${route}/`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : 0.7,
  }));
}
