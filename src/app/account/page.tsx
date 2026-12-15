'use client';

import Link from 'next/link';
import { useLocalSubmissions } from '@/lib/use-local-submissions';

const ACCOUNT_TABS = [
  { label: 'Overview', href: '/account' },
  { label: 'Profile', href: '/account/profile' },
  { label: 'Events', href: '/account/events' },
  { label: 'Projects', href: '/account/projects' },
  { label: 'Applications', href: '/account/applications' },
  { label: 'Preferences', href: '/account/preferences' },
];

export default function AccountPage() {
  const memberships = useLocalSubmissions('member_profiles');
  const projects = useLocalSubmissions('projects');
  const newsletter = useLocalSubmissions('newsletter_subscribers');

  return (
    <main className="bg-[#080a05] py-14 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-[5%]">
        <div className="eyebrow">
          <span className="dot" />
          MEMBER ACCOUNT
        </div>
        <h1 className="font-display mt-3 text-4xl font-medium tracking-[-0.03em] text-[#f4f4ef]">
          Builder Workspace
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#adb2a4]">
          View your locally recorded applications, project submissions, and
          communication preferences. Connect Supabase Authentication for
          cross-device member sign-in.
        </p>

        <nav className="mt-8 flex flex-wrap gap-2 border-b border-[#292d22] pb-4">
          {ACCOUNT_TABS.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="border border-[#292d22] bg-black px-3.5 py-2 text-xs font-medium text-[#f4f4ef] hover:border-[#d8ff00] hover:text-[#d8ff00]"
            >
              {t.label}
            </Link>
          ))}
        </nav>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="border border-[#292d22] bg-black p-6">
            <span className="font-mono-tech text-[10px] uppercase text-[#545f78]">
              MEMBERSHIP APPLICATIONS
            </span>
            <div className="font-display mt-2 text-3xl font-medium text-[#f4f4ef]">
              {memberships.length}
            </div>
            <p className="mt-1 text-xs text-[#a2a59b]">
              Recorded in this browser
            </p>
          </div>

          <div className="border border-[#292d22] bg-black p-6">
            <span className="font-mono-tech text-[10px] uppercase text-[#545f78]">
              SUBMITTED PROJECTS
            </span>
            <div className="font-display mt-2 text-3xl font-medium text-[#f4f4ef]">
              {projects.length}
            </div>
            <p className="mt-1 text-xs text-[#a2a59b]">
              Recorded in this browser
            </p>
          </div>

          <div className="border border-[#292d22] bg-black p-6">
            <span className="font-mono-tech text-[10px] uppercase text-[#545f78]">
              NEWSLETTER OPT-INS
            </span>
            <div className="font-display mt-2 text-3xl font-medium text-[#f4f4ef]">
              {newsletter.length}
            </div>
            <p className="mt-1 text-xs text-[#a2a59b]">
              Recorded in this browser
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
