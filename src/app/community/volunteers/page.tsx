import type { Metadata } from 'next';
import { VolunteerForm } from '@/components/forms/volunteer-form';

export const metadata: Metadata = {
  title: 'Volunteer With HydBuilders',
  description:
    'Help facilitate workshops, coordinate community events, write documentation, or support open-source initiatives in Hyderabad.',
};

export default function VolunteersPage() {
  return (
    <main className="bg-[#080a05] py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-[5%] lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="eyebrow">
            <span className="dot" />
            COMMUNITY / VOLUNTEERS
          </div>
          <h1 className="font-display mt-4 text-[clamp(34px,4vw,52px)] font-medium leading-[1.08] tracking-[-0.035em] text-[#f4f4ef]">
            Build the space where builders thrive.
          </h1>
          <p className="mt-5 text-[15px] leading-[1.85] text-[#adb2a4]">
            Volunteers are the backbone of welcoming, well-run workshops and
            meetups. Contribute through event operations, mentor facilitation,
            technical writing, or campus outreach.
          </p>
        </div>

        <div className="lg:col-span-7">
          <VolunteerForm />
        </div>
      </div>
    </main>
  );
}
