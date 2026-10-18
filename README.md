# Dedeane Ubud — Redesign

Single-page redesign of [dedeaneubud.com](https://dedeaneubud.com) (hotel & yoga retreat in Ubud, Bali), built with Next.js, TypeScript and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where things live

- `lib/content.ts` — all copy, rooms, reviews, gallery and contact details
- `components/` — one component per section (Hero, Intro, Experiences, Rooms, Retreat, Reviews, Gallery, Footer)
- `public/images/` — site photos, pre-converted to WebP
- `audit/ui-ux-audit.html` — UI/UX audit report (not deployed)

## Images on Vercel

Photos are stored as WebP (≈2.7 MB total). `next.config.ts` limits Next.js image optimisation to local `/images/**`, a small set of widths, one quality level and a one-year cache, so Vercel image usage stays low. `.vercelignore` keeps the audit report out of deployments.
