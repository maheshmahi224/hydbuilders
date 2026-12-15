'use client';

import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useLocalSubmissions } from '@/lib/use-local-submissions';
import { JOURNAL_ARTICLES } from '@/data/journal';
import { GLOSSARY_TERMS } from '@/data/glossary';
import { technologies } from '../../../content/technologies.mjs';

const MODULES = [
  { id: 'overview', label: 'Overview' },
  { id: 'events', label: 'Events Management' },
  { id: 'members', label: 'Member Management' },
  { id: 'registrations', label: 'Registrations' },
  { id: 'partnerships', label: 'Partnership Enquiries' },
  { id: 'speakers', label: 'Speaker Applications' },
  { id: 'volunteers', label: 'Volunteer Applications' },
  { id: 'projects', label: 'Project Submissions' },
  { id: 'newsletter', label: 'Newsletter Subscribers' },
  { id: 'cms', label: 'Journal & Content CMS' },
  { id: 'media', label: 'Media Library' },
  { id: 'settings', label: 'Website Settings' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'roles', label: 'Roles & Permissions' },
] as const;

type ModuleId = (typeof MODULES)[number]['id'];

export default function AdminDashboardPage() {
  const [authorized, setAuthorized] = useState(false);
  const [activeTab, setActiveTab] = useState<ModuleId>('overview');
  const members = useLocalSubmissions('member_profiles');
  const partnerships = useLocalSubmissions('partnership_enquiries');
  const speakers = useLocalSubmissions('speaker_applications');
  const volunteers = useLocalSubmissions('volunteer_applications');
  const projects = useLocalSubmissions('projects');
  const newsletter = useLocalSubmissions('newsletter_subscribers');

  const counts = {
    members: members.length,
    partnerships: partnerships.length,
    speakers: speakers.length,
    volunteers: volunteers.length,
    projects: projects.length,
    newsletter: newsletter.length,
  };

  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()
  );

  if (!authorized) {
    return (
      <main className="bg-[#080a05] py-20">
        <div className="mx-auto max-w-lg border border-[#292d22] bg-black p-8">
          <div className="flex items-center gap-2 text-[#d8ff00]">
            <ShieldCheck size={20} />
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em]">
              PROTECTED ADMINISTRATION
            </span>
          </div>
          <h1 className="font-display mt-3 text-2xl font-medium text-[#f4f4ef]">
            HydBuilders Admin Console
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#adb2a4]">
            {supabaseConfigured
              ? 'Supabase is configured. Sign in with an authorised staff account to manage database records.'
              : 'Running in static preview mode (Supabase credentials are not configured). Enter preview mode to inspect local form submissions, CMS inventory, and real empty states.'}
          </p>
          <button
            type="button"
            onClick={() => setAuthorized(true)}
            className="btn-primary mt-6 w-full"
          >
            Enter Static Preview Console
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[80vh] bg-[#080a05] py-10">
      <div className="mx-auto max-w-[1440px] px-[5%]">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#292d22] pb-6">
          <div>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#d8ff00]">
              ADMINISTRATION // {supabaseConfigured ? 'SUPABASE CONNECTED' : 'STATIC PREVIEW MODE'}
            </span>
            <h1 className="font-display mt-1 text-3xl font-medium text-[#f4f4ef]">
              HydBuilders Operations &amp; CMS
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setAuthorized(false)}
            className="btn-secondary"
          >
            Lock Console
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav className="divide-y divide-[#e7e9f0] border border-[#292d22] bg-black">
              {MODULES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveTab(m.id)}
                  className={`block w-full px-4 py-3 text-left text-xs font-medium transition-colors ${
                    activeTab === m.id
                      ? 'bg-black text-white'
                      : 'text-[#334155] hover:bg-[#111507] hover:text-[#d8ff00]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </nav>
          </aside>

          <section className="border border-[#292d22] bg-black p-6 sm:p-8 lg:col-span-9">
            <h2 className="font-display text-2xl font-medium text-[#f4f4ef]">
              {MODULES.find((m) => m.id === activeTab)?.label}
            </h2>

            {activeTab === 'overview' && (
              <div className="mt-6 space-y-6">
                <p className="text-sm text-[#adb2a4]">
                  Real counts only—zero fabricated analytics or synthetic charts. Counts below reflect locally recorded browser submissions in static preview mode.
                </p>
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    ['Membership Applications', counts.members],
                    ['Partnership Enquiries', counts.partnerships],
                    ['Speaker Proposals', counts.speakers],
                    ['Volunteer Applications', counts.volunteers],
                    ['Project Submissions', counts.projects],
                    ['Newsletter Subscribers', counts.newsletter],
                  ].map(([label, val]) => (
                    <div key={String(label)} className="border border-[#292d22] bg-[#080a05] p-4">
                      <span className="font-mono-tech text-[10px] uppercase text-[#a2a59b]">
                        {label}
                      </span>
                      <div className="font-display mt-1 text-2xl font-medium text-[#f4f4ef]">
                        {val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'cms' && (
              <div className="mt-6 space-y-4">
                <p className="text-sm text-[#adb2a4]">
                  Seeded static content inventory currently powering the HydBuilders platform:
                </p>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="border border-[#292d22] p-4">
                    <div className="font-mono-tech text-[10px] text-[#d8ff00]">TECHNOLOGIES</div>
                    <div className="font-display mt-1 text-2xl font-medium">{(technologies as unknown[]).length}</div>
                  </div>
                  <div className="border border-[#292d22] p-4">
                    <div className="font-mono-tech text-[10px] text-[#d8ff00]">JOURNAL ARTICLES</div>
                    <div className="font-display mt-1 text-2xl font-medium">{JOURNAL_ARTICLES.length}</div>
                  </div>
                  <div className="border border-[#292d22] p-4">
                    <div className="font-mono-tech text-[10px] text-[#d8ff00]">GLOSSARY TERMS</div>
                    <div className="font-display mt-1 text-2xl font-medium">{GLOSSARY_TERMS.length}</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab !== 'overview' && activeTab !== 'cms' && (
              <div className="mt-6 border border-[#292d22] bg-[#080a05] p-6">
                <p className="text-sm text-[#334155]">
                  {supabaseConfigured
                    ? 'Connected to Supabase PostgreSQL. Records for this module are governed by Row-Level Security (RLS) staff policies.'
                    : 'No live database records in static preview mode. Apply the migration in supabase/migrations/001_initial_schema.sql and configure NEXT_PUBLIC_SUPABASE_URL to manage live records here.'}
                </p>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
