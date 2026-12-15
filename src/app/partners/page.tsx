import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import { PartnershipLifecycle } from '@/components/partners/lifecycle-timeline';

export const metadata: Metadata = {
  title: 'Partnerships — Ecosystem & Developer Relations',
  description:
    'Your technology. Their curiosity. Our shared opportunity. Partner with HydBuilders for developer education, technical workshops, hackathons, and ecosystem collaboration.',
};

const DELIVERABLES = [
  'Event branding',
  'Technical workshops',
  'Product demonstrations',
  'Developer feedback',
  'Community engagement',
  'Content collaborations',
  'Post-event impact reports',
  'Registration and attendance reporting',
  'Project showcases',
];

const PARTNER_PAGES = [
  { label: 'Why HydBuilders', href: '/partners/why-hydbuilders' },
  { label: 'Corporate Partnerships', href: '/partners/corporate' },
  { label: 'Technology Partners', href: '/partners/technology' },
  { label: 'Sponsorship Formats', href: '/partners/sponsorship' },
  { label: 'Developer Relations', href: '/partners/developer-relations' },
  { label: 'University Collaborations', href: '/partners/universities' },
  { label: 'Startup Partnerships', href: '/partners/startups' },
  { label: 'Cloud & API Credits', href: '/partners/cloud-and-api-credits' },
  { label: 'Impact & Reporting', href: '/partners/impact-and-reporting' },
];

export default function PartnersPage() {
  return (
    <main className="bg-black">
      {/* Flagship Navy Hero */}
      <section className="bg-black py-20 text-white lg:py-28">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="font-mono-tech inline-flex items-center gap-2.5 text-[10px] uppercase tracking-[0.16em] text-[#c4b5fd]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d8ff00] text-black" />
            ECOSYSTEM PARTNERSHIPS
          </div>
          <h1 className="font-display mt-5 max-w-4xl text-[clamp(38px,5vw,70px)] font-medium leading-[1.05] tracking-[-0.04em]">
            Your technology.
            <br />
            Their curiosity.
            <br />
            <span className="text-[#c4b5fd]">Our shared opportunity.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-[1.85] text-[#cbd5e1] sm:text-lg">
            Meaningful developer engagement begins with meaningful experiences.
            Technology companies do not simply need banner awareness—they need
            environments where engineers can test APIs, build real prototypes,
            and share honest product feedback.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/partners/request-proposal"
              className="inline-flex items-center gap-3 rounded-[2px] bg-[#d8ff00] text-black px-6 py-4 text-xs font-medium text-white transition-colors hover:bg-[#d8ff00] text-black"
            >
              Request Customised Proposal
              <ArrowUpRight size={15} />
            </Link>
            <Link href="/partners/sponsorship" className="btn-navy-outline">
              Explore Sponsorship Formats
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Lifecycle */}
      <section className="border-b border-[#292d22] bg-[#080a05] py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <h2 className="font-display mb-6 text-3xl font-medium tracking-[-0.03em] text-[#f4f4ef]">
            How a partnership works
          </h2>
          <PartnershipLifecycle />
        </div>
      </section>

      {/* Deliverables & Transparency */}
      <section className="border-b border-[#292d22] py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-[5%] lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-medium tracking-[-0.03em] text-[#f4f4ef]">
              Potential deliverables, tailored to your goals.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.85] text-[#adb2a4]">
              Every collaboration is scoped transparently. We do not publish
              arbitrary pricing tiers or guarantee conversion numbers or
              attendance targets. Instead, we design custom programmes grounded
              in verifiable participation and consent-based reporting.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {DELIVERABLES.map((d) => (
                <div
                  key={d}
                  className="border border-[#292d22] bg-[#080a05] px-4 py-3 text-xs font-medium text-[#f4f4ef]"
                >
                  • {d}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-medium tracking-[-0.03em] text-[#f4f4ef]">
              Partnership programmes
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {PARTNER_PAGES.map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  className="flex items-center justify-between border border-[#292d22] p-4 text-sm font-medium text-[#f4f4ef] transition-colors hover:border-[#d8ff00] hover:text-[#d8ff00]"
                >
                  <span>{p.label}</span>
                  <ArrowUpRight size={15} className="text-[#d8ff00]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
