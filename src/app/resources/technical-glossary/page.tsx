import type { Metadata } from 'next';
import { GLOSSARY_TERMS } from '@/data/glossary';
import { GlossaryBrowser } from '@/components/resources/glossary-browser';

export const metadata: Metadata = {
  title: 'Technical Glossary — 100+ Definitions',
  description:
    'Searchable technical glossary covering AI, LLMs, Web3, blockchain, IoT, embedded systems, robotics, cloud, DevOps, cybersecurity, and quantum computing.',
};

export default function TechnicalGlossaryPage() {
  return (
    <main className="bg-black">
      <section className="border-b border-[#292d22] bg-[#080a05] py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <div className="eyebrow">
            <span className="dot" />
            RESOURCES / TECHNICAL GLOSSARY
          </div>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(34px,4.2vw,58px)] font-medium leading-[1.08] tracking-[-0.035em] text-[#f4f4ef]">
            Clear definitions for modern engineering.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-[1.8] text-[#adb2a4]">
            Over 100 accurate terms across artificial intelligence,
            decentralised systems, hardware, cloud infrastructure, and
            security—written with both plain-language clarity and technical
            precision.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-[5%]">
          <GlossaryBrowser terms={GLOSSARY_TERMS} />
        </div>
      </section>
    </main>
  );
}
