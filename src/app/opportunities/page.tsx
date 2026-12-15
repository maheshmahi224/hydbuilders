import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Opportunities Board',
  description:
    'Explore internships, hackathons, grants, technology credits, fellowships, open-source calls, and startup programmes.',
};

const OPPORTUNITY_CATEGORIES = [
  { slug: 'internships', title: 'Internships', desc: 'Engineering and research internships shared by verified ecosystem partners.' },
  { slug: 'hackathons', title: 'Hackathons', desc: 'Regional and global build sprints across AI, Web3, IoT, and robotics.' },
  { slug: 'grants', title: 'Grants', desc: 'Open-source and public-good development grants.' },
  { slug: 'technology-credits', title: 'Technology Credits', desc: 'Cloud, inference, and sandbox credits when confirmed with providers.' },
  { slug: 'fellowships', title: 'Fellowships', desc: 'Structured research and open-source fellowships.' },
  { slug: 'open-source', title: 'Open-Source Calls', desc: 'Maintainer-curated issues and contribution sprints.' },
  { slug: 'startup-programmes', title: 'Startup Programmes', desc: 'Technical acceleration and developer programmes.' },
  { slug: 'submit', title: 'Submit an Opportunity', desc: 'Share a verified opportunity with the HydBuilders community.' },
];

export default function OpportunitiesPage() {
  return (
    <main className="bg-black">
      <section className="border-b border-[#292d22] bg-[#080a05] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="eyebrow">
            <span className="dot" />
            OPPORTUNITIES BOARD
          </div>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(36px,4.5vw,62px)] font-medium leading-[1.08] tracking-[-0.04em] text-[#f4f4ef]">
            Verified opportunities for curious builders.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.8] text-[#adb2a4]">
            We publish only verified, active opportunities with clear
            eligibility criteria and direct application links. No expired
            listings or unconfirmed credit claims.
          </p>
        </div>
      </section>

      <section className="border-b border-[#292d22] py-12">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="border border-[#292d22] bg-[#080a05] p-8 text-center">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#d8ff00]">
              LIVE BOARD // NO ACTIVE LISTINGS YET
            </span>
            <h2 className="font-display mt-3 text-2xl font-medium text-[#f4f4ef]">
              Verified opportunities will appear here as they are confirmed.
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#adb2a4]">
              Organisations and partners can submit internships, fellowships, or
              open-source calls for review.
            </p>
            <Link href="/opportunities/submit" className="btn-primary mt-5">
              Submit an Opportunity
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-[1440px] gap-4 px-[5%] md:grid-cols-2 lg:grid-cols-4">
          {OPPORTUNITY_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/opportunities/${cat.slug}`}
              className="group border border-[#292d22] bg-black p-6 transition-colors hover:border-[#d8ff00] hover:bg-[#111507]/40"
            >
              <h3 className="font-display flex items-center justify-between text-lg font-medium text-[#f4f4ef] group-hover:text-[#d8ff00]">
                <span>{cat.title}</span>
                <ArrowUpRight size={15} />
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#a2a59b]">
                {cat.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
