import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ABOUT_SUBPAGES } from '@/data/about-pages';

export function generateStaticParams() {
  return Object.keys(ABOUT_SUBPAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = ABOUT_SUBPAGES[slug];
  return {
    title: page ? `${page.title} — About` : 'About HydBuilders',
    description: page?.subtitle,
  };
}

export default async function AboutSubpageView({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = ABOUT_SUBPAGES[slug];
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
            {page.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-[1.8] text-[#adb2a4]">
            {page.subtitle}
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-[5%] lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            {page.sections.map((sec) => (
              <div key={sec.id} id={sec.id} className="border-b border-[#292d22] pb-8">
                <h2 className="font-display text-2xl font-medium text-[#f4f4ef]">
                  {sec.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {sec.paragraphs.map((p, i) => (
                    <p key={i} className="text-[15.5px] leading-[1.85] text-[#adb2a4]">
                      {p}
                    </p>
                  ))}
                </div>
                {sec.highlights && (
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {sec.highlights.map((h) => (
                      <div
                        key={h.label}
                        className="border border-[#292d22] bg-[#080a05] p-4"
                      >
                        <h3 className="font-display text-sm font-medium text-[#f4f4ef]">
                          {h.label}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#adb2a4]">
                          {h.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <div className="border border-[#292d22] bg-black p-6">
                <p className="font-mono-tech mb-3 text-[10px] uppercase tracking-[0.14em] text-[#545f78]">
                  RELATED PAGES
                </p>
                <ul className="divide-y divide-[#e7e9f0]">
                  {page.related.map((r) => (
                    <li key={r.href}>
                      <Link
                        href={r.href}
                        className="flex items-center justify-between py-2.5 text-xs font-medium text-[#f4f4ef] hover:text-[#d8ff00]"
                      >
                        <span>{r.label}</span>
                        <ArrowUpRight size={13} className="text-[#d8ff00]" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#d9d2ec] bg-[#111507] p-6">
                <h3 className="font-display text-lg font-medium text-[#f4f4ef]">
                  Join the community
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#adb2a4]">
                  Whether you are writing your first script or architecting distributed systems, there is room for you at HydBuilders.
                </p>
                <Link href="/community/join" className="btn-primary mt-4 w-full justify-between">
                  Become a Builder
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
