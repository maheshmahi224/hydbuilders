import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getAllProblemStatements } from '@/lib/problem-statements';
import { ProblemStatementsDirectory } from '@/components/resources/problem-statements-directory';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Problem Statements Bank — AI, Web3 & More',
  description:
    'Static directory of 5,999 hackathon problem statements across AI (15 tracks) and Web3/RPC (12 chains) with full details, stacks, deliverables, and judging criteria.',
};

export default function ProblemStatementsPage() {
  const items = getAllProblemStatements();
  const aiCount = items.filter((i) => i.domain === 'AI').length;
  const web3Count = items.filter((i) => i.domain === 'Web3').length;
  const trackCount = new Set(items.map((i) => i.track)).size;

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
            AI, Web3 &amp; Multi-Domain Problem Statements
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-[1.8] text-[#adb2a4]">
            Choose a domain below to browse {items.length.toLocaleString()} structured
            build prompts across AI, Robotics/IoT, Healthcare, Fintech, Cybersecurity,
            Climate/Agri, Civic India, and Web3/RPC.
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
            <div className="border border-[#292d22] bg-black p-4">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#7a826f]">
                Tracks &amp; Chains
              </div>
              <div className="font-display mt-1 text-2xl font-medium text-[#f4f4ef]">
                {trackCount}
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
