import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { COMMUNITY_PROGRAMMES } from '@/data/community-pages';

export function generateStaticParams() {
  return Object.keys(COMMUNITY_PROGRAMMES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = COMMUNITY_PROGRAMMES[slug];
  return {
    title: page ? `${page.headline} — Community` : 'Community',
    description: page?.subtitle,
  };
}

export default async function CommunityProgrammePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = COMMUNITY_PROGRAMMES[slug];
  if (!page) notFound();

  return (
    <main className="bg-black">
      <section className="border-b border-[#292d22] bg-[#080a05] py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="flex flex-wrap items-center gap-3">
            <div className="eyebrow">
              <span className="dot" />
              {page.eyebrow}
            </div>
            {page.badge && (
              <span className="font-mono-tech border border-[#d9d2ec] bg-[#111507] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#d8ff00]">
                {page.badge}
              </span>
            )}
          </div>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(34px,4.2vw,58px)] font-medium leading-[1.08] tracking-[-0.035em] text-[#f4f4ef]">
            {page.headline}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-[1.8] text-[#adb2a4]">
            {page.subtitle}
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] space-y-12 px-[5%]">
          <div className="max-w-3xl space-y-4">
            {page.overview.map((p, i) => (
              <p key={i} className="text-[15.5px] leading-[1.85] text-[#adb2a4]">
                {p}
              </p>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {page.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="border border-[#292d22] bg-[#080a05] p-6"
              >
                <h2 className="font-display text-lg font-medium text-[#f4f4ef]">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#adb2a4]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col justify-between gap-6 border border-[#d9d2ec] bg-[#111507] p-7 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-xl font-medium text-[#f4f4ef]">
                How to participate
              </h2>
              <p className="mt-1 text-sm text-[#adb2a4]">
                {page.howToParticipate}
              </p>
            </div>
            <Link href="/community/join" className="btn-primary shrink-0">
              Apply for Membership
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
