import { notFound } from 'next/navigation';
import Link from 'next/link';

const ACCOUNT_SECTIONS: Record<string, { title: string; description: string; actionLabel: string; actionHref: string }> = {
  profile: {
    title: 'Member Profile',
    description: 'Manage your builder profile, technical interests, and public links once Supabase Authentication is connected.',
    actionLabel: 'Update Membership Application',
    actionHref: '/community/join',
  },
  events: {
    title: 'My Event Registrations',
    description: 'Confirmed event tickets, QR check-in codes, and calendar exports will appear here when you register for published events.',
    actionLabel: 'Browse Events',
    actionHref: '/events',
  },
  projects: {
    title: 'My Submitted Projects',
    description: 'Track your submitted prototypes, open-source repositories, and collaboration requests.',
    actionLabel: 'Submit a Project',
    actionHref: '/projects/submit',
  },
  applications: {
    title: 'Applications & Proposals',
    description: 'Review your membership, volunteer, and speaker proposals.',
    actionLabel: 'Propose a Session',
    actionHref: '/community/speakers',
  },
  preferences: {
    title: 'Communication & Consent Preferences',
    description: 'Manage newsletter dispatches and event notification consent.',
    actionLabel: 'Manage Newsletter Opt-In',
    actionHref: '/#newsletter',
  },
};

export function generateStaticParams() {
  return Object.keys(ACCOUNT_SECTIONS).map((slug) => ({ slug }));
}

export default async function AccountSubpage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = ACCOUNT_SECTIONS[slug];
  if (!page) notFound();

  return (
    <main className="bg-[#080a05] py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-[5%]">
        <div className="eyebrow">
          <span className="dot" />
          ACCOUNT / {slug.toUpperCase()}
        </div>
        <h1 className="font-display mt-4 text-3xl font-medium text-[#f4f4ef] sm:text-4xl">
          {page.title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#adb2a4]">
          {page.description}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={page.actionHref} className="btn-primary">
            {page.actionLabel}
          </Link>
          <Link href="/account" className="btn-secondary">
            Back to Account
          </Link>
        </div>
      </div>
    </main>
  );
}
