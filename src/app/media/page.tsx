import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Media & Press Kit',
  description:
    'Official HydBuilders brand assets, press kit, event gallery, and organisational announcements.',
};

const MEDIA_SECTIONS = [
  { label: 'Press Kit', href: '/media/press-kit', desc: 'Boilerplate descriptions, colour tokens, and media enquiries.' },
  { label: 'Brand Assets', href: '/media/brand-assets', desc: 'Official HydBuilders logo usage guidelines and colour palette.' },
  { label: 'Event Gallery', href: '/media/gallery', desc: 'Verified photography from confirmed HydBuilders gatherings.' },
  { label: 'Announcements', href: '/media/announcements', desc: 'Official organisational updates and programme launches.' },
];

export default function MediaPage() {
  return (
    <main className="bg-black py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-[5%]">
        <div className="eyebrow">
          <span className="dot" />
          MEDIA &amp; PRESS
        </div>
        <h1 className="font-display mt-4 max-w-3xl text-[clamp(36px,4.5vw,60px)] font-medium leading-[1.08] tracking-[-0.04em] text-[#f4f4ef]">
          Brand assets &amp; official announcements.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-[1.8] text-[#adb2a4]">
          Resources for journalists, university partners, and ecosystem
          collaborators referencing HydBuilders.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {MEDIA_SECTIONS.map((m) => (
            <Link
              key={m.href}
              href={m.href}
              className="group border border-[#292d22] bg-[#080a05] p-7 transition-colors hover:border-[#d8ff00]"
            >
              <h2 className="font-display flex items-center justify-between text-xl font-medium text-[#f4f4ef] group-hover:text-[#d8ff00]">
                <span>{m.label}</span>
                <ArrowUpRight size={17} />
              </h2>
              <p className="mt-2 text-sm text-[#adb2a4]">{m.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
