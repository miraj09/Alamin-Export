# Al-Amin Export — Website

The website of **Al-Amin Export Ltd**, a 100% export-oriented sweater
manufacturer in Narayanganj, Bangladesh (est. 2002). Built with Next.js 16,
React 19, TypeScript and Tailwind CSS v4.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm run start
```

Requires Node.js 20 or newer.

## Editing content

All text, products, specs and contact details live in **one file**:
[`src/data/content.ts`](src/data/content.ts). Change a product name, add a
style, or update the MOQ there and every page updates. Photos live in
`public/images/`.

Before publishing any new fact (capacity, lead times, certifications), read
the confirmation checklist in [`docs/CONTENT.md`](docs/CONTENT.md).

## Documentation

| Document | What it covers |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | Instructions for AI agents & developers — read first |
| [`docs/PRD.md`](docs/PRD.md) | Product requirements, audience, scope, decision log |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Routes, components, data flow, SEO & standards |
| [`docs/CONTENT.md`](docs/CONTENT.md) | Every fact on the site + factory confirmation checklist |
| [`docs/DESIGN.md`](docs/DESIGN.md) | Design system, motion spec, accessibility rules |

## Highlights

- Branded loading animation (first load, ~1.5s)
- Scroll-expanding Collections image on the homepage
- Interactive Gauge Explorer (5GG–14GG)
- Six product ranges with spec tables and hover stitch close-ups
- 5-step Production Dossier inquiry form
- Full SEO set: sitemap, robots, manifest, OpenGraph image, JSON-LD,
  legacy-URL redirects
