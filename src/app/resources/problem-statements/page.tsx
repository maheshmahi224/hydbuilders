import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getAllProblemStatements } from '@/lib/problem-statements';
import { ProblemStatementsDirectory } from '@/components/resources/problem-statements-directory';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: '999 Web3 & RPC Problem Statements',
  description:
    'Static directory of 999 Web3 and RPC hackathon problem statements across Starter, Intermediate, and Moderate-Hard packs on 12 chains.',
};

export default function ProblemStatementsPage() {
  const items = getAllProblemStatements();
  const starterCount = items.filter((i) => i.pack === 'Starter').length;
  const intermediateCount = items.filter((i) => i.pack === 'Intermediate').length;
  const hardCount = items.filter((i) => i.pack === 'Moderate-Hard').length;

  return (
    <main className="bg-black text-[#f4f4ef]">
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
            999 Web3 &amp; RPC Problem Statements
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-[1.8] text-[#adb2a4]">
            Browse all {items.length} structured build prompts across 12 chains.
            Every card includes the full problem statement, target users, required
            RPC features, expected deliverables, and judging criteria.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="border border-[#292d22] bg-black p-4">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#7a826f]">
                Total Prompts
              </div>
              <div className="font-display mt-1 text-2xl font-medium text-[#d8ff00]">
                {items.length}
              </div>
            </div>
            <div className="border border-[#292d22] bg-black p-4">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#7a826f]">
                Starter
              </div>
              <div className="font-display mt-1 text-2xl font-medium text-[#f4f4ef]">
                {starterCount}
              </div>
            </div>
            <div className="border border-[#292d22] bg-black p-4">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#7a826f]">
                Intermediate
              </div>
              <div className="font-display mt-1 text-2xl font-medium text-[#f4f4ef]">
                {intermediateCount}
              </div>
            </div>
            <div className="border border-[#292d22] bg-black p-4">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#7a826f]">
                Moderate-Hard
              </div>
              <div className="font-display mt-1 text-2xl font-medium text-[#f4f4ef]">
                {hardCount}
              </div>
            </div>
          </div>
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
