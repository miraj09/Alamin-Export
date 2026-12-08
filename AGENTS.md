# AGENTS.md — Al-Amin Export Website

> Agent-agnostic project instructions. Any AI coding agent (or human developer)
> working in this repository should read this file first, then the documents in
> `docs/`. This file is the single source of truth for how to work here.

## What this project is

The marketing + B2B inquiry website for **Al-Amin Export Ltd**, a 100%
export-oriented sweater manufacturer in Narayanganj, Bangladesh (est. June
2002). Buyers (fashion brands, importers, private-label startups) use it to
evaluate the factory and submit a structured production inquiry ("Production
Dossier"). It replaces the legacy WordPress site at alaminexport.com.

Design direction (approved): a hybrid of

- **Davaris Textiles (Greece)** — cinematic editorial surface: split-corner
  hero titles, swatch cards with hover texture close-ups, sticky range tabs,
  timeline carousel, branded loading animation, scroll-expanding Collections
  image.
- **Portugal Textile** — B2B spec substance: numbered `01 //` divisions,
  spec cards, Gauge Explorer, 5-step Production Dossier RFQ.

Full rationale: `docs/PRD.md` and `docs/DESIGN.md`.

## Stack

- **Next.js 16** (App Router, React 19, TypeScript strict)
- **Tailwind CSS v4** (CSS-first config in `src/app/globals.css`)
- No CMS, no database. All content lives in one typed data file:
  `src/data/content.ts`. Pages are statically generated.
- Fonts via `next/font/google`: Fraunces (display serif), Archivo (sans),
  IBM Plex Mono (spec labels).

## Commands

```bash
npm install        # install dependencies (Node >= 20)
npm run dev        # local dev server → http://localhost:3000
npm run build      # production build (must pass before delivery)
npm run start      # serve the production build
npm run lint       # ESLint (Next core-web-vitals + TypeScript)
npm run typecheck  # tsc --noEmit
```

Always run `npm run build` after changes and fix every error/warning you
introduced. Never deliver with a failing build.

## Repository map

```
AGENTS.md                  ← you are here
README.md                  ← human quick-start
docs/
  PRD.md                   ← product requirements, audience, scope, decisions
  ARCHITECTURE.md          ← routes, components, data flow, SEO/standards
  CONTENT.md               ← every fact used on the site + what the factory must confirm
  DESIGN.md                ← design system, motion spec, accessibility rules
src/
  app/                     ← App Router pages + sitemap.ts, robots.ts, manifest.ts
  components/              ← reusable UI (Header, Loader, ExpandCollections, …)
  data/content.ts          ← SINGLE SOURCE OF TRUTH for all site content
  lib/                     ← small helpers (seo metadata, json-ld)
public/
  images/                  ← Al-Amin's own photos (downloaded from their legacy site)
  humans.txt, .well-known/security.txt
```

## Content rules (non-negotiable)

1. **Only publish facts the factory has stated.** The verified fact set is in
   `docs/CONTENT.md`, sourced from a full audit of alaminexport.com
   (2026-12-07). Never invent capacity, machine counts, lead times, export
   markets, prices, or certifications.
2. **Known unknowns stay unpublished** until the factory confirms them:
   monthly capacity (legacy site writes an ambiguous "17,0000"), bulk lead
   time, machine count, export markets, certification scopes/validity,
   phone/WhatsApp number. The UI says "available on request" where needed;
   `docs/CONTENT.md` tracks the confirmation checklist.
3. **Edit content in `src/data/content.ts` only.** Do not hard-code copy,
   product names, specs, or contact details inside components/pages. If a
   fact appears in two places, it must come from the data file.
4. Company name is **Al-Amin Export Ltd** (the legacy About page misspells it
   "AI-Amin" — never reproduce that). Email: `info@alaminexport.com`.
   Address: Al-Amin Centre, Madani Nagar, Sanarpar, Siddirganj, Narayanganj,
   Bangladesh.

## Design & motion rules

- Palette and type are tokens in `src/app/globals.css` (`@theme`). Use the
  tokens (`bg-ivory`, `text-espresso`, `bg-gold`…), never raw hex in JSX.
- Motion is **gentle and purposeful**: photos stay in frame, headings are
  never cropped, sections never drift apart. No unasked zoom/outline/label
  effects. The two signature motions are specified in `docs/DESIGN.md`:
  1. **Branded loader** — first load only, ~1.5s, skippable, never blocks
     content for reduced-motion users.
  2. **Scroll-expanding Collections image** — pinned stage; the image grows
     from a small centred card to full viewport as the user scrolls, then
     releases into the range grid.
- Respect `prefers-reduced-motion` everywhere (CSS media query + JS checks).
- **No video-heavy pages** (client decision). Photography + CSS/JS motion
  only, except for the supplied looping homepage hero clip. Pause it for
  `prefers-reduced-motion`; do not add video to other pages without approval.
- Interactive elements need visible focus states and proper ARIA. Semantic
  landmarks (`header`, `main`, `footer`, `nav`) on every page; one `h1` per
  page.

## SEO & web standards (already wired — keep them working)

- `src/app/sitemap.ts` generates `/sitemap.xml` from the data file — new
  routes/ranges must be added there (ranges/process pages are automatic).
- `src/app/robots.ts`, `src/app/manifest.ts`, `src/app/opengraph-image.tsx`,
  `src/app/icon.svg`, `public/humans.txt`, `public/.well-known/security.txt`.
- Every page exports `metadata` (title, description, canonical, OpenGraph)
  via the helper in `src/lib/seo.ts`. JSON-LD (Organization, WebSite,
  BreadcrumbList) is emitted by `src/components/JsonLd.tsx`.
- Legacy WordPress URLs (`/index.php/...`) 301-redirect in `next.config.ts`.
  If routes change, update the redirects.
- `metadataBase` is `https://alaminexport.com`. Change it in
  `src/lib/seo.ts` if the site is deployed to a staging domain.

## The Production Dossier form

`/contact` hosts a 5-step inquiry form (Category → Quantity → Target price →
Deadline → Tech-pack). It currently composes a structured email to
`info@alaminexport.com` (mailto) and shows a success state — there is no
backend. To wire a real backend later, replace the submit handler in
`src/components/DossierForm.tsx` with a POST to your API route; keep the
step structure and validation. Tech-pack file upload is a placeholder input
until a backend exists (documented in the component).

## Working agreements

- Small, verifiable changes. After visual changes, screenshot-check the page
  (desktop + mobile widths) before claiming it matches the design.
- Keep earlier design decisions intact unless the client changes them; the
  decision log is in `docs/PRD.md`.
- When you change content facts, update `docs/CONTENT.md` in the same commit.
- When you change routes/components, update `docs/ARCHITECTURE.md`.
- Do not add dependencies without a reason recorded in `docs/ARCHITECTURE.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Public assets (refactored 2026-12-07)
- All site images live flat in `public/images/` (certification logos are `cert-*.png` in the same folder — no subfolders, no duplicate trees).
- Keep one file per image: before adding a photo, check `public/images/` for the same shot under another name.
- Every `/images/...` path referenced in `src/` must exist in `public/images/`; delete files nothing references.
