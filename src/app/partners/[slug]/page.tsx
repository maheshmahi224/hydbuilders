import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const PARTNER_SUBPAGES: Record<
  string,
  { eyebrow: string; title: string; subtitle: string; body: string[]; points: string[] }
> = {
  'why-hydbuilders': {
    eyebrow: 'PARTNERSHIPS / WHY HYDBUILDERS',
    title: 'Hands-on engagement over passive impressions.',
    subtitle:
      'Why leading engineering and developer-relations teams invest in practical workshops and builder communities.',
    body: [
      'Developers rarely adopt a platform because of a logo on a slide. Adoption happens when an engineer solves a real problem with your SDK, reads clear documentation, and experiences responsive technical guidance.',
      'HydBuilders designs high-signal environments—workshops, hackathons, and open-source sprints—where your technology is explored seriously.',
    ],
    points: [
      'Direct technical product onboarding',
      'Honest, structured developer feedback',
      'Neutral, high-trust community credibility',
    ],
  },
  corporate: {
    eyebrow: 'PARTNERSHIPS / CORPORATE',
    title: 'Strategic ecosystem partnerships.',
    subtitle:
      'Long-term collaborations with global technology companies operating in Hyderabad and internationally.',
    body: [
      'Corporate partners collaborate with HydBuilders across multi-quarter workshop series, flagship hackathons, mentor networks, and research challenges.',
    ],
    points: [
      'Multi-event technical education tracks',
      'Engineering mentorship & speaker participation',
      'Post-event verified attendance & feedback reporting',
    ],
  },
  technology: {
    eyebrow: 'PARTNERSHIPS / TECHNOLOGY PARTNERS',
    title: 'Put your SDK, API, or hardware in builders’ hands.',
    subtitle:
      'Enable developers to build working prototypes using your cloud, AI, Web3, or embedded tools.',
    body: [
      'Technology partnerships focus on hands-on implementation—walking builders through architecture patterns, edge cases, and production best practices.',
    ],
    points: [
      'Guided technical workshops',
      'Hackathon challenge tracks',
      'Starter kits and documentation feedback',
    ],
  },
  sponsorship: {
    eyebrow: 'PARTNERSHIPS / SPONSORSHIP',
    title: 'Transparent, purpose-driven sponsorship formats.',
    subtitle:
      'Support individual events, hackathons, workshops, or venue infrastructure through custom-scoped agreements.',
    body: [
      'We do not publish fabricated sponsorship pricing tiers. Every sponsorship is scoped around the specific event format, deliverables, and community value.',
    ],
    points: [
      'Individual event, workshop, or hackathon sponsorship',
      'Technology-track or educational resource sponsorship',
      'Venue, hardware, and infrastructure support',
    ],
  },
  'developer-relations': {
    eyebrow: 'PARTNERSHIPS / DEVELOPER RELATIONS',
    title: 'Developer education, onboarding, and feedback.',
    subtitle:
      'Bridging engineering teams and the developers who build on their platforms.',
    body: [
      'HydBuilders supports DevRel teams with local workshop execution, documentation usability testing, API exploration sessions, and community-led technical content.',
    ],
    points: [
      'Friction logs from real developer onboarding',
      'Hands-on API & SDK exploration sessions',
      'Sustainable local developer awareness',
    ],
  },
  universities: {
    eyebrow: 'PARTNERSHIPS / UNIVERSITIES',
    title: 'Connecting academic institutions with practical engineering.',
    subtitle:
      'Collaborate with HydBuilders on campus workshops, technical bootcamps, and proposed student chapters.',
    body: [
      'We work with university departments, faculty coordinators, and student technical societies to bring industry-grade engineering practices onto campus.',
    ],
    points: [
      'Practical hands-on workshops & hackathons',
      'Proposed Campus Chapter framework',
      'Interdisciplinary student project mentorship',
    ],
  },
  startups: {
    eyebrow: 'PARTNERSHIPS / STARTUPS',
    title: 'Connect with curious early adopters and builders.',
    subtitle:
      'Collaborate on technical demos, developer tools feedback, and community workshops.',
    body: [
      'Developer-first startups can host technical deep dives, share architectural lessons, and invite community builders to test early APIs or SDKs.',
    ],
    points: [
      'Product demonstrations & architecture talks',
      'Community-led tool exploration',
      'Engineering talent & collaborator visibility',
    ],
  },
  'cloud-and-api-credits': {
    eyebrow: 'PARTNERSHIPS / CLOUD & API CREDITS',
    title: 'Reducing financial barriers to experimentation.',
    subtitle:
      'How cloud, AI inference, and hardware sandbox credits help students and indie builders ship prototypes.',
    body: [
      'Compute and API costs often stop students from testing real distributed or AI systems. Note: Technology credits are only distributed when formally confirmed with a provider and are not advertised as currently active.',
    ],
    points: [
      'Hackathon & workshop sandbox provisioning',
      'Transparent eligibility & usage guidelines',
      'Hardware kit lending programmes (proposed)',
    ],
  },
  'community-partnerships': {
    eyebrow: 'PARTNERSHIPS / COMMUNITY',
    title: 'Collaborating with peer technical communities.',
    subtitle:
      'Joint meetups, cross-disciplinary workshops, and shared open-source initiatives across Hyderabad and India.',
    body: [
      'Ecosystems grow stronger when specialised user groups collaborate rather than duplicate effort.',
    ],
    points: ['Co-hosted meetups', 'Shared speaker networks', 'Cross-community hackathons'],
  },
  'event-collaborations': {
    eyebrow: 'PARTNERSHIPS / EVENT COLLABORATIONS',
    title: 'Co-designing workshops, conferences, and hackathons.',
    subtitle:
      'Partner on venue hosting, technical tracks, or specialised equipment.',
    body: [
      'From 40-person hands-on workshops to full-day conferences, our team coordinates registration, accessibility, Code of Conduct, and post-event reporting.',
    ],
    points: ['End-to-end event operations', 'Accessible registration & check-in', 'Consent-based reporting'],
  },
  'impact-and-reporting': {
    eyebrow: 'PARTNERSHIPS / IMPACT & REPORTING',
    title: 'Verified outcomes—never inflated projections.',
    subtitle:
      'How HydBuilders measures and reports partnership engagement with strict respect for participant consent.',
    body: [
      'We clearly distinguish measured outcomes from projections. Partners receive accurate counts of registrations, verified check-ins, workshop completions, and aggregated, consent-based feedback—never fabricated vanity metrics.',
    ],
    points: [
      'Verified registrations & attendance check-ins',
      'Projects submitted & technical resources accessed',
      'Voluntary participant feedback summaries',
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(PARTNER_SUBPAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = PARTNER_SUBPAGES[slug];
  return {
    title: page ? `${page.title} — Partnerships` : 'Partnerships',
    description: page?.subtitle,
  };
}

export default async function PartnerSubpage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = PARTNER_SUBPAGES[slug];
  if (!page) notFound();

  return (
    <main className="bg-black">
      <section className="bg-black py-16 text-white lg:py-20">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#c4b5fd]">
            {page.eyebrow}
          </div>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(34px,4.2vw,58px)] font-medium leading-[1.08] tracking-[-0.035em]">
            {page.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-[1.8] text-[#cbd5e1]">
            {page.subtitle}
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-[5%]">
          {page.body.map((p, i) => (
            <p key={i} className="text-[15.5px] leading-[1.85] text-[#adb2a4]">
              {p}
            </p>
          ))}

          <div className="border border-[#292d22] bg-[#080a05] p-6">
            <h2 className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#d8ff00]">
              KEY ELEMENTS
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#f4f4ef]">
              {page.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d8ff00] text-black" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/partners/request-proposal" className="btn-primary">
              Request Customised Proposal
              <ArrowUpRight size={15} />
            </Link>
            <Link href="/partners" className="btn-secondary">
              Back to Partnerships
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
