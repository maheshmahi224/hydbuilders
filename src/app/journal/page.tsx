import type { Metadata } from 'next';
import { JOURNAL_ARTICLES } from '@/data/journal';
import { JournalBrowser } from '@/components/journal/journal-browser';

export const metadata: Metadata = {
  title: 'HydBuilders Journal — Technical Publication',
  description:
    '24+ original technical articles exploring AI, LLMs, RAG, Web3, smart contracts, IoT, embedded systems, robotics, cloud, and open source.',
};

export default function JournalPage() {
  return (
    <main className="bg-black">
      <section className="border-b border-[#292d22] bg-[#080a05] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="eyebrow">
            <span className="dot" />
            HYDBUILDERS JOURNAL
          </div>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(36px,4.5vw,62px)] font-medium leading-[1.08] tracking-[-0.04em] text-[#f4f4ef]">
            Technical writing for curious builders.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.8] text-[#adb2a4]">
            Clear, accurate explanations of how modern systems work—from
            transformer attention and Model Context Protocol to embedded Linux,
            smart contracts, and responsible engineering.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <JournalBrowser articles={JOURNAL_ARTICLES} />
        </div>
      </section>
    </main>
  );
}
