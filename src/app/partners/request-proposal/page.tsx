import type { Metadata } from 'next';
import { PartnershipForm } from '@/components/forms/partnership-form';

export const metadata: Metadata = {
  title: 'Request Customised Partnership Proposal',
  description:
    'Connect with HydBuilders to design a custom developer workshop, hackathon, sponsorship, or ecosystem collaboration in Hyderabad.',
};

export default function RequestProposalPage() {
  return (
    <main className="bg-[#080a05] py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-[5%] lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="eyebrow">
            <span className="dot" />
            PARTNERSHIP ENQUIRY
          </div>
          <h1 className="font-display mt-4 text-[clamp(34px,4vw,52px)] font-medium leading-[1.08] tracking-[-0.035em] text-[#f4f4ef]">
            Build with Hyderabad&apos;s builders.
          </h1>
          <p className="mt-5 text-[15px] leading-[1.85] text-[#adb2a4]">
            Share your objectives, technology focus, and preferred timeline. We
            craft custom partnership proposals rather than rigid one-size-fits-all
            tiers.
          </p>
        </div>

        <div className="lg:col-span-7">
          <PartnershipForm />
        </div>
      </div>
    </main>
  );
}
