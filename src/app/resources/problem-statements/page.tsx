import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import {
  getAllProblemStatements,
  getProblemStatementTrackIndex,
} from '@/lib/problem-statements';
import { ProblemStatementsDirectory } from '@/components/resources/problem-statements-directory';
import { canonicalUrl } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: '15,999 Problem Statements — AI, Web3 & 25+ Domains',
  description:
    'Static directory of 15,999 hackathon problem statements across 25 domains, AI tracks, and Web3/RPC chains with full details, GitHub repos, stacks, and judging criteria.',
  alternates: {
    canonical: canonicalUrl('/resources/problem-statements'),
  },
};

export default function ProblemStatementsPage() {
  const items = getAllProblemStatements();
  const tracks = getProblemStatementTrackIndex();
  const multiCount = items.filter((i) => i.domain === 'Multi-Domain').length;
  const aiCount = items.filter((i) => i.domain === 'AI').length;
  const web3Count = items.filter((i) => i.domain === 'Web3').length;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'HydBuilders Problem Statements Bank',
    description:
      '15,999 static hackathon problem statements across 25 domains, AI tracks, and Web3/RPC chains.',
    url: canonicalUrl('/resources/problem-statements'),
    numberOfItems: items.length,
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
            href="/resources"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#adb2a4] transition-colors hover:text-[#d8ff00]"
          >
            <ArrowLeft size={14} />
            Back to Knowledge &amp; Resources
          </Link>

          <div className="eyebrow mt-6">
            <span className="dot" />
            KNOWLEDGE CENTRE // PROBLEM STATEMENTS
          </div>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(34px,4.5vw,60px)] font-medium leading-[1.06] tracking-[-0.04em] text-[#f4f4ef]">
            15,999+ Multi-Domain, AI &amp; Web3 Problem Statements
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-[1.8] text-[#adb2a4]">
            Choose a domain below to browse {items.length.toLocaleString()} structured
            build prompts across 25+ technology domains — including Agentic AI, Voice AI,
            Robotics/IoT, Healthcare, Fintech, Cybersecurity, Agri Climate, Cloud DevOps,
            Open Source, and Web3/RPC.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="border border-[#292d22] bg-black p-4">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#7a826f]">
                Total Prompts
              </div>
              <div className="font-display mt-1 text-2xl font-medium text-[#d8ff00]">
                {items.length.toLocaleString()}
              </div>
            </div>
            <div className="border border-[#292d22] bg-black p-4">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#7a826f]">
                25 Domains 10K
              </div>
              <div className="font-display mt-1 text-2xl font-medium text-[#f4f4ef]">
                {multiCount.toLocaleString()}
              </div>
            </div>
            <div className="border border-[#292d22] bg-black p-4">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#7a826f]">
                AI &amp; Applied
              </div>
              <div className="font-display mt-1 text-2xl font-medium text-[#f4f4ef]">
                {aiCount.toLocaleString()}
              </div>
            </div>
            <div className="border border-[#292d22] bg-black p-4">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#7a826f]">
                Web3 &amp; RPC
              </div>
              <div className="font-display mt-1 text-2xl font-medium text-[#f4f4ef]">
                {web3Count.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="mb-8 border border-[#292d22] bg-[#080a05] p-5">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#7a826f]">
              Dedicated Domain &amp; Chain Pages ({tracks.length})
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {tracks.map((t) => (
                <Link
                  key={t.slug}
                  href={`/resources/problem-statements/${t.slug}`}
                  className="border border-[#292d22] bg-black px-3 py-1.5 font-mono text-[11px] text-[#adb2a4] transition-colors hover:border-[#d8ff00] hover:text-[#d8ff00]"
                >
                  {t.track} ({t.count})
                </Link>
              ))}
            </div>
          </div>

          <ProblemStatementsDirectory items={items} />
        </div>
      </section>
    </main>
  );
}
