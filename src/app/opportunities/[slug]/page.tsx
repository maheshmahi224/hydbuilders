import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ContactForm } from '@/components/forms/contact-form';

const OPP_PAGES: Record<string, { title: string; subtitle: string; note: string }> = {
  internships: {
    title: 'Engineering & Research Internships',
    subtitle: 'Verified internship openings shared by partner engineering teams.',
    note: 'No active internship listings are currently published. Check back or subscribe to HydBuilders dispatches.',
  },
  hackathons: {
    title: 'Hackathon Opportunities',
    subtitle: 'Upcoming HydBuilders and partner-hosted build sprints.',
    note: 'Confirmed hackathons will be listed here with clear tracks, rules, and dates.',
  },
  grants: {
    title: 'Open-Source & Builder Grants',
    subtitle: 'Micro-grants and ecosystem funding programmes for public-good builders.',
    note: 'HydBuilders does not advertise unconfirmed grant pools. Verified programmes appear here once active.',
  },
  'technology-credits': {
    title: 'Cloud, API & Hardware Credits',
    subtitle: 'Sandbox credits to reduce experimentation costs for students and builders.',
    note: 'Credits are listed only when formally confirmed with technology providers.',
  },
  fellowships: {
    title: 'Technical & Research Fellowships',
    subtitle: 'Cohort-based fellowships in AI, open source, security, and systems.',
    note: 'Confirmed fellowship calls will appear here when open for applications.',
  },
  'open-source': {
    title: 'Open-Source Contribution Calls',
    subtitle: 'Curated repositories welcoming first-time and experienced contributors.',
    note: 'Submit an open-source repository seeking contributors via the project submission form.',
  },
  'startup-programmes': {
    title: 'Startup Programmes',
    subtitle: 'Developer-focused startup programmes and technical validation cohorts.',
    note: 'HydBuilders lists only verified external programmes and does not promise investment.',
  },
};

export function generateStaticParams() {
  return [
    ...Object.keys(OPP_PAGES).map((slug) => ({ slug })),
    { slug: 'submit' },
  ];
}

export default async function OpportunityCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === 'submit') {
    return (
      <main className="bg-[#080a05] py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-[5%] lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="eyebrow">
              <span className="dot" />
              OPPORTUNITIES / SUBMIT
            </div>
            <h1 className="font-display mt-4 text-4xl font-medium tracking-[-0.03em] text-[#f4f4ef]">
              Share a verified opportunity.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#adb2a4]">
              Send details of an internship, grant, fellowship, or open-source
              call. All submissions are reviewed for accuracy before
              publication.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ContactForm defaultCategory="opportunity" />
          </div>
        </div>
      </main>
    );
  }

  const page = OPP_PAGES[slug];
  if (!page) notFound();

  return (
    <main className="bg-black py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-[5%]">
        <div className="eyebrow">
          <span className="dot" />
          OPPORTUNITIES / {slug.toUpperCase()}
        </div>
        <h1 className="font-display mt-4 text-4xl font-medium tracking-[-0.03em] text-[#f4f4ef]">
          {page.title}
        </h1>
        <p className="mt-3 text-base text-[#adb2a4]">{page.subtitle}</p>

        <div className="mt-8 border border-[#292d22] bg-[#080a05] p-8">
          <p className="text-sm text-[#334155]">{page.note}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/opportunities/submit" className="btn-primary">
              Submit an Opportunity
              <ArrowUpRight size={15} />
            </Link>
            <Link href="/opportunities" className="btn-secondary">
              Back to Opportunities
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
