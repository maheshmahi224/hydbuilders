import type { MetadataRoute } from 'next';
import { technologies } from '../../content/technologies.mjs';
import { JOURNAL_ARTICLES } from '@/data/journal';
import { ABOUT_SUBPAGES } from '@/data/about-pages';
import { EVENT_FORMAT_PAGES } from '@/data/events-formats';
import { COMMUNITY_PROGRAMMES } from '@/data/community-pages';
import { getProblemStatementTrackIndex } from '@/lib/problem-statements';
import { SITE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

const JOURNAL_CATEGORY_SLUGS = [
  'engineering',
  'artificial-intelligence',
  'web3',
  'hardware',
  'community',
  'research',
  'opinions',
];

const EXPLORE_SLUGS = [
  'artificial-intelligence',
  'web3',
  'iot',
  'robotics',
  'cloud',
  'cybersecurity',
  'open-source',
  'quantum',
];

const INNOVATION_SLUGS = [
  'labs',
  'research',
  'open-source',
  'experiments',
  'challenges',
  'startups',
  'collaborate',
];

const OPPORTUNITY_SLUGS = [
  'internships',
  'hackathons',
  'grants',
  'fellowships',
  'bounties',
  'open-source',
  'research',
  'mentorship',
];

const PARTNER_SLUGS = [
  'why-hydbuilders',
  'corporate',
  'technology',
  'sponsorship',
  'developer-relations',
  'universities',
  'startups',
  'cloud-and-api-credits',
  'impact-and-reporting',
];

const RESOURCE_SLUGS = [
  'ai-tools',
  'web3-tools',
  'hardware-tools',
  'starter-kits',
  'career-guides',
  'recommended-reading',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  const now = new Date();

  const highPriorityRoutes = [
    '',
    '/about',
    '/explore',
    '/technologies',
    '/events',
    '/community',
    '/innovation',
    '/projects',
    '/partners',
    '/resources',
    '/resources/problem-statements',
    '/resources/learning-paths',
    '/resources/technical-glossary',
    '/resources/developer-tools',
    '/opportunities',
    '/journal',
    '/faq',
  ];

  const standardStaticRoutes = [
    '/community/join',
    '/community/volunteers',
    '/community/speakers',
    '/projects/submit',
    '/partners/request-proposal',
    '/partners/enquiry',
    '/media',
    '/media/press-kit',
    '/media/brand-assets',
    '/media/gallery',
    '/media/announcements',
    '/contact',
    '/support',
    '/community-guidelines',
    '/event-guidelines',
  ];

  const legalRoutes = [
    '/privacy',
    '/terms',
    '/code-of-conduct',
    '/cookie-policy',
    '/accessibility',
    '/responsible-disclosure',
  ];

  const trackRoutes = getProblemStatementTrackIndex().map(
    (t) => `/resources/problem-statements/${t.slug}`,
  );

  const dynamicRoutes = [
    ...(technologies as { slug: string }[]).map((t) => `/technologies/${t.slug}`),
    ...JOURNAL_CATEGORY_SLUGS.map((s) => `/journal/${s}`),
    ...JOURNAL_ARTICLES.map((a) => `/journal/${a.slug}`),
    ...Object.keys(ABOUT_SUBPAGES).map((s) => `/about/${s}`),
    ...Object.keys(EVENT_FORMAT_PAGES).map((s) => `/events/${s}`),
    ...Object.keys(COMMUNITY_PROGRAMMES).map((s) => `/community/${s}`),
    ...EXPLORE_SLUGS.map((s) => `/explore/${s}`),
    ...INNOVATION_SLUGS.map((s) => `/innovation/${s}`),
    ...OPPORTUNITY_SLUGS.map((s) => `/opportunities/${s}`),
    ...PARTNER_SLUGS.map((s) => `/partners/${s}`),
    ...RESOURCE_SLUGS.map((s) => `/resources/${s}`),
    ...trackRoutes,
  ];

  const toEntry = (
    route: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'],
  ): MetadataRoute.Sitemap[number] => ({
    url: route === '' ? `${base}/` : `${base}${route}/`,
    lastModified: now,
    changeFrequency,
    priority,
  });

  const entries = [
    ...highPriorityRoutes.map((r) => toEntry(r, r === '' ? 1.0 : 0.9, 'weekly')),
    ...standardStaticRoutes.map((r) => toEntry(r, 0.7, 'monthly')),
    ...dynamicRoutes.map((r) => toEntry(r, 0.8, 'weekly')),
    ...legalRoutes.map((r) => toEntry(r, 0.4, 'yearly')),
  ];

  // Deduplicate while preserving first (highest-priority) entry
  const seen = new Set<string>();
  return entries.filter((entry) => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}
