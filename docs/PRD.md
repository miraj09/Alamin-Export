# PRD — Al-Amin Export Website

**Status:** v1 built 2026-12-07 · **Owner:** Miraz (developer) for Al-Amin Export Ltd

## 1. Background

Al-Amin Export Ltd is a 100% export-oriented sweater factory in Siddirganj,
Narayanganj, Bangladesh, established June 2002. Its legacy WordPress site
(alaminexport.com) undersells it: lorem-ipsum blocks, an unedited
furniture-theme demo page live at `/services/`, a default "Hello world!"
blog post, no phone number, and commercially vital facts (gauges, MOQ,
sample lead time, Shima Seiki machinery) buried on inner pages.

A full audit of the legacy site (20 pages) and of the design reference
Davaris Textiles (38 URLs, 27 broken) was completed on 2026-12-07. This
rebuild uses only audited facts (see `CONTENT.md`).

## 2. Goal

A world-class B2B website that makes an international knitwear buyer think:
*"This factory is engineered, credible, and easy to start an order with."*

Success looks like:

- A buyer understands within one scroll: what Al-Amin makes (6 ranges),
  at what gauges, with what MOQ and sample speed, on what machines.
- A buyer can self-qualify (Gauge Explorer, spec tables, compliance wall)
  and submit a structured inquiry (Production Dossier) in under 3 minutes.
- The site feels premium and unique — not a template — while staying fast
  and maintainable by one developer + AI agents.

## 3. Audience

| Audience | Needs |
| --- | --- |
| Fashion brand sourcing managers (EU/US) | Capability proof, gauges, MOQ, compliance, fast inquiry |
| Private-label / startup labels | Low MOQ clarity, sample process, tech-pack guidance |
| Importers / buying houses | Range breadth, seasonal (Christmas) strength, contact speed |

## 4. Design direction (approved)

Hybrid of two audited references:

- **Davaris Textiles (Greece)** — cinematic editorial surface: ivory/espresso
  palette, split-corner hero titles, swatch cards with hover texture
  close-ups, sticky range tabs, timeline carousel, branded loader,
  scroll-expanding Collections image, persistent inquiry pill.
- **Portugal Textile** — spec substance: numbered `01 //` divisions, spec
  cards, Gauge Explorer, 5-step Production Dossier RFQ.

Concept line: **"The Sweater, Engineered — Since 2002."** Hero line:
"Sweaters that inspire." Closing line: "From yarn to your label."

## 5. Scope (v1)

### Pages

| Route | Purpose |
| --- | --- |
| `/` | Cinematic hero, spec strip, expanding Collections, range grid, Gauge Explorer, process divisions, compliance teaser, Contact Us CTA |
| `/products` | Products hub — six ranges, sticky tabs, spec bar |
| `/products/[range]` ×6 | Range pages: split hero, style cards (zoom-on-hover), spec table, Contact Us links |
| `/process` | Process hub — five numbered divisions |
| `/process/[step]` ×4 | Design & Sampling, Knitting, Finishing & QC, Embroidery — perks + spec card |
| `/company` | Story timeline (2002 → Today → Next), departments, factory facts |
| `/compliance` | Certification card wall + real QC practices |
| `/lookbook` | Gallery with captions + specs (replaces legacy Gallery) |
| `/contact` | 5-step Production Dossier form + routed contact details |

### Features

- Branded loading animation (first load only)
- Scroll-expanding Collections image (pinned, grows to full viewport)
- Gauge Explorer (5/7/10/12/14GG, stitch + weight + best use)
- "Contact Us" style links deep-link to the inquiry form with the selected style
- SEO/standards set: sitemap, robots, manifest, OG image, JSON-LD,
  canonical metadata, legacy 301 redirects, security headers
- Accessibility: semantic landmarks, focus states, reduced-motion support

### Out of scope (v1)

- CMS / admin panel (content edits happen in `src/data/content.ts`)
- E-commerce checkout (B2B inquiry only)
- Form backend (mailto composition; API wiring documented in `AGENTS.md`)
- Multi-language (English only; legacy site is English-only)

## 6. Content policy

Only audited, factory-stated facts are published. Unconfirmed items
(capacity figure, bulk lead time, machine count, export markets,
certification validity, phone/WhatsApp) are listed in `CONTENT.md` and
must be confirmed by the factory before they appear on the site. Style
cards show representative styles from the factory's published categories;
the factory should supply the final style list and photography.

## 7. Decision log

| Date | Decision | By |
| --- | --- | --- |
| 2026-12-07 | Worldwide design references only; unique design required | Miraz |
| 2026-12-07 | Hybrid direction: Davaris surface + Portugal spec substance | Miraz (approved via previews) |
| 2026-12-07 | No video-heavy site like Davaris; photography + motion instead | Miraz |
| 2026-12-07 | Keep Davaris-style page loading animation | Miraz |
| 2026-12-07 | Product list pages follow Davaris collection template, with real specs on-page | Miraz |
| 2026-12-07 | Homepage Collections keeps the scroll-expanding image effect (small → full viewport) | Miraz |
| 2026-12-07 | Nav label "Products"; section heading "The Collections" | Miraz (working assumption) |
| 2026-12-07 | Next.js + Tailwind, docs-first incl. agent-agnostic `AGENTS.md`, sitemap/robots/etc. | Miraz |

## 8. Launch checklist (before pointing the real domain)

1. Factory confirms the `CONTENT.md` checklist (capacity, certs, phone…).
2. Replace representative style cards with the factory's final style list +
   photography; add factory floor photography.
3. Wire the Dossier form to a real backend/email service; enable tech-pack
   upload storage.
4. Verify certification scopes; add certificate numbers/dates or remove cards.
5. Test redirects from every legacy URL; submit sitemap to Search Console.
6. Performance pass (Lighthouse ≥ 90 mobile), accessibility pass.
