import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { technologies } from '../../../content/technologies.mjs';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Technologies — Knowledge & Frontiers',
  description:
    'Explore 18 comprehensive technology hubs across AI, Web3, IoT, Robotics, Cloud, Cybersecurity, Open Source, Quantum, and Spatial Computing.',
};

type TechItem = {
  slug: string;
  name: string;
  headline: string;
  family: string;
  intro: string;
};

export default function TechnologiesHubPage() {
  const entries = technologies as TechItem[];
  const families = Array.from(new Set(entries.map((e) => e.family)));

  return (
    <main className="bg-black">
      <section className="border-b border-[#292d22] bg-[#080a05] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="eyebrow">
            <span className="dot" />
            TECHNOLOGY ECOSYSTEM
          </div>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(36px,4.5vw,64px)] font-medium leading-[1.06] tracking-[-0.04em] text-[#f4f4ef]">
            One community. Infinite possibilities.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.8] text-[#adb2a4]">
            Each technology vertical below is built as an independent knowledge
            hub—covering architectural foundations, core concepts, practical
            tooling, beginner-to-advanced roadmaps, and responsible engineering.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] space-y-16 px-[5%]">
          {families.map((family) => {
            const group = entries.filter((e) => e.family === family);
            return (
              <div key={family}>
                <div className="mb-6 flex items-center justify-between border-b border-[#292d22] pb-3">
                  <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#f4f4ef]">
                    {family}
                  </h2>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#a2a59b]">
                    {group.length} verticals
                  </span>
                </div>

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {group.map((t) => (
                    <Link
                      key={t.slug}
                      href={`/technologies/${t.slug}`}
                      className="group flex flex-col justify-between border border-[#292d22] bg-black p-6 transition-colors hover:border-[#d8ff00] hover:bg-[#111507]/40"
                    >
                      <div>
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#d8ff00]">
                          {t.family}
                        </span>
                        <h3 className="font-display mt-2 flex items-center justify-between text-xl font-medium text-[#f4f4ef] group-hover:text-[#d8ff00]">
                          <span>{t.name}</span>
                          <ArrowUpRight size={17} />
                        </h3>
                        <p className="mt-2 text-xs font-medium text-[#334155]">
                          {t.headline}
                        </p>
                        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#a2a59b]">
                          {t.intro}
                        </p>
                      </div>
                      <span className="font-mono-tech mt-6 text-[11px] uppercase tracking-[0.1em] text-[#f4f4ef] group-hover:text-[#d8ff00]">
                        Open Knowledge Hub →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
