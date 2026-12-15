import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Brand } from '@/components/brand';

const MEDIA_PAGES: Record<string, { title: string; subtitle: string; body: string }> = {
  'press-kit': {
    title: 'HydBuilders Press Kit',
    subtitle: 'Official organisational overview and colour specifications.',
    body: 'HydBuilders is an independent technology community headquartered in Hyderabad, Telangana, India, connecting students, developers, engineers, researchers, founders, and global technology partners across AI, Web3, IoT, Robotics, Cloud, Cybersecurity, and Open Source.',
  },
  'brand-assets': {
    title: 'Brand Assets & Colour System',
    subtitle: 'Guidelines for preserving the HydBuilders logo and visual identity.',
    body: 'Always preserve the original HydBuilders logo proportions, Charminar illustration, coding symbol, and orbital element. Do not stretch, recolour, or add unapproved gradients. Primary Navy: #081638 · Primary Violet: #4800D9 · Electric Purple: #7900FF · Soft Lavender: #F5F2FF.',
  },
  gallery: {
    title: 'Event Gallery',
    subtitle: 'Authentic photography from HydBuilders community experiences.',
    body: 'No event photographs are published yet. Verified galleries from workshops, hackathons, and meetups will appear here following inaugural events.',
  },
  announcements: {
    title: 'Official Announcements',
    subtitle: 'Verified updates on programmes, events, and partnerships.',
    body: 'Organisational announcements and confirmed programme launches will be published here as they are finalised.',
  },
};

export function generateStaticParams() {
  return Object.keys(MEDIA_PAGES).map((slug) => ({ slug }));
}

export default async function MediaSubpage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = MEDIA_PAGES[slug];
  if (!page) notFound();

  return (
    <main className="bg-black py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-[5%]">
        <div className="eyebrow">
          <span className="dot" />
          MEDIA / {slug.toUpperCase()}
        </div>
        <h1 className="font-display mt-4 text-4xl font-medium tracking-[-0.03em] text-[#f4f4ef]">
          {page.title}
        </h1>
        <p className="mt-3 text-base text-[#adb2a4]">{page.subtitle}</p>

        {slug === 'brand-assets' && (
          <div className="my-8 flex flex-wrap items-center gap-8 border border-[#292d22] bg-[#080a05] p-6">
            <Brand />
            <div className="flex flex-wrap gap-3 text-xs">
              {[
                ['Navy', '#081638'],
                ['Violet', '#4800D9'],
                ['Electric', '#7900FF'],
                ['Lavender', '#F5F2FF'],
              ].map(([name, hex]) => (
                <div key={hex} className="border border-[#292d22] bg-black p-2.5">
                  <div className="h-8 w-16 border border-[#292d22]" style={{ background: hex }} />
                  <div className="font-mono-tech mt-1.5 text-[10px] text-[#f4f4ef]">
                    {name} {hex}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <p className="mt-6 text-[15.5px] leading-[1.85] text-[#adb2a4]">
          {page.body}
        </p>

        <div className="mt-8">
          <Link href="/media" className="btn-secondary">
            Back to Media Hub
          </Link>
        </div>
      </div>
    </main>
  );
}
