import type { Metadata } from 'next';
import { ProjectSubmissionForm } from '@/components/forms/project-form';

export const metadata: Metadata = {
  title: 'Submit a Project — HydBuilders Showcase',
  description:
    'Share an unfinished experiment, open-source tool, or working prototype with the HydBuilders community.',
};

export default function SubmitProjectPage() {
  return (
    <main className="bg-[#080a05] py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-[5%] lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="eyebrow">
            <span className="dot" />
            PROJECT SHOWCASE
          </div>
          <h1 className="font-display mt-4 text-[clamp(34px,4vw,52px)] font-medium leading-[1.08] tracking-[-0.035em] text-[#f4f4ef]">
            Share what you&apos;re building.
          </h1>
          <p className="mt-5 text-[15px] leading-[1.85] text-[#adb2a4]">
            Projects do not need to be polished products. Honest experiments,
            early prototypes, and open-source utilities seeking collaborators
            are welcome.
          </p>
        </div>

        <div className="lg:col-span-7">
          <ProjectSubmissionForm />
        </div>
      </div>
    </main>
  );
}
