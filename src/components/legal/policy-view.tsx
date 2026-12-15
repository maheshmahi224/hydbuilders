import Link from 'next/link';
import { LEGAL_PAGES } from '@/data/legal-pages';

export function PolicyView({ slug }: { slug: keyof typeof LEGAL_PAGES }) {
  const page = LEGAL_PAGES[slug];
  return (
    <main className="bg-black py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-[5%]">
        <div className="eyebrow">
          <span className="dot" />
          {page.eyebrow}
        </div>
        <h1 className="font-display mt-4 text-[clamp(32px,4vw,52px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#f4f4ef]">
          {page.title}
        </h1>
        <p className="mt-4 text-base leading-[1.8] text-[#adb2a4]">
          {page.subtitle}
        </p>

        <div className="mt-6 border border-[#d9d2ec] bg-[#111507] p-4 text-xs leading-relaxed text-[#f4f4ef]">
          {page.notice}
        </div>

        <div className="mt-10 space-y-8">
          {page.sections.map((sec) => (
            <section key={sec.heading} className="border-b border-[#292d22] pb-6">
              <h2 className="font-display text-xl font-medium text-[#f4f4ef]">
                {sec.heading}
              </h2>
              <div className="mt-3 space-y-3">
                {sec.paragraphs.map((p, i) => (
                  <p key={i} className="text-[15px] leading-[1.85] text-[#adb2a4]">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="btn-secondary">
            Contact Team
          </Link>
          <Link href="/faq" className="btn-secondary">
            View FAQs
          </Link>
        </div>
      </div>
    </main>
  );
}
