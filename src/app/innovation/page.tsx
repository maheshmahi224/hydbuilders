import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'HydBuilders Labs & Innovation',
  description:
    'A proposed framework for community-driven technical exploration across AI, decentralised infrastructure, intelligent hardware, robotics, and open source.',
};

const INNOVATION_AREAS = [
  { label: 'HydBuilders Labs', href: '/innovation/labs', badge: 'Proposed', desc: 'Framework for community-driven technical exploration.' },
  { label: 'Research Themes', href: '/innovation/research', desc: 'Interdisciplinary problem statements and open questions.' },
  { label: 'Open-Source Initiatives', href: '/innovation/open-source', desc: 'Shared developer tools and public-good repositories.' },
  { label: 'Experiments', href: '/innovation/experiments', desc: 'Early prototypes and honest technical notes.' },
  { label: 'Innovation Challenges', href: '/innovation/challenges', desc: 'Focused engineering problems for sprints and hackathons.' },
  { label: 'Startups', href: '/innovation/startups', desc: 'Technical validation and peer feedback for early teams.' },
  { label: 'Project Showcase', href: '/innovation/project-showcase', desc: 'Browse submitted community builds and prototypes.' },
  { label: 'Submit a Project', href: '/innovation/submit-project', desc: 'Share your work and find collaborators.' },
  { label: 'Collaborate', href: '/innovation/collaborate', desc: 'Propose a joint research or lab initiative.' },
];

export default function InnovationPage() {
  return (
    <main className="bg-black">
      <section className="border-b border-[#292d22] bg-[#080a05] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="flex flex-wrap items-center gap-3">
            <div className="eyebrow">
              <span className="dot" />
              INNOVATION &amp; RESEARCH
            </div>
            <span className="font-mono-tech border border-[#d9d2ec] bg-[#111507] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#d8ff00]">
              Proposed Framework
            </span>
          </div>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(36px,4.5vw,62px)] font-medium leading-[1.08] tracking-[-0.04em] text-[#f4f4ef]">
            A space for questions that deserve experiments.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.8] text-[#adb2a4]">
            HydBuilders Labs is a proposed framework for community-driven
            technical exploration—spanning experimental AI, agentic systems,
            decentralised infrastructure, embedded hardware, robotics, and
            accessible technology.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects/submit" className="btn-primary">
              Submit a Project
              <ArrowUpRight size={15} />
            </Link>
            <Link href="/innovation/collaborate" className="btn-secondary">
              Propose a Collaboration
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-5 px-[5%] md:grid-cols-2 lg:grid-cols-3">
          {INNOVATION_AREAS.map((area) => (
            <Link
              key={area.href}
              href={area.href}
              className="group border border-[#292d22] bg-black p-6 transition-colors hover:border-[#d8ff00] hover:bg-[#111507]/40"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xl font-medium text-[#f4f4ef] group-hover:text-[#d8ff00]">
                  {area.label}
                </h2>
                {area.badge ? (
                  <span className="font-mono-tech border border-[#d9d2ec] bg-[#111507] px-1.5 py-0.5 text-[9px] uppercase text-[#d8ff00]">
                    {area.badge}
                  </span>
                ) : (
                  <ArrowUpRight size={16} className="text-[#d8ff00]" />
                )}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#adb2a4]">
                {area.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
