# EXVORIQ — DESIGN. FABRICATE. EXECUTE.

Production-ready Next.js App Router website for **EXVORIQ**, an exhibition stall design, custom structure fabrication, booth production, and on-site execution studio.

## Tech Stack

- **Framework:** Next.js (App Router), React, TypeScript
- **Styling:** Tailwind CSS v4 with custom architectural tokens (`#F3F0E9`, `#FFFFFF`, `#171716`, `#252522`, `#B5A184`, `#8A8983`, `#DCD7CF`)
- **Typography:** Playfair Display, DM Serif Display, Cormorant Garamond, Manrope, Inter, Space Grotesk, IBM Plex Mono via `next/font/google`
- **Motion:** GSAP + ScrollTrigger with `prefers-reduced-motion` support
- **Forms & Validation:** React Hook Form + Zod + `@hookform/resolvers`
- **Icons:** Lucide React + custom EXVORIQ geometric SVG logo (`src/components/brand/ExvoriqLogo.tsx`)

## Routes

- `/` — Home (Hero, Capability Strip, About Preview, 6-Service Grid, Featured Concept Showcase, 5-Step Process Timeline, 8-Sector Industries Grid, Why EXVORIQ, Final CTA)
- `/about` — Studio Story, Vision, Mission, and Five Core Values
- `/services` — Connected 5-stage Delivery Workflow & 6 Detailed Service Disciplines
- `/work` — Interactive Category Filtering, Editorial Layout, and Project Detail Modal with Image Gallery (all concept studies clearly labeled as Conceptual Visualizations)
- `/industries` — 8 Dedicated Sector Blueprints with varied editorial compositions
- `/contact` — Direct clickable phone (`8180002119`) & email (`exvoriqaiw000@gmail.com`) plus validated 11-field Project Brief form connected to `POST /api/contact`

## Environment Variables & Deployment (Vercel)

Copy `.env.example` to `.env.local` (or configure Environment Variables in Vercel Project Settings):

```bash
NEXT_PUBLIC_SITE_URL=https://exvoriq.com

# Recommended email delivery via Resend (https://resend.com)
RESEND_API_KEY=
CONTACT_FROM_EMAIL=EXVORIQ Inquiries <inquiries@exvoriq.com>
CONTACT_TO_EMAIL=exvoriqaiw000@gmail.com

# Optional persistent storage via Supabase
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
```

### Inquiry Endpoint Behavior (`/api/contact`)

- Validates all fields with Zod (`src/lib/validations.ts`) and enforces honeypot + submission timing + per-instance rate limiting.
- If `RESEND_API_KEY` is configured, dispatches a formatted HTML project brief to `CONTACT_TO_EMAIL`.
- If `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are configured, inserts the brief into `public.project_inquiries`:
  ```sql
  create table if not exists public.project_inquiries (
    id uuid primary key default gen_random_uuid(),
    reference_id text not null,
    full_name text not null,
    company_name text not null,
    email text not null,
    phone text not null,
    project_type text not null,
    event_name text not null,
    event_date text not null,
    booth_size text not null,
    project_location text not null,
    estimated_budget text not null,
    project_description text not null,
    created_at timestamptz not null default now()
  );
  ```
- When neither integration is configured, the endpoint records inquiries locally in `data/inquiries.json` (in writable environments) and transparently informs the user that live email dispatch credentials are not active so nothing is falsely claimed as sent.

## Local Development & Verification

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
```
build on najish
