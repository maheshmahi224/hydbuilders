import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { EVENT_FORMAT_PAGES } from '@/data/events-formats';

export function generateStaticParams() {
  return Object.keys(EVENT_FORMAT_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = EVENT_FORMAT_PAGES[slug];
  return {
    title: page ? `${page.headline} — Events` : 'Events',
    description: page?.subtitle,
  };
}

export default async function EventFormatDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = EVENT_FORMAT_PAGES[slug];
  if (!page) notFound();

  return (
    <main className="bg-black">
      <section className="border-b border-[#292d22] bg-[#080a05] py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="eyebrow">
            <span className="dot" />
            {page.eyebrow}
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
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="border border-[#292d22] p-6">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#d8ff00]">
                01 / WHAT IT IS
              </span>
              <p className="mt-3 text-sm leading-relaxed text-[#adb2a4]">
                {page.whatItIs}
              </p>
            </div>
            <div className="border border-[#292d22] p-6">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#d8ff00]">
                02 / WHY IT EXISTS
              </span>
              <p className="mt-3 text-sm leading-relaxed text-[#adb2a4]">
                {page.whyItExists}
              </p>
            </div>
            <div className="border border-[#292d22] p-6">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#d8ff00]">
                03 / WHO SHOULD ATTEND
              </span>
              <p className="mt-3 text-sm leading-relaxed text-[#adb2a4]">
                {page.whoShouldAttend}
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-[#f4f4ef]">
              How the experience is structured
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {page.structure.map((s) => (
                <div
                  key={s.step}
                  className="border border-[#292d22] bg-[#080a05] p-5"
                >
                  <span className="font-mono-tech text-[10px] text-[#d8ff00]">
                    STAGE {s.step}
                  </span>
                  <h3 className="font-display mt-1.5 text-lg font-medium text-[#f4f4ef]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#adb2a4]">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-8 border-t border-[#292d22] pt-10 md:grid-cols-2">
            <div>
              <h2 className="font-display text-xl font-medium text-[#f4f4ef]">
                Activities &amp; Learning Outcomes
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-[#adb2a4]">
                {page.activities.map((a) => (
                  <li key={a}>• {a}</li>
                ))}
                {page.outcomes.map((o) => (
                  <li key={o} className="font-medium text-[#f4f4ef]">
                    → {o}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-xl font-medium text-[#f4f4ef]">
                Preparation &amp; Participation
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#adb2a4]">
                {page.preparation}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/#newsletter" className="btn-primary">
                  Notify Me When Scheduled
                  <ArrowUpRight size={15} />
                </Link>
                <Link href="/partners/sponsorship" className="btn-secondary">
                  Sponsor This Format
                </Link>
              </div>
            </div>
          </div>

          {page.faqs.length > 0 && (
            <div className="border-t border-[#292d22] pt-10">
              <h2 className="font-display text-xl font-medium text-[#f4f4ef]">
                Frequently Asked Questions
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {page.faqs.map((f) => (
                  <div key={f.q} className="border border-[#292d22] p-5">
                    <h3 className="text-sm font-medium text-[#f4f4ef]">{f.q}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#adb2a4]">
                      {f.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
