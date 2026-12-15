import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import ProjectsPage from '@/app/projects/page';
import SubmitProjectPage from '@/app/projects/submit/page';

const INNOVATION_PAGES: Record<
  string,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    badge?: string;
    paragraphs: string[];
    themes: string[];
  }
> = {
  labs: {
    eyebrow: 'INNOVATION / HYDBUILDERS LABS',
    title: 'Community-driven technical exploration.',
    subtitle:
      'A proposed sandbox where interdisciplinary teams test hypotheses, document architectures, and publish open prototypes.',
    badge: 'Proposed Framework',
    paragraphs: [
      'HydBuilders Labs is designed to bridge the gap between weekend hackathon prototypes and sustained, reproducible engineering.',
      'We do not invent completed lab outputs or claim active research grants. As working groups form, verified lab briefs and open repositories will be published transparently.',
    ],
    themes: [
      'Experimental AI & evaluation harnesses',
      'Agentic systems with MCP & human oversight',
      'Decentralised infrastructure & verifiable credentials',
      'Intelligent hardware, LoRaWAN & environmental sensing',
      'Robotics simulation & accessible assistive technology',
    ],
  },
  research: {
    eyebrow: 'INNOVATION / RESEARCH THEMES',
    title: 'Interdisciplinary questions worth investigating.',
    subtitle:
      'Connecting applied researchers, students, and engineers around reproducible technical inquiry.',
    paragraphs: [
      'Strong applied research starts with falsifiable hypotheses, clean baselines, and transparent limitation reporting.',
      'HydBuilders encourages teams to pair theoretical papers with open reference implementations and reproducible evaluation suites.',
    ],
    themes: [
      'Small-footprint edge inference on constrained microcontrollers',
      'Hybrid lexical + vector retrieval accuracy for technical documentation',
      'Privacy-preserving cryptographic verification in civic workflows',
      'Sim-to-real transfer in low-cost mobile robotics',
    ],
  },
  'open-source': {
    eyebrow: 'INNOVATION / OPEN SOURCE',
    title: 'Shared tooling built in the open.',
    subtitle:
      'Encouraging OSI-licensed repositories, clean documentation, and collaborative code review across Hyderabad.',
    paragraphs: [
      'Open source is the shared infrastructure of modern technology. HydBuilders supports contributors making their first documentation fix as well as maintainers stewarding regional developer tools.',
    ],
    themes: [
      'Clear OSI-approved licensing (MIT, Apache-2.0)',
      'Reproducible local development setups',
      'Automated CI linting, type checks, and unit tests',
    ],
  },
  experiments: {
    eyebrow: 'INNOVATION / EXPERIMENTS',
    title: 'Small, honest technical prototypes.',
    subtitle:
      'Not every idea needs to become a startup. Some questions are worth answering simply to learn how a system behaves.',
    paragraphs: [
      'Experiments capture small vertical slices: benchmarking a new protocol, testing an embedded sensor under heat, or measuring tail latency across runtimes.',
    ],
    themes: [
      'Problem statement & hypothesis',
      'Minimal reproducible code',
      'Measured observations & failure notes',
    ],
  },
  challenges: {
    eyebrow: 'INNOVATION / CHALLENGES',
    title: 'Focused problem statements for builders.',
    subtitle:
      'Curated engineering challenges designed for hackathons, working groups, and campus sprints.',
    paragraphs: [
      'Effective challenges focus on real constraints—offline resilience, accessibility, verifiable data integrity, or energy efficiency—rather than superficial feature checklists.',
    ],
    themes: [
      'Accessible civic & campus information systems',
      'Low-power environmental & agricultural telemetry',
      'Auditable public-record verification tools',
    ],
  },
  startups: {
    eyebrow: 'INNOVATION / STARTUPS',
    title: 'Technical validation for early-stage teams.',
    subtitle:
      'A grounded space for founders to test architectures, run developer demos, and refine product ergonomics.',
    paragraphs: [
      'HydBuilders supports technical founders through Demo Days, architecture feedback, and developer relations workshops. We do not promise funding, investment, or formal incubation.',
    ],
    themes: [
      'Live prototype demonstrations',
      'Developer onboarding & documentation feedback',
      'Engineering collaborator discovery',
    ],
  },
  collaborate: {
    eyebrow: 'INNOVATION / COLLABORATE',
    title: 'Propose a joint research or lab initiative.',
    subtitle:
      'Universities, engineering teams, and independent researchers can collaborate with HydBuilders on open problem statements.',
    paragraphs: [
      'Whether you want to mentor a working group, contribute a hardware testbed, or co-design an open-source challenge, reach out with a clear technical proposal.',
    ],
    themes: [
      'University & faculty research collaboration',
      'Hardware & cloud sandbox provisioning',
      'Open-source sprint co-facilitation',
    ],
  },
};

export function generateStaticParams() {
  return [
    ...Object.keys(INNOVATION_PAGES).map((slug) => ({ slug })),
    { slug: 'project-showcase' },
    { slug: 'submit-project' },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === 'project-showcase') return { title: 'Project Showcase — Innovation' };
  if (slug === 'submit-project') return { title: 'Submit a Project — Innovation' };
  const page = INNOVATION_PAGES[slug];
  return {
    title: page ? `${page.title} — Innovation` : 'Innovation',
    description: page?.subtitle,
  };
}

export default async function InnovationSubpage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === 'project-showcase') return <ProjectsPage />;
  if (slug === 'submit-project') return <SubmitProjectPage />;

  const page = INNOVATION_PAGES[slug];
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
        <div className="mx-auto max-w-4xl space-y-8 px-[5%]">
          {page.paragraphs.map((p, i) => (
            <p key={i} className="text-[15.5px] leading-[1.85] text-[#adb2a4]">
              {p}
            </p>
          ))}

          <div className="border border-[#292d22] bg-[#080a05] p-6">
            <h2 className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#d8ff00]">
              FOCUS AREAS
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#f4f4ef]">
              {page.themes.map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d8ff00] text-black" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/projects/submit" className="btn-primary">
              Submit a Project
              <ArrowUpRight size={15} />
            </Link>
            <Link href="/contact" className="btn-secondary">
              Contact Innovation Team
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
