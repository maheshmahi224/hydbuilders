import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Knowledge & Resources Centre',
  description:
    'Structured learning pathways, 100+ technical glossary terms, developer tools directory, starter kits, and career guides.',
};

const RESOURCE_SECTIONS = [
  {
    title: 'Problem Statements (25+ Domains)',
    href: '/resources/problem-statements',
    description:
      '15,999 static hackathon & build prompts across 25 domains, AI tracks, and Web3/RPC chains with GitHub repos, stacks, deliverables, and judging criteria.',
  },
  {
    title: 'Learning Pathways',
    href: '/resources/learning-paths',
    description:
      '10 structured, sequence-driven roadmaps covering AI, GenAI, AI Agents, Blockchain, Smart Contracts, IoT, Embedded, Robotics, Cloud, and Open Source.',
  },
  {
    title: 'Technical Glossary',
    href: '/resources/technical-glossary',
    description:
      '100+ accurate definitions with plain-language explanations, technical precision, and practical examples.',
  },
  {
    title: 'Developer Tools Directory',
    href: '/resources/developer-tools',
    description:
      'Categorised directory explaining what each tool does, where it fits in an architecture, and its trade-offs.',
  },
  {
    title: 'AI Tools & Frameworks',
    href: '/resources/ai-tools',
    description: 'Curated overview of inference APIs, training libraries, and agent protocols.',
  },
  {
    title: 'Web3 Infrastructure & Tools',
    href: '/resources/web3-tools',
    description: 'Type-safe RPC libraries, testing toolchains, and content-addressed storage.',
  },
  {
    title: 'Hardware & Robotics Tools',
    href: '/resources/hardware-tools',
    description: 'Embedded SDKs, firmware build systems, PCB CAD, and robotics simulation.',
  },
  {
    title: 'Starter Kits & Blueprints',
    href: '/resources/starter-kits',
    description: 'Reference project structures and checklists for reliable engineering.',
  },
  {
    title: 'Career & Practice Guides',
    href: '/resources/career-guides',
    description: 'Practical advice on portfolios, technical writing, and engineering interviews.',
  },
  {
    title: 'Recommended Reading',
    href: '/resources/recommended-reading',
    description: 'Authoritative books, specifications, and foundational papers.',
  },
];

export default function ResourcesPage() {
  return (
    <main className="bg-black">
      <section className="border-b border-[#292d22] bg-[#080a05] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="eyebrow">
            <span className="dot" />
            KNOWLEDGE &amp; RESOURCES
          </div>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(36px,4.5vw,62px)] font-medium leading-[1.08] tracking-[-0.04em] text-[#f4f4ef]">
            Structured knowledge for serious builders.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.8] text-[#adb2a4]">
            Move past fragmented tutorials. Explore verified learning sequences,
            architectural tool directories, and clear technical terminology.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-5 px-[5%] md:grid-cols-2 lg:grid-cols-3">
          {RESOURCE_SECTIONS.map((item, idx) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col justify-between border border-[#292d22] bg-black p-7 transition-colors hover:border-[#d8ff00] hover:bg-[#111507]/40"
            >
              <div>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#d8ff00]">
                  {String(idx + 1).padStart(2, '0')} / RESOURCE
                </span>
                <h2 className="font-display mt-2 flex items-center justify-between text-xl font-medium text-[#f4f4ef] group-hover:text-[#d8ff00]">
                  <span>{item.title}</span>
                  <ArrowUpRight size={17} />
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#adb2a4]">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
