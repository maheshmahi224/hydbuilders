import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { DEVELOPER_TOOLS } from '@/data/tools';
import { ToolsBrowser } from '@/components/resources/tools-browser';

const TOOL_CATEGORY_MAP: Record<string, { title: string; subtitle: string; filter: string }> = {
  'developer-tools': {
    title: 'Developer Tools Directory',
    subtitle: 'Searchable architectural directory across AI, Web3, Cloud, Databases, Embedded, Robotics, and Open Source.',
    filter: 'All',
  },
  'ai-tools': {
    title: 'AI Models, Frameworks & Agent Tools',
    subtitle: 'Inference APIs, training libraries, and agentic protocols—with clear notes on architectural roles and trade-offs.',
    filter: 'AI models and APIs',
  },
  'web3-tools': {
    title: 'Web3 & Smart Contract Tools',
    subtitle: 'Type-safe RPC libraries, local test networks, fuzzers, and content-addressed storage tools.',
    filter: 'Smart contract development',
  },
  'hardware-tools': {
    title: 'Hardware, Embedded & Robotics Tools',
    subtitle: 'Firmware toolchains, RTOS frameworks, PCB CAD, and physics simulation environments.',
    filter: 'Embedded development',
  },
  'open-source': {
    title: 'Open-Source Collaboration Tools',
    subtitle: 'Version control, reproducible builds, and declarative infrastructure tools.',
    filter: 'Open-source tools',
  },
};

const GUIDE_PAGES: Record<
  string,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    sections: { heading: string; body: string; bullets?: string[] }[];
  }
> = {
  documentation: {
    eyebrow: 'RESOURCES / DOCUMENTATION',
    title: 'How to read and write technical documentation.',
    subtitle:
      'Good documentation is an engineering multiplier. Learn how to navigate primary specs and write clear READMEs and architecture notes.',
    sections: [
      {
        heading: 'Reading primary documentation first',
        body: 'Third-party tutorials age quickly. Start with official API references, RFCs, and framework guides—paying close attention to versioning, security caveats, and migration notes.',
        bullets: [
          'Check the version number before copying any snippet.',
          'Read error-handling and rate-limit sections before writing integration code.',
          'Verify licence terms and data-handling policies for hosted services.',
        ],
      },
      {
        heading: 'Structuring project documentation',
        body: 'Every community project should explain what problem it solves, how to run it locally in under five minutes, its architectural assumptions, and its known limitations.',
      },
    ],
  },
  'starter-kits': {
    eyebrow: 'RESOURCES / STARTER KITS',
    title: 'Foundational project blueprints and checklists.',
    subtitle:
      'Clean starting patterns for web applications, AI retrieval services, embedded sensor nodes, and smart-contract test suites.',
    sections: [
      {
        heading: 'Web & API Starter Checklist',
        body: 'Before shipping any web or API prototype, establish strict TypeScript checking, schema validation at every boundary, accessible semantic HTML, and explicit error states.',
        bullets: [
          'Strict TypeScript + ESLint configured in CI',
          'Zod validation for forms and external payloads',
          'Environment variable template (.env.example) with zero committed secrets',
        ],
      },
      {
        heading: 'AI & RAG Prototype Checklist',
        body: 'Separate retrieval from generation, include a refusal path when evidence is absent, and maintain a small regression dataset of expected answers.',
      },
      {
        heading: 'Embedded & IoT Node Checklist',
        body: 'Keep Wi-Fi/API credentials out of source control, add local buffering for dropped connections, and calibrate sensor readings before publishing.',
      },
    ],
  },
  'career-guides': {
    eyebrow: 'RESOURCES / CAREER GUIDES',
    title: 'Navigating engineering, research, and founder paths.',
    subtitle:
      'Practical guidance on building demonstrable technical depth, communicating trade-offs, and growing from student to senior practitioner.',
    sections: [
      {
        heading: 'Build depth through real artefacts',
        body: 'A single well-documented project with clear architectural notes, tests, and honest post-mortems communicates far more credibility than ten copied tutorial repositories.',
        bullets: [
          'Write short technical notes explaining why you chose a design.',
          'Contribute small, well-tested fixes to open-source tools you actually use.',
          'Seek peer code reviews in community working groups.',
        ],
      },
      {
        heading: 'Communicating engineering judgment',
        body: 'Senior practitioners stand out by articulating trade-offs: latency vs cost, simplicity vs flexibility, and failure modes under real-world constraints.',
      },
    ],
  },
  'recommended-reading': {
    eyebrow: 'RESOURCES / RECOMMENDED READING',
    title: 'Foundational books, papers, and specifications.',
    subtitle:
      'Enduring technical references across distributed systems, machine learning, cryptography, embedded engineering, and software design.',
    sections: [
      {
        heading: 'Systems, Cloud & Architecture',
        body: 'Focus on resources that explain invariants—consensus, replication, queues, failure modes, and observability—rather than transient framework syntax.',
        bullets: [
          'Designing Data-Intensive Applications (Martin Kleppmann)',
          'The Site Reliability Engineering Book (Google SRE, freely available online)',
          'PostgreSQL Official Documentation & Internals',
        ],
      },
      {
        heading: 'AI, Security & Hardware',
        body: 'Pair mathematical intuition with hands-on implementation: study transformer attention, OWASP Threat Modelling, and microcontroller datasheets directly.',
      },
    ],
  },
};

