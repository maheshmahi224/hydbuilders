import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import { LEARNING_PATHS } from '@/data/learning-paths';

export const metadata: Metadata = {
  title: 'Learning Pathways — Knowledge Centre',
  description:
    '10 structured engineering learning pathways covering AI, GenAI, AI Agents, Blockchain, Smart Contracts, IoT, Embedded, Robotics, Cloud, and Open Source.',
};

export default function LearningPathsPage() {
  return (
    <main className="bg-black">
      <section className="border-b border-[#292d22] bg-[#080a05] py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="eyebrow">
            <span className="dot" />
            RESOURCES / LEARNING PATHWAYS
          </div>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(34px,4.2vw,58px)] font-medium leading-[1.08] tracking-[-0.035em] text-[#f4f4ef]">
            Ten structured pathways from fundamentals to practice.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-[1.8] text-[#adb2a4]">
            Each pathway outlines prerequisites, core concepts, a four-stage
            learning sequence, hands-on exercises, common mistakes, and
            authoritative documentation.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] space-y-12 px-[5%]">
          {LEARNING_PATHS.map((lp, idx) => (
            <article
              key={lp.slug}
              id={lp.slug}
              className="scroll-mt-28 border border-[#292d22] bg-black p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#292d22] pb-4">
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#d8ff00]">
                    PATH {String(idx + 1).padStart(2, '0')} / {lp.category}
                  </span>
                  <h2 className="font-display mt-1 text-2xl font-medium text-[#f4f4ef] sm:text-3xl">
                    {lp.title}
                  </h2>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="border border-[#292d22] bg-[#080a05] px-3 py-1 text-[#334155]">
                    {lp.level}
                  </span>
                  <span className="font-mono-tech text-[#a2a59b]">
                    {lp.estimatedHours}
                  </span>
                </div>
              </div>

              <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-[#adb2a4]">
                {lp.introduction}
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-4">
                {lp.sequence.map((s) => (
                  <div
                    key={s.step}
                    className="border border-[#292d22] bg-[#080a05] p-4"
                  >
                    <span className="font-mono-tech text-[10px] text-[#d8ff00]">
                      STEP {s.step}
                    </span>
                    <h3 className="font-display mt-1 text-base font-medium text-[#f4f4ef]">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#adb2a4]">
                      {s.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-6 border-t border-[#292d22] pt-6 md:grid-cols-3">
                <div>
                  <h3 className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#545f78]">
                    Prerequisites
                  </h3>
                  <ul className="mt-2 space-y-1 text-xs text-[#334155]">
                    {lp.prerequisites.map((p) => (
                      <li key={p}>• {p}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#545f78]">
                    Practical Exercises &amp; Project
                  </h3>
                  <ul className="mt-2 space-y-1 text-xs text-[#334155]">
                    {lp.exercises.map((ex) => (
                      <li key={ex}>• {ex}</li>
                    ))}
                    {lp.suggestedProjects.map((proj) => (
                      <li key={proj} className="font-medium text-[#f4f4ef]">
                        Build: {proj}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#545f78]">
                    Common Pitfalls
                  </h3>
                  <ul className="mt-2 space-y-1 text-xs text-[#a2a59b]">
                    {lp.commonMistakes.map((m) => (
                      <li key={m}>• {m}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#292d22] pt-4">
                <div className="flex flex-wrap gap-4 text-xs">
                  {lp.documentation.map((doc) => (
                    <a
                      key={doc.url}
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#d8ff00] underline underline-offset-4"
                    >
                      {doc.label}
                      <ArrowUpRight size={12} />
                    </a>
                  ))}
                </div>
                <Link
                  href={lp.technologyRoute}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#f4f4ef] hover:text-[#d8ff00]"
                >
                  Open Technology Hub
                  <ArrowUpRight size={13} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
