# Architecture — Al-Amin Export Website

## Stack

- **Next.js 16** App Router, **React 19**, **TypeScript** (strict)
- **Tailwind CSS v4** — CSS-first; theme tokens in `src/app/globals.css`
- Static generation for every page (`generateStaticParams` for dynamic
  segments). No server runtime dependencies, no database, no CMS.
- Fonts: Fraunces / Cormorant Garamond / Archivo / IBM Plex Mono via `next/font/google`
  (self-hosted at build time).

## Data flow

```
src/data/content.ts   ← single source of truth (typed)
        │
        ├── src/app/**/page.tsx        (server components render pages)
        ├── src/components/*.tsx       (client islands: loader, explorer, form…)
        ├── src/app/sitemap.ts         (routes derived from data)
        └── src/lib/seo.ts, JsonLd     (metadata + structured data)
```

Rule: components receive data via props/imports from `content.ts`; no copy
is hard-coded in JSX. Changing a fact = one edit in `content.ts`.

## Routes

| Route | File | Rendering |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Static |
| `/products` | `src/app/products/page.tsx` | Static |
| `/products/[range]` | `src/app/products/[range]/page.tsx` | SSG ×6 (`generateStaticParams`) |
| `/process` | `src/app/process/page.tsx` | Static |
| `/process/[step]` | `src/app/process/[step]/page.tsx` | SSG ×6 |
| `/company` | `src/app/company/page.tsx` | Static |
| `/compliance` | `src/app/compliance/page.tsx` | Static |
| `/lookbook` | `src/app/lookbook/page.tsx` | Static |
| `/contact` | `src/app/contact/page.tsx` | Static + client form |
| 404 | `src/app/not-found.tsx` | Static |

Range slugs: `menswear`, `ladieswear`, `christmas-jumpers`,
`knitted-accessories`, `dog-jumpers`, `homeware`.
Process slugs: `design-sampling`, `yarn-sourcing`, `knitting`,
`finishing-qc`, `labeling-packing`, `embroidery`.

The Company page includes the Al-Amin Centre building photo, a lazy-loaded
Google Maps embed, and an external link using the factory pin in
`site.factoryMapEmbedUrl` and `site.factoryMapUrl`; the displayed address
comes from `site.address`.

## Components (`src/components/`)

| Component | Type | Responsibility |
| --- | --- | --- |
| `Header` | Client | Sticky, full-width nav; starts as tinted glass over the hero, with blur and color increasing with scroll before switching to paper after the hero |
| `HeroCursor` | Client | Hero-scoped outlined gold cursor with a gold headline highlight; disabled for coarse pointers and reduced-motion preferences |
| `HeroVideo` | Client | Muted, looping homepage hero video with poster fallback; skipped on slow or data-saving connections and paused for reduced-motion preferences |
| `Footer` | Server | Real links only, contact summary, collaboration band slot |
| `Loader` | Client | Branded intro (first load/session, reduced-motion safe) |
| `Reveal` | Client | IntersectionObserver fade/rise wrapper |
| `SplitHero` | Server | Davaris-style split-corner page hero with cover/full-frame image, overlay, and consistent Cormorant Garamond title styling |
| `ExpandCollections` | Client | Scroll-expanding image with a two-viewport full-size hold → range grid (homepage) |
| `RangeCard` | Server | Range card with a zooming photo on hover |
| `StyleCard` | Server | Product style card (zooming photo, name, yarn, gauge, Contact Us link) |
| `RangeTabs` | Client | Sticky pill tabs on Products hub |
| `GaugeExplorer` | Client | 5–14GG interactive stitch explorer |
| `SpecTable` | Server | Mono spec rows |
| `Timeline` | Client | Company story year switcher |
| `CertCard` | Server | Compliance certification logo, report link, and scope note |
| `DossierForm` | Client | 5-step inquiry form (mailto submit in v1) |
| `JsonLd` | Server | Organization / WebSite / BreadcrumbList structured data |
| `CollaborationBand` | Server | "Let's start a new collaboration" CTA band |

## SEO & web standards

- `src/lib/seo.ts` — `siteUrl`, `pageMetadata()` helper (title template,
  description, canonical, OpenGraph, Twitter card).
- `src/app/sitemap.ts` — all routes + lastModified; range/process URLs
  derived from `content.ts`.
- `src/app/robots.ts` — allow all, sitemap reference.
- `src/app/manifest.ts` — PWA manifest (name, theme colour, icons).
- `src/app/opengraph-image.tsx` — generated 1200×630 social image.
- `src/app/icon.svg` — favicon (yarn-bar mark).
- `public/humans.txt`, `public/.well-known/security.txt`.
- JSON-LD: Organization (with foundingDate 2002, address, email), WebSite,
  BreadcrumbList on inner pages.
- `next.config.ts`: security headers (nosniff, referrer policy, frame
  options, permissions policy), AVIF/WebP images, and 301 redirects from
  every legacy WordPress URL (`/index.php/...`) to its new route.

## Images

`public/images/` holds Al-Amin's photos downloaded from the legacy site
(hero banner, process, building, and gallery product shots). They are served
through `next/image`; process and Lookbook images are selected in
`content.ts`. Process heroes and selected Lookbook photos preserve their full
frame. Keep file names stable or update `content.ts`.

## Accessibility

- Semantic landmarks, skip-to-content link, one `h1` per page, logical
  heading order.
- Visible two-tone focus rings (`:focus-visible`), ARIA labels on icon controls,
  `aria-expanded` on the mobile menu, labelled form fields with error text.
- `prefers-reduced-motion`: loader skipped, expanding image rendered at
  full size, reveals become instant.
- Colour contrast: WCAG AA text pairs are used for light and dark surfaces;
  gold text is reserved for charcoal/forest surfaces and gold controls use
  forest text.

## Performance notes

- All pages static; client JS limited to interactive islands.
- Images via `next/image` with explicit sizes; hero image `priority`.
- No webfont layout shift (`next/font` with `display: swap` + fallbacks).
- Scroll effects use `requestAnimationFrame` + passive listeners; the
  expanding-image section animates `transform`/`width` via CSS variables
  set from a single scroll handler.

## Dependencies (and why)

| Package | Why |
| --- | --- |
| `next`, `react`, `react-dom` | Framework |
| `tailwindcss`, `@tailwindcss/postcss` | Styling (v4 CSS-first) |
| `typescript`, `@types/*` | Type safety |
| `eslint`, `eslint-config-next` | Linting (core-web-vitals + TS rules) |

No animation library: motion is hand-rolled CSS/JS for full control of the
signature effects and a smaller bundle. Revisit only if a future effect
needs physics-based animation.
