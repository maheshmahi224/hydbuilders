import type { Metadata } from 'next';
import { SpeakerForm } from '@/components/forms/speaker-form';

export const metadata: Metadata = {
  title: 'Become a Speaker — HydBuilders',
  description:
    'Propose a technical talk, hands-on workshop, panel, or live architecture demo for HydBuilders in Hyderabad.',
};

export default function SpeakersPage() {
  return (
    <main className="bg-[#080a05] py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-[5%] lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="eyebrow">
            <span className="dot" />
            COMMUNITY / SPEAKERS
          </div>
          <h1 className="font-display mt-4 text-[clamp(34px,4vw,52px)] font-medium leading-[1.08] tracking-[-0.035em] text-[#f4f4ef]">
            Share real engineering craft.
          </h1>
          <p className="mt-5 text-[15px] leading-[1.85] text-[#adb2a4]">
            We welcome practitioners, researchers, and builders willing to share
            honest technical lessons, live demos, and hands-on workshops—never
            sales pitches.
          </p>
        </div>

        <div className="lg:col-span-7">
          <SpeakerForm />
        </div>
      </div>
    </main>
  );
}
