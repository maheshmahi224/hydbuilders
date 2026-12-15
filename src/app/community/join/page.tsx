import type { Metadata } from 'next';
import { MembershipForm } from '@/components/forms/membership-form';

export const metadata: Metadata = {
  title: 'Join HydBuilders — Membership Application',
  description:
    'Apply to become a HydBuilders member. Open to students, developers, engineers, founders, researchers, and mentors in Hyderabad.',
};

export default function JoinPage() {
  return (
    <main className="bg-[#080a05] py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-[5%] lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="eyebrow">
            <span className="dot" />
            MEMBERSHIP APPLICATION
          </div>
          <h1 className="font-display mt-4 text-[clamp(34px,4vw,52px)] font-medium leading-[1.08] tracking-[-0.035em] text-[#f4f4ef]">
            You don&apos;t need to have it all figured out.
          </h1>
          <p className="mt-5 text-[15px] leading-[1.85] text-[#adb2a4]">
            You don&apos;t need a perfect portfolio, a prestigious degree or a
            revolutionary idea. You just need curiosity and the willingness to
            build.
          </p>
          <div className="mt-8 space-y-3 border-t border-[#292d22] pt-6 text-xs text-[#adb2a4]">
            <p>• We collect only information relevant to community participation.</p>
            <p>• Applications are reviewed with clear privacy and consent standards.</p>
            <p>• Beginners, students, and senior practitioners are equally welcome.</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <MembershipForm />
        </div>
      </div>
    </main>
  );
}
