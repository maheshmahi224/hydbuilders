import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import {
  getAllProblemStatements,
  getProblemStatementTrackIndex,
  slugifyTrack,
} from '@/lib/problem-statements';
import { ProblemStatementsDirectory } from '@/components/resources/problem-statements-directory';
import { canonicalUrl } from '@/lib/seo';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return getProblemStatementTrackIndex().map((entry) => ({
    slug: entry.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getProblemStatementTrackIndex().find((t) => t.slug === slug);
  if (!entry) {
    return { title: 'Problem Statements' };
  }

  const title = `${entry.track} Hackathon Problem Statements (${entry.count})`;
  const description = `Explore ${entry.count} ${entry.track} hackathon problem statements and build prompts with difficulty levels, stacks, GitHub reference repos, and judging criteria.`;

  return {
    title,
    description,
    keywords: [
      `${entry.track} hackathon problem statements`,
      `${entry.track} project ideas`,
      `${entry.track} build prompts`,
      'HydBuilders problem statements',
      'Hyderabad tech hackathon ideas',
    ],
    alternates: {
      canonical: canonicalUrl(`/resources/problem-statements/${entry.slug}`),
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl(`/resources/problem-statements/${entry.slug}`),
      type: 'website',
    },
  };
}

export default async function ProblemStatementTrackPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tracks = getProblemStatementTrackIndex();
  const entry = tracks.find((t) => t.slug === slug);
  if (!entry) notFound();

  const items = getAllProblemStatements().filter(
    (item) => slugifyTrack(item.track) === slug,
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${entry.track} Problem Statements`,
    description: `${items.length} structured hackathon problem statements for ${entry.track}.`,
    url: canonicalUrl(`/resources/problem-statements/${entry.slug}`),
    numberOfItems: items.length,
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Resources', item: canonicalUrl('/resources') },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Problem Statements',
          item: canonicalUrl('/resources/problem-statements'),
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: entry.track,
          item: canonicalUrl(`/resources/problem-statements/${entry.slug}`),
        },
      ],
    },
  };

  return (
    <main className="bg-black text-[#f4f4ef]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="border-b border-[#292d22] bg-[#080a05] py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <Link
            href="/resources/problem-statements"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#adb2a4] transition-colors hover:text-[#d8ff00]"
          >
            <ArrowLeft size={14} />
            All 15,999 Problem Statements
          </Link>

          <div className="eyebrow mt-6">
            <span className="dot" />
            DOMAIN TRACK // {entry.track.toUpperCase()}
          </div>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(34px,4.5vw,58px)] font-medium leading-[1.06] tracking-[-0.04em] text-[#f4f4ef]">
            {entry.track} Problem Statements ({items.length})
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-[1.8] text-[#adb2a4]">
            Browse all {items.length.toLocaleString()} {entry.track} build prompts
            across Starter, Intermediate, and Moderate-Hard difficulty levels.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <ProblemStatementsDirectory items={items} />
        </div>
      </section>
    </main>
  );
}
