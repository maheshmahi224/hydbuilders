import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import { COMMUNITY_PROGRAMMES } from '@/data/community-pages';

export const metadata: Metadata = {
  title: 'Community Ecosystem',
  description:
    'Different minds. Shared curiosity. Explore HydBuilders programmes for students, developers, founders, researchers, mentors, volunteers, and speakers.',
};

export default function CommunityPage() {
  const programmes = Object.values(COMMUNITY_PROGRAMMES);

  return (
    <main className="bg-black">
      <section className="border-b border-[#292d22] bg-[#111507]/60 py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="eyebrow">
            <span className="dot" />
            COMMUNITY ECOSYSTEM
          </div>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(36px,4.5vw,62px)] font-medium leading-[1.08] tracking-[-0.04em] text-[#f4f4ef]">
            Different minds. Shared curiosity.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.8] text-[#adb2a4]">
            Innovation rarely happens alone. Find the peers, mentors, and
            collaborators who challenge your thinking and help turn raw ideas
            into real systems.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/community/join" className="btn-primary">
              Become a Builder
              <ArrowUpRight size={15} />
            </Link>
            <Link href="/community/volunteers" className="btn-secondary">
              Volunteer
            </Link>
            <Link href="/community/speakers" className="btn-secondary">
              Become a Speaker
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-5 px-[5%] md:grid-cols-2 lg:grid-cols-3">
          {programmes.map((p) => (
            <Link
              key={p.slug}
              href={`/community/${p.slug}`}
              className="group flex flex-col justify-between border border-[#292d22] bg-black p-6 transition-colors hover:border-[#d8ff00] hover:bg-[#111507]/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#d8ff00]">
                    {p.eyebrow}
                  </span>
                  {p.badge && (
                    <span className="font-mono-tech border border-[#d9d2ec] bg-[#111507] px-1.5 py-0.5 text-[9px] uppercase text-[#d8ff00]">
                      {p.badge}
                    </span>
                  )}
                </div>
                <h2 className="font-display mt-3 flex items-center justify-between text-xl font-medium text-[#f4f4ef] group-hover:text-[#d8ff00]">
                  <span className="capitalize">{p.slug.replace(/-/g, ' ')}</span>
                  <ArrowUpRight size={16} />
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#adb2a4]">
                  {p.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
