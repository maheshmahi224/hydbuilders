import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About HydBuilders',
  description:
    'A community built around possibility. Learn about HydBuilders’ mission, vision, values, Hyderabad roots, and organising philosophy.',
};

const ABOUT_LINKS = [
  { label: 'Our Story', href: '/about/our-story', desc: 'Closing the gap between theory and practical building.' },
  { label: 'Mission & Vision', href: '/about/mission-and-vision', desc: 'Five pillars for accessible technical capability.' },
  { label: 'Our Philosophy', href: '/about/our-philosophy', desc: 'Seven principles guiding every activity.' },
  { label: 'Our Values', href: '/about/our-values', desc: 'Intellectual honesty, rigour, and inclusivity.' },
  { label: 'Hyderabad Roots', href: '/about/hyderabad', desc: 'Connecting historic craft and modern engineering.' },
  { label: 'Roadmap', href: '/about/roadmap', desc: 'Six-phase plan from foundation to labs.' },
  { label: 'Organising Team', href: '/about/leadership', desc: 'Stewardship model and how to get involved.' },
  { label: 'Governance & Transparency', href: '/about/governance', desc: 'Editorial independence and honest reporting.' },
];

export default function AboutPage() {
  return (
    <main className="bg-black">
      <section className="border-b border-[#292d22] bg-[#080a05] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="eyebrow">
            <span className="dot" />
            ABOUT HYDBUILDERS
          </div>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(38px,4.8vw,68px)] font-medium leading-[1.06] tracking-[-0.04em] text-[#f4f4ef]">
            A community built around possibility.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-[1.85] text-[#adb2a4] sm:text-lg">
            HydBuilders is an independent technology community headquartered in
            Hyderabad, Telangana. We bring together students, developers,
            engineers, researchers, founders, and global technology partners
            around a shared belief: meaningful innovation happens when curious
            people have access to knowledge, tools, and each other.
          </p>
        </div>
      </section>

      <section className="border-b border-[#292d22] py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-[5%] lg:grid-cols-2">
          <div className="border border-[#292d22] bg-[#111507]/60 p-8">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#d8ff00]">
              MISSION
            </span>
            <h2 className="font-display mt-3 text-2xl font-medium text-[#f4f4ef]">
              Accessible knowledge through practical collaboration.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.8] text-[#adb2a4]">
              To make emerging technologies, practical knowledge and meaningful
              opportunities more accessible through community-driven learning,
              experimentation and collaboration.
            </p>
          </div>

          <div className="border border-[#292d22] bg-black p-8 text-white">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#c4b5fd]">
              VISION
            </span>
            <h2 className="font-display mt-3 text-2xl font-medium">
              A globally connected Hyderabad ecosystem.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.8] text-[#cbd5e1]">
              To help establish Hyderabad as a globally connected ecosystem
              where ambitious builders can explore, create and contribute to
              the future of technology.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#292d22] py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <h2 className="font-display text-3xl font-medium tracking-[-0.03em] text-[#f4f4ef]">
            Explore the organisation
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {ABOUT_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group border border-[#292d22] bg-black p-6 transition-colors hover:border-[#d8ff00] hover:bg-[#111507]/40"
              >
                <h3 className="font-display flex items-center justify-between text-lg font-medium text-[#f4f4ef] group-hover:text-[#d8ff00]">
                  <span>{item.label}</span>
                  <ArrowUpRight size={16} />
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#a2a59b]">
                  {item.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 px-[5%] lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-2xl font-medium text-[#f4f4ef]">
              Ready to build with us?
            </h2>
            <p className="mt-1 text-sm text-[#adb2a4]">
              Apply for membership or reach out to collaborate on workshops and events.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/community/join" className="btn-primary">
              Become a Builder
              <ArrowUpRight size={15} />
            </Link>
            <Link href="/contact" className="btn-secondary">
              Contact Team
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
