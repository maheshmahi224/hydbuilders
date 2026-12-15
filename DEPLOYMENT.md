# HydBuilders Deployment & Configuration Guide

HydBuilders is built as a **100% static Next.js App Router** application (`output: 'export'`), producing a complete static bundle in `out/` suitable for Vercel, Cloudflare Pages, Netlify, GitHub Pages, or any static CDN.

## Build & Local Verification

```bash
npm install
npm run lint
npm run build
```

The static build outputs all pre-rendered HTML, CSS, JavaScript, `sitemap.xml`, and `robots.txt` into `out/`.

## Optional Environment Variables

Copy `.env.example` to `.env.local` if deploying with custom canonical URLs or optional client-side Supabase persistence:

- `NEXT_PUBLIC_SITE_URL`: Canonical origin used for Open Graph metadata, `sitemap.xml`, and `robots.txt`.
- `NEXT_PUBLIC_SUPABASE_URL` & `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Optional. When configured, public forms (Newsletter, Membership, Partnership Enquiries, Volunteer, Speaker, Project Submission, Contact) persist directly to Supabase REST endpoints governed by Row-Level Security (RLS). When unconfigured, forms validate with Zod + React Hook Form and store submissions locally in browser `localStorage` for static preview.

## Database Schema Reference

A complete PostgreSQL / Supabase migration is included at `supabase/migrations/001_initial_schema.sql`, covering all 19 community, events, CMS, partnerships, and audit tables with RLS policies.
