import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { technologies } from '../../../../content/technologies.mjs';
import { ThreeColumnEditorialLayout } from '@/components/editorial/three-column-layout';
import {
  BlockchainHashSimulator,
  InteractivePipelineDiagram,
} from '@/components/editorial/tech-diagrams';
import { GLOSSARY_TERMS } from '@/data/glossary';
import { LEARNING_PATHS } from '@/data/learning-paths';

type Technology = {
  slug: string;
  name: string;
  headline: string;
  family: string;
  intro: string;
  meaning: string;
  architecture: string;
  concepts: string;
  applications: string;
  tools: string;
  beginner: string;
  intermediate: string;
  advanced: string;
  project: string;
  limits: string;
  nodes: string[];
  refs: string[][];
};

const entries = technologies as Technology[];

export function generateStaticParams() {
  return entries.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const t = entries.find((item) => item.slug === slug);
  return {
    title: t ? `${t.name} — Knowledge Hub` : 'Technology',
    description: t?.intro,
  };
}

const SECTIONS: { key: keyof Technology; id: string; title: string }[] = [
  { key: 'meaning', id: 'meaning', title: 'What it actually means' },
  { key: 'architecture', id: 'architecture', title: 'How it works & architecture' },
  { key: 'concepts', id: 'concepts', title: 'Important technical concepts' },
  { key: 'applications', id: 'applications', title: 'Real-world applications' },
  { key: 'tools', id: 'tools', title: 'Tools & development ecosystem' },
  { key: 'beginner', id: 'beginner', title: 'Beginner learning roadmap' },
  { key: 'intermediate', id: 'intermediate', title: 'Intermediate practice' },
  { key: 'advanced', id: 'advanced', title: 'Advanced exploration' },
  { key: 'project', id: 'project', title: 'Suggested hands-on project' },
  { key: 'limits', id: 'limits', title: 'Challenges & responsible development' },
];

export default async function TechnologyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const t = entries.find((item) => item.slug === slug);
  if (!t) notFound();

  const siblingTechs = entries
    .filter((item) => item.slug !== t.slug && item.family === t.family)
    .slice(0, 4);

  const matchingGlossary = GLOSSARY_TERMS.filter(
    (g) => g.route === `/technologies/${t.slug}`
  ).slice(0, 6);

  const matchingPath = LEARNING_PATHS.find(
    (lp) => lp.technologyRoute === `/technologies/${t.slug}`
  );

  const toc = [
    ...SECTIONS.map((s) => ({ id: s.id, title: s.title })),
    { id: 'hydbuilders-exploration', title: 'How HydBuilders explores this' },
    { id: 'references', title: 'Authoritative references' },
  ];

  const relatedLinks = [
    ...siblingTechs.map((s) => ({
      label: s.name,
      href: `/technologies/${s.slug}`,
    })),
    ...(matchingPath
      ? [{ label: `Path: ${matchingPath.title}`, href: `/resources/learning-paths#${matchingPath.slug}` }]
      : []),
    { label: 'Technical Glossary', href: '/resources/technical-glossary' },
    { label: 'Developer Tools Directory', href: '/resources/developer-tools' },
  ];

  return (
    <ThreeColumnEditorialLayout
      eyebrow={`THE FRONTIERS WE EXPLORE / ${t.family}`}
      title={t.headline}
      subtitle={t.intro}
      meta={`${t.name} · 10-part technical guide · HydBuilders Knowledge Hub`}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Technologies', href: '/technologies' },
        { label: t.name },
      ]}
      toc={toc}
      relatedLinks={relatedLinks}
      cta={{
        title: `Explore ${t.name} with peers`,
        description:
          'Bring your questions, prototypes, and architecture reviews to HydBuilders workshops and working groups.',
        href: '/community/join',
        label: 'Become a Builder',
      }}
    >
      {t.nodes && t.nodes.length > 0 && (
        <InteractivePipelineDiagram title={t.name} nodes={t.nodes} />
      )}

      {t.slug === 'blockchain' && <BlockchainHashSimulator />}

      {SECTIONS.map((sec) => (
        <section key={sec.id} id={sec.id}>
          <h2>{sec.title}</h2>
          <p>{String(t[sec.key])}</p>
        </section>
      ))}

      {matchingGlossary.length > 0 && (
        <section id="key-terminology">
          <h2>Key terminology in {t.name}</h2>
          <div className="my-4 grid gap-3 sm:grid-cols-2">
            {matchingGlossary.map((g) => (
              <div
                key={g.term}
                className="border border-[#292d22] bg-[#080a05] p-4"
              >
                <div className="text-sm font-medium text-[#f4f4ef]">{g.term}</div>
                <p className="!mb-0 mt-1 !text-xs !leading-relaxed text-[#adb2a4]">
                  {g.plain}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section id="hydbuilders-exploration">
        <h2>How HydBuilders intends to explore {t.name}</h2>
        <p>
          HydBuilders approaches {t.name.toLowerCase()} through hands-on workshops,
          open-source project sprints, and peer architecture reviews rather than
          passive slide decks. Whether you are building your first experiment or
          refining production systems in Hyderabad, you can propose a talk,
          submit a project, or join a proposed working group.
        </p>
        <div className="my-6 flex flex-wrap gap-3">
          <Link href="/events" className="btn-primary">
            View Event Formats
            <ArrowUpRight size={15} />
          </Link>
          <Link href="/projects/submit" className="btn-secondary">
            Submit a Project
          </Link>
        </div>
      </section>

      {t.refs && t.refs.length > 0 && (
        <section id="references">
          <h2>Authoritative references</h2>
          <ul>
            {t.refs.map(([label, url]) => (
              <li key={url}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#d8ff00] underline underline-offset-4 hover:text-[#f4f4ef]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </ThreeColumnEditorialLayout>
  );
}
