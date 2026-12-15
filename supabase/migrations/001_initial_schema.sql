-- HydBuilders Platform — Initial PostgreSQL / Supabase Schema
-- Covers all community, events, editorial CMS, partnerships, innovation, and governance tables.

create extension if not exists "pgcrypto";

-- Helper function for updated_at timestamps
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- 1. Users & Roles (extends auth.users)
create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text,
  role text not null default 'member' check (role in ('member', 'contributor', 'moderator', 'editor', 'admin', 'super_admin')),
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 2. Member Profiles
create table if not exists public.member_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  full_name text not null,
  email text not null,
  city text not null,
  organisation text not null,
  status_type text not null check (status_type in ('student', 'developer', 'engineer', 'founder', 'researcher', 'mentor', 'enthusiast')),
  experience_level text not null check (experience_level in ('beginner', 'intermediate', 'advanced', 'principal')),
  interests text[] not null default '{}',
  linkedin_url text,
  github_url text,
  website_url text,
  building_goal text not null,
  contribution_goal text not null,
  communication_consent boolean not null default false,
  application_status text not null default 'pending' check (application_status in ('pending', 'approved', 'waitlisted', 'archived')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);
create index if not exists idx_member_profiles_email on public.member_profiles(email);
create index if not exists idx_member_profiles_status on public.member_profiles(application_status);

-- 3. Events
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text,
  format text not null check (format in ('hackathon', 'workshop', 'meetup', 'conference', 'bootcamp', 'demo-day', 'tech-talk')),
  category text not null,
  summary text not null,
  overview text not null,
  agenda jsonb not null default '[]'::jsonb,
  prerequisites text[] not null default '{}',
  faqs jsonb not null default '[]'::jsonb,
  venue_name text,
  venue_address text,
  city text not null default 'Hyderabad',
  is_online boolean not null default false,
  starts_at timestamptz,
  ends_at timestamptz,
  capacity integer,
  registration_status text not null default 'draft' check (registration_status in ('draft', 'upcoming', 'open', 'waitlist', 'closed', 'completed', 'cancelled')),
  accessibility_notes text,
  qr_checkin_enabled boolean not null default false,
  is_featured boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);
create index if not exists idx_events_status on public.events(registration_status);
create index if not exists idx_events_starts_at on public.events(starts_at);

-- 4. Event Registrations
create table if not exists public.event_registrations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  user_id uuid references public.users(id) on delete set null,
  full_name text not null,
  email text not null,
  organisation text,
  role_title text,
  dietary_or_accessibility_notes text,
  status text not null default 'confirmed' check (status in ('confirmed', 'waitlisted', 'cancelled', 'attended')),
  ticket_code text not null unique default encode(gen_random_bytes(8), 'hex'),
  consent_accepted boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (event_id, email)
);
create index if not exists idx_event_reg_event on public.event_registrations(event_id);

-- 5. Attendance Records
create table if not exists public.attendance_records (
  id uuid primary key default gen_random_uuid(),
  registration_id uuid not null references public.event_registrations(id) on delete cascade,
  event_id uuid not null references public.events(id) on delete cascade,
  checked_in_at timestamptz not null default timezone('utc', now()),
  checked_in_by uuid references public.users(id) on delete set null,
  method text not null default 'qr' check (method in ('qr', 'manual'))
);

-- 6. Speakers
create table if not exists public.speakers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  title text,
  organisation text,
  bio text,
  topics text[] not null default '{}',
  linkedin_url text,
  github_url text,
  website_url text,
  is_published boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 7. Partners
