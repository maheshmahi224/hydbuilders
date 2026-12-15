import { notFound } from 'next/navigation';
import TechnologyDetailPage from '@/app/technologies/[slug]/page';

const EXPLORE_TO_TECH_SLUG: Record<string, string> = {
  'artificial-intelligence': 'artificial-intelligence',
  web3: 'web3',
  iot: 'internet-of-things',
  robotics: 'robotics',
  'open-source': 'open-source',
  cloud: 'cloud-computing',
  cybersecurity: 'cybersecurity',
  'emerging-technologies': 'emerging-technologies',
};

export function generateStaticParams() {
  return Object.keys(EXPLORE_TO_TECH_SLUG).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mapped = EXPLORE_TO_TECH_SLUG[slug];
  if (!mapped) return { title: 'Explore' };
  const label = slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    title: `${label} — Explore HydBuilders`,
    description: `Explore ${label} fundamentals, architecture, tools, and learning roadmaps on HydBuilders.`,
  };
}

export default async function ExploreCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mapped = EXPLORE_TO_TECH_SLUG[slug];
  if (!mapped) notFound();
  return <TechnologyDetailPage params={Promise.resolve({ slug: mapped })} />;
}
