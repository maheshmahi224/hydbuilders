import Link from 'next/link';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { ReadingProgress } from './reading-progress';

export type TocItem = {
  id: string;
  title: string;
};

export type Breadcrumb = {
  label: string;
  href?: string;
};

export function ThreeColumnEditorialLayout({
  eyebrow,
  title,
  subtitle,
  meta,
  breadcrumbs,
  toc,
  relatedLinks,
  cta,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  meta?: string;
  breadcrumbs: Breadcrumb[];
  toc: TocItem[];
  relatedLinks: { label: string; href: string }[];
  cta?: { title: string; description: string; href: string; label: string };
  children: React.ReactNode;
}) {
  return (
    <>
      <ReadingProgress />
      <main className="bg-black">
        {/* Header Band */}
        <div className="border-b border-[#292d22] bg-[#080a05] py-12 lg:py-16">
          <div className="mx-auto max-w-[1440px] px-[5%]">
            <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-[#a2a59b]">
              {breadcrumbs.map((b, idx) => (
                <span key={b.label} className="inline-flex items-center gap-1.5">
                  {idx > 0 && <ChevronRight size={12} />}
                  {b.href ? (
                    <Link href={b.href} className="hover:text-[#d8ff00]">
                      {b.label}
                    </Link>
                  ) : (
                    <span className="text-[#f4f4ef]">{b.label}</span>
                  )}
                </span>
              ))}
            </nav>

            <div className="eyebrow">
              <span className="dot" />
              {eyebrow}
            </div>

            <h1 className="font-display mt-4 max-w-4xl text-[clamp(34px,4.2vw,60px)] font-medium leading-[1.08] tracking-[-0.035em] text-[#f4f4ef]">
              {title}
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-[1.8] text-[#adb2a4] sm:text-lg">
              {subtitle}
            </p>

            {meta && (
              <p className="font-mono-tech mt-5 text-[11px] uppercase tracking-[0.12em] text-[#545f78]">
                {meta}
              </p>
            )}
          </div>
        </div>

        {/* 3-Column Reading Grid */}
        <div className="mx-auto max-w-[1440px] px-[5%] py-12 lg:py-16">
          {/* Mobile Expandable TOC */}
          <details className="mb-8 border border-[#292d22] bg-[#080a05] p-4 lg:hidden">
            <summary className="font-mono-tech cursor-pointer text-xs uppercase tracking-[0.12em] text-[#f4f4ef]">
              Table of Contents ({toc.length} sections)
            </summary>
            <ul className="mt-3 space-y-2 border-t border-[#292d22] pt-3">
              {toc.map((item, idx) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="block text-sm text-[#334155] hover:text-[#d8ff00]"
                  >
                    <span className="font-mono-tech mr-2 text-[10px] text-[#a2a59b]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </details>

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Column: Section Navigation */}
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-28 border-t border-[#292d22] pt-4">
                <p className="font-mono-tech mb-3 text-[10px] uppercase tracking-[0.14em] text-[#545f78]">
                  ON THIS PAGE
                </p>
                <ul className="space-y-2">
                  {toc.map((item, idx) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="group flex items-baseline gap-2.5 py-1 text-[13px] text-[#adb2a4] transition-colors hover:text-[#d8ff00]"
                      >
                        <span className="font-mono-tech text-[10px] text-[#94a3b8] group-hover:text-[#d8ff00]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{item.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Centre Column: Primary Editorial Content (680-760px) */}
            <article className="editorial-prose mx-auto w-full max-w-[740px] lg:col-span-6">
              {children}
            </article>

            {/* Right Column: Contextual Resources & CTAs */}
            <aside className="lg:col-span-3">
              <div className="sticky top-28 space-y-6">
                {cta && (
                  <div className="border border-[#d9d2ec] bg-[#111507] p-6">
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#d8ff00]">
                      PARTICIPATE
                    </p>
                    <h3 className="font-display mt-2 text-lg font-medium text-[#f4f4ef]">
                      {cta.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#adb2a4]">
                      {cta.description}
                    </p>
                    <Link
                      href={cta.href}
                      className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#d8ff00] hover:text-[#f4f4ef]"
                    >
                      {cta.label}
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                )}

                <div className="border border-[#292d22] bg-black p-6">
                  <p className="font-mono-tech mb-3 text-[10px] uppercase tracking-[0.14em] text-[#545f78]">
                    RELATED TOPICS
                  </p>
                  <ul className="divide-y divide-[#e7e9f0]">
                    {relatedLinks.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="flex items-center justify-between py-2.5 text-xs font-medium text-[#f4f4ef] hover:text-[#d8ff00]"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight size={13} className="text-[#d8ff00]" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </>
  );
}
