import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import { EventsPlatform } from '@/components/events/events-platform';

export const metadata: Metadata = {
  title: 'Events & Experiences',
  description:
    'Explore HydBuilders hackathons, hands-on workshops, builder meetups, tech talks, demo days, bootcamps, and conferences in Hyderabad.',
};

const FORMAT_CARDS = [
  { title: 'Hackathons', href: '/events/hackathons', desc: 'Build working prototypes around real problems.' },
  { title: 'Hands-on Workshops', href: '/events/workshops', desc: 'Guided implementation with modern toolchains.' },
  { title: 'Builder Meetups', href: '/events/meetups', desc: 'Lightning demos and peer conversations.' },
  { title: 'Tech Talks', href: '/events/tech-talks', desc: 'Architecture lessons from practitioners.' },
  { title: 'Demo Days', href: '/events/demo-days', desc: 'Live prototype showcases and feedback.' },
  { title: 'Bootcamps', href: '/events/bootcamps', desc: 'Structured multi-week technical cohorts.' },
  { title: 'Conferences', href: '/events/conferences', desc: 'Multi-track ecosystem gatherings.' },
  { title: 'Host With Us', href: '/events/host-with-us', desc: 'Co-host a session or provide a venue.' },
];

export default function EventsPage() {
  return (
    <main className="bg-black">
      <section className="border-b border-[#292d22] bg-[#080a05] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="eyebrow">
            <span className="dot" />
            EXPERIENCES THAT MATTER
          </div>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(36px,4.5vw,62px)] font-medium leading-[1.08] tracking-[-0.04em] text-[#f4f4ef]">
            Come curious. Leave having built something.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.8] text-[#adb2a4]">
            Our events are designed around participation, experimentation and
            meaningful connections—not passive slide decks or attendance
            certificates.
          </p>
        </div>
      </section>

      <section className="border-b border-[#292d22] py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <EventsPlatform />
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <h2 className="font-display text-3xl font-medium tracking-[-0.03em] text-[#f4f4ef]">
            Event Formats
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#adb2a4]">
            Explore how each HydBuilders format is structured, who it is built for, and what participants can expect.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {FORMAT_CARDS.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="group border border-[#292d22] bg-black p-6 transition-colors hover:border-[#d8ff00] hover:bg-[#111507]/40"
              >
                <h3 className="font-display flex items-center justify-between text-lg font-medium text-[#f4f4ef] group-hover:text-[#d8ff00]">
                  <span>{card.title}</span>
                  <ArrowUpRight size={16} />
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#a2a59b]">
                  {card.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
