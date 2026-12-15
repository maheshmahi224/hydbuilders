import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactForm } from '@/components/forms/contact-form';

export const metadata: Metadata = {
  title: 'Contact HydBuilders',
  description:
    'Get in touch with HydBuilders in Hyderabad regarding community programmes, events, university collaborations, or partnerships.',
};

export default function ContactPage() {
  return (
    <main className="bg-[#080a05] py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-[5%] lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="eyebrow">
            <span className="dot" />
            CONTACT
          </div>
          <h1 className="font-display mt-4 text-[clamp(34px,4vw,54px)] font-medium leading-[1.08] tracking-[-0.035em] text-[#f4f4ef]">
            Let&apos;s start a conversation.
          </h1>
          <p className="mt-5 text-[15px] leading-[1.85] text-[#adb2a4]">
            Headquartered in Hyderabad, Telangana, India. Use this form for
            general questions, venue offers, university outreach, media
            requests, or security reports.
          </p>
          <div className="mt-8 space-y-2 border-t border-[#292d22] pt-6 text-xs text-[#adb2a4]">
            <p>
              Looking for a commercial sponsorship or developer workshop?{' '}
              <Link href="/partners/request-proposal" className="text-[#d8ff00] underline underline-offset-4">
                Request a Partnership Proposal
              </Link>
            </p>
            <p>
              Want to join as a member?{' '}
              <Link href="/community/join" className="text-[#d8ff00] underline underline-offset-4">
                Complete Membership Application
              </Link>
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
