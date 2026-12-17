import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { JOURNAL_ARTICLES } from '@/data/journal';
import { ThreeColumnEditorialLayout } from '@/components/editorial/three-column-layout';
import { InteractivePipelineDiagram } from '@/components/editorial/tech-diagrams';
import { JournalBrowser } from '@/components/journal/journal-browser';
import { canonicalUrl } from '@/lib/seo';

const CATEGORY_SLUGS = [
  'engineering',
  'artificial-intelligence',
  'web3',
  'hardware',
  'community',
  'research',
  'opinions',
] as const;

export function generateStaticParams() {
  return [
    ...CATEGORY_SLUGS.map((slug) => ({ slug })),
    ...JOURNAL_ARTICLES.map((a) => ({ slug: a.slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if ((CATEGORY_SLUGS as readonly string[]).includes(slug)) {
    const label = slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    return {
      title: `${label} — HydBuilders Journal`,
      description: `Browse HydBuilders Journal articles in ${label}.`,
    };
  }
  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);
  return {
    title: article ? `${article.title} — Journal` : 'Article',
    description: article?.summary,
    alternates: {
      canonical: canonicalUrl(`/journal/${slug}`),
    },
    openGraph: article
      ? {
          type: 'article',
          title: article.title,
          description: article.summary,
          url: canonicalUrl(`/journal/${slug}`),
        }
      : undefined,
  };
}

export default async function JournalSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if ((CATEGORY_SLUGS as readonly string[]).includes(slug)) {
    const label = slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    return (
      <main className="bg-black">
        <section className="border-b border-[#292d22] bg-[#080a05] py-16 lg:py-20">
          <div className="mx-auto max-w-[1440px] px-[5%]">
            <div className="eyebrow">
              <span className="dot" />
              HYDBUILDERS JOURNAL / {label}
            </div>
            <h1 className="font-display mt-4 text-[clamp(34px,4vw,54px)] font-medium tracking-[-0.035em] text-[#f4f4ef]">
              {label}
            </h1>
            <p className="mt-3 max-w-2xl text-base text-[#adb2a4]">
              Foundational technical articles and perspectives curated by HydBuilders Editorial.
            </p>
          </div>
        </section>
        <section className="py-14">
          <div className="mx-auto max-w-[1440px] px-[5%]">
            <JournalBrowser articles={JOURNAL_ARTICLES} initialCategory={slug} />
          </div>
        </section>
      </main>
    );
  }

  const index = JOURNAL_ARTICLES.findIndex((a) => a.slug === slug);
  if (index === -1) notFound();
  const article = JOURNAL_ARTICLES[index];
  const prevArticle = index > 0 ? JOURNAL_ARTICLES[index - 1] : null;
  const nextArticle =
    index < JOURNAL_ARTICLES.length - 1 ? JOURNAL_ARTICLES[index + 1] : null;

  const toc = [
    ...article.sections.map((s) => ({ id: s.id, title: s.heading })),
    { id: 'takeaways', title: 'Key takeaways' },
    { id: 'references', title: 'References' },
  ];

  const relatedLinks = article.relatedSlugs
    .map((rs) => JOURNAL_ARTICLES.find((a) => a.slug === rs))
    .filter((a): a is NonNullable<typeof a> => Boolean(a))
    .map((a) => ({ label: a.title, href: `/journal/${a.slug}` }));

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.summary,
    author: {
      '@type': 'Organization',
      name: 'HydBuilders Editorial',
    },
    publisher: {
      '@type': 'Organization',
      name: 'HydBuilders',
    },
    mainEntityOfPage: canonicalUrl(`/journal/${article.slug}`),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <ThreeColumnEditorialLayout
      eyebrow={`HYDBUILDERS JOURNAL / ${article.categoryLabel}`}
      title={article.title}
      subtitle={article.summary}
      meta={`${article.byline} · ${article.readingMinutes} min read`}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Journal', href: '/journal' },
        { label: article.categoryLabel, href: `/journal/${article.category}` },
        { label: article.title },
      ]}
      toc={toc}
      relatedLinks={[
        ...relatedLinks,
        { label: 'All Journal Articles', href: '/journal' },
        { label: 'Technical Glossary', href: '/resources/technical-glossary' },
      ]}
      cta={{
        title: 'Discuss this with builders',
        description:
          'Join HydBuilders to explore these concepts in hands-on workshops and peer sessions in Hyderabad.',
        href: '/community/join',
        label: 'Become a Builder',
      }}
    >
      {article.sections.map((sec) => (
        <section key={sec.id} id={sec.id}>
          <h2>{sec.heading}</h2>
          {sec.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
          {sec.diagram && (
            <InteractivePipelineDiagram title={sec.heading} nodes={sec.diagram} />
          )}
          {sec.code && (
            <pre>
              <code>{sec.code}</code>
            </pre>
          )}
        </section>
      ))}

      <section id="takeaways">
        <h2>Key takeaways</h2>
        <ul>
          {article.takeaways.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      <section id="references">
        <h2>References</h2>
        <ul>
          {article.references.map((ref) => (
            <li key={ref.url}>
              {ref.url.startsWith('/') ? (
                <Link href={ref.url} className="text-[#d8ff00] underline underline-offset-4">
                  {ref.label}
                </Link>
              ) : (
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#d8ff00] underline underline-offset-4"
                >
                  {ref.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-12 grid gap-4 border-t border-[#292d22] pt-8 sm:grid-cols-2">
        {prevArticle ? (
          <Link
            href={`/journal/${prevArticle.slug}`}
            className="border border-[#292d22] p-4 hover:border-[#d8ff00]"
          >
            <span className="font-mono-tech inline-flex items-center gap-1 text-[10px] uppercase text-[#a2a59b]">
              <ArrowLeft size={12} /> Previous Article
            </span>
            <p className="!mb-0 mt-1 text-sm font-medium text-[#f4f4ef]">
              {prevArticle.title}
            </p>
          </Link>
        ) : (
          <div />
        )}

        {nextArticle && (
          <Link
            href={`/journal/${nextArticle.slug}`}
            className="border border-[#292d22] p-4 text-right hover:border-[#d8ff00]"
          >
            <span className="font-mono-tech inline-flex items-center gap-1 text-[10px] uppercase text-[#a2a59b]">
              Next Article <ArrowRight size={12} />
            </span>
            <p className="!mb-0 mt-1 text-sm font-medium text-[#f4f4ef]">
              {nextArticle.title}
            </p>
          </Link>
        )}
      </div>
      </ThreeColumnEditorialLayout>
    </>
  );
}