export function generateStaticParams() {
  return [
    ...Object.keys(TOOL_CATEGORY_MAP).map((slug) => ({ slug })),
    ...Object.keys(GUIDE_PAGES).map((slug) => ({ slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const toolMeta = TOOL_CATEGORY_MAP[slug];
  if (toolMeta) return { title: toolMeta.title, description: toolMeta.subtitle };
  const guideMeta = GUIDE_PAGES[slug];
  if (guideMeta) return { title: guideMeta.title, description: guideMeta.subtitle };
  return { title: 'Resources' };
}

export default async function ResourceSubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const toolMeta = TOOL_CATEGORY_MAP[slug];

  if (toolMeta) {
    return (
      <main className="bg-black">
        <section className="border-b border-[#292d22] bg-[#080a05] py-16 lg:py-20">
          <div className="mx-auto max-w-[1440px] px-[5%]">
            <div className="eyebrow">
              <span className="dot" />
              RESOURCES / TOOLS DIRECTORY
            </div>
            <h1 className="font-display mt-4 max-w-4xl text-[clamp(34px,4.2vw,58px)] font-medium leading-[1.08] tracking-[-0.035em] text-[#f4f4ef]">
              {toolMeta.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-[1.8] text-[#adb2a4]">
              {toolMeta.subtitle}
            </p>
            <p className="mt-3 text-xs text-[#a2a59b]">
              Note: Listed tools are educational references and do not imply commercial partnerships with HydBuilders.
            </p>
          </div>
        </section>

        <section className="py-14 lg:py-20">
          <div className="mx-auto max-w-[1440px] px-[5%]">
            <ToolsBrowser
              tools={DEVELOPER_TOOLS}
              initialCategory={toolMeta.filter}
            />
          </div>
        </section>
      </main>
    );
  }

  const guide = GUIDE_PAGES[slug];
  if (!guide) notFound();

  return (
    <main className="bg-black">
      <section className="border-b border-[#292d22] bg-[#080a05] py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="eyebrow">
            <span className="dot" />
            {guide.eyebrow}
          </div>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(34px,4.2vw,58px)] font-medium leading-[1.08] tracking-[-0.035em] text-[#f4f4ef]">
            {guide.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-[1.8] text-[#adb2a4]">
            {guide.subtitle}
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-4xl space-y-10 px-[5%]">
          {guide.sections.map((sec) => (
            <div key={sec.heading} className="border-b border-[#292d22] pb-8">
              <h2 className="font-display text-2xl font-medium text-[#f4f4ef]">
                {sec.heading}
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.85] text-[#adb2a4]">
                {sec.body}
              </p>
              {sec.bullets && (
                <ul className="mt-4 space-y-2 text-sm text-[#334155]">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d8ff00] text-black" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <div className="flex flex-wrap gap-4 pt-4">
            <Link href="/resources/learning-paths" className="btn-primary">
              Explore Learning Pathways
              <ArrowUpRight size={15} />
            </Link>
            <Link href="/resources/technical-glossary" className="btn-secondary">
              Browse Technical Glossary
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