create table if not exists public.partners (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  category text not null check (category in ('corporate', 'technology', 'university', 'startup', 'community', 'venue')),
  description text,
  website_url text,
  logo_asset_id uuid,
  is_confirmed boolean not null default false,
  is_published boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 8. Partnership Enquiries
create table if not exists public.partnership_enquiries (
  id uuid primary key default gen_random_uuid(),
  organisation_name text not null,
  contact_name text not null,
  contact_email text not null,
  role_title text,
  website_url text,
  partnership_types text[] not null default '{}',
  objectives text not null,
  timeline text,
  notes text,
  consent_accepted boolean not null default true,
  status text not null default 'new' check (status in ('new', 'reviewing', 'in_discussion', 'archived')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 9. Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  summary text not null,
  problem_statement text not null,
  technical_background text,
  proposed_solution text not null,
  architecture_notes text,
  tech_stack text[] not null default '{}',
  development_status text not null default 'prototype' check (development_status in ('idea', 'prototype', 'active', 'paused', 'open-source')),
  github_url text,
  demo_url text,
  docs_url text,
  collaboration_needs text,
  submitter_name text not null,
  submitter_email text not null,
  is_published boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 10. Project Contributors
create table if not exists public.project_contributors (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  user_id uuid references public.users(id) on delete set null,
  name text not null,
  role text not null,
  github_url text,
  created_at timestamptz not null default timezone('utc', now())
);

-- 11. Volunteer Applications
create table if not exists public.volunteer_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  city text not null,
  areas_of_interest text[] not null default '{}',
  availability text not null,
  experience text not null,
  linkedin_url text,
  consent_accepted boolean not null default true,
  status text not null default 'pending' check (status in ('pending', 'approved', 'waitlisted', 'archived')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 12. Speaker Applications
create table if not exists public.speaker_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  organisation text,
  role_title text,
  session_title text not null,
  format text not null check (format in ('tech-talk', 'workshop', 'panel', 'bootcamp', 'demo')),
  technology_track text not null,
  abstract text not null,
  key_takeaways text not null,
  linkedin_url text,
  github_url text,
  consent_accepted boolean not null default true,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'waitlisted', 'archived')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 13. Opportunities
create table if not exists public.opportunities (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null check (category in ('internship', 'hackathon', 'grant', 'technology-credits', 'fellowship', 'open-source', 'startup-programme')),
  organisation_name text not null,
  location text not null default 'Hyderabad / Remote',
  summary text not null,
  eligibility text,
  apply_url text,
  deadline timestamptz,
  is_published boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 14. Articles (Editorial Journal)
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null,
  summary text not null,
  content_markdown text not null,
  reading_time_minutes integer not null default 5,
  byline text not null default 'HydBuilders Editorial',
  tags text[] not null default '{}',
  seo_title text,
  seo_description text,
  status text not null default 'draft' check (status in ('draft', 'in_review', 'scheduled', 'published', 'archived')),
  scheduled_for timestamptz,
  published_at timestamptz,
  search_vector tsvector generated always as (
    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(summary, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(content_markdown, '')), 'C')
  ) stored,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);
create index if not exists idx_articles_search on public.articles using gin(search_vector);
create index if not exists idx_articles_status on public.articles(status);

-- 15. Newsletter Subscribers
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  source text not null default 'homepage',
  consent_accepted boolean not null default true,
  consent_timestamp timestamptz not null default timezone('utc', now()),
  status text not null default 'subscribed' check (status in ('subscribed', 'unsubscribed')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 16. Media Assets
create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  filename text not null,
  storage_path text not null unique,
  mime_type text not null,
  size_bytes bigint,
  alt_text text,
  uploaded_by uuid references public.users(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now())
);

-- 17. Contact Enquiries
create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  subject text not null,
  category text not null default 'general',
  message text not null,
  consent_accepted boolean not null default true,
  status text not null default 'new' check (status in ('new', 'in_progress', 'resolved', 'archived')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 18. Website Settings
create table if not exists public.website_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  description text,
  updated_by uuid references public.users(id) on delete set null,
  updated_at timestamptz not null default timezone('utc', now())
);

-- 19. Audit Logs
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);
create index if not exists idx_audit_logs_created on public.audit_logs(created_at desc);

-- Triggers for updated_at
do $$
declare
  t text;
begin
  for t in select unnest(array[
    'users', 'member_profiles', 'events', 'event_registrations', 'speakers',
    'partners', 'partnership_enquiries', 'projects', 'volunteer_applications',
    'speaker_applications', 'opportunities', 'articles', 'newsletter_subscribers',
    'contact_enquiries'
  ])
  loop
    execute format('drop trigger if exists trg_%I_updated_at on public.%I;', t, t);
    execute format('create trigger trg_%I_updated_at before update on public.%I for each row execute function public.set_updated_at();', t, t);
  end loop;
end;
$$;

-- Row Level Security (RLS)
alter table public.users enable row level security;
alter table public.member_profiles enable row level security;
alter table public.events enable row level security;
alter table public.event_registrations enable row level security;
alter table public.attendance_records enable row level security;
alter table public.speakers enable row level security;
alter table public.partners enable row level security;
alter table public.partnership_enquiries enable row level security;
alter table public.projects enable row level security;
alter table public.project_contributors enable row level security;
alter table public.volunteer_applications enable row level security;
alter table public.speaker_applications enable row level security;
alter table public.opportunities enable row level security;
alter table public.articles enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.media_assets enable row level security;
alter table public.contact_enquiries enable row level security;
alter table public.website_settings enable row level security;
alter table public.audit_logs enable row level security;

-- Helper to check admin/editor role
create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
as $$
  select exists (
    select 1 from public.users
    where id = auth.uid()
      and is_active = true
      and role in ('editor', 'moderator', 'admin', 'super_admin')
  );
$$;

-- Public read policies for published records
create policy "Public can view published events" on public.events for select using (registration_status != 'draft');
create policy "Public can view published articles" on public.articles for select using (status = 'published');
create policy "Public can view published projects" on public.projects for select using (is_published = true);
create policy "Public can view published opportunities" on public.opportunities for select using (is_published = true);
create policy "Public can view published speakers" on public.speakers for select using (is_published = true);
create policy "Public can view confirmed partners" on public.partners for select using (is_published = true and is_confirmed = true);

-- Staff full-access policies
create policy "Staff manage users" on public.users for all using (public.is_staff());
create policy "Staff manage members" on public.member_profiles for all using (public.is_staff());
create policy "Staff manage events" on public.events for all using (public.is_staff());
create policy "Staff manage registrations" on public.event_registrations for all using (public.is_staff());
create policy "Staff manage attendance" on public.attendance_records for all using (public.is_staff());
create policy "Staff manage speakers" on public.speakers for all using (public.is_staff());
create policy "Staff manage partners" on public.partners for all using (public.is_staff());
create policy "Staff manage partnership enquiries" on public.partnership_enquiries for all using (public.is_staff());
create policy "Staff manage projects" on public.projects for all using (public.is_staff());
create policy "Staff manage project contributors" on public.project_contributors for all using (public.is_staff());
create policy "Staff manage volunteer apps" on public.volunteer_applications for all using (public.is_staff());
create policy "Staff manage speaker apps" on public.speaker_applications for all using (public.is_staff());
create policy "Staff manage opportunities" on public.opportunities for all using (public.is_staff());
create policy "Staff manage articles" on public.articles for all using (public.is_staff());
create policy "Staff manage newsletter" on public.newsletter_subscribers for all using (public.is_staff());
create policy "Staff manage media" on public.media_assets for all using (public.is_staff());
create policy "Staff manage contact" on public.contact_enquiries for all using (public.is_staff());
create policy "Staff manage settings" on public.website_settings for all using (public.is_staff());
create policy "Staff view audit logs" on public.audit_logs for select using (public.is_staff());

-- Users can read their own profile
create policy "Users view own record" on public.users for select using (auth.uid() = id);
create policy "Members view own applications" on public.member_profiles for select using (auth.uid() = user_id);
create policy "Members view own registrations" on public.event_registrations for select using (auth.uid() = user_id);
