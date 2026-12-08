# Design System — Al-Amin Export

Direction: **Direction B (Technical Spec) as the base + Direction A
(Cinematic Editorial) hero**, with heritage chapter storytelling on the
Company page. References audited 2026-12-07: Davaris Textiles (surface),
Portugal Textile (spec substance).

## Colour tokens (`src/app/globals.css` → `@theme`)

Use a **60/30/10 balance** across the interface: ivory/paper for the main
surfaces, espresso/charcoal/forest for text and dark sections, and gold for
focused accents and calls to action. Product and yarn swatches retain their
individual garment colours.

| Token | Hex | Use |
| --- | --- | --- |
| `ivory` | `#FFFDF2` | Light background, text on dark |
| `paper` | `#F7F5F0` | Spec-section background |
| `espresso` | `#7B5E4C` | Primary ink, cinematic hero |
| `charcoal` | `#1A1D21` | Spec ink, dark spec cards |
| `forest` | `#1E3A2F` | Dark sections, interactive links and active states |
| `gold` | `#C5A253` | Accent, calls to action, selected states |
| `cream` | `#F3EDE2` | Text on forest |
| `line` | `#E7DCC4` | Hairlines on ivory |
| `mist` | `#E9E2D4` | Muted surfaces |
| `sage` | `#8A9B7C` | Yarn and product swatches |

Rule: components use tokens, never raw hex. Brand colours stay fixed in
both light sections and dark sections (no dark-mode inversion — this is a
brand site, not an app UI).

Text colour is chosen for contrast, not just palette balance: use espresso
or forest on ivory/paper, and ivory on espresso/charcoal. Gold text is for
forest or charcoal surfaces; on espresso it is a decorative accent only.
Keep text at WCAG AA contrast (4.5:1 for normal text, 3:1 for large text),
including muted labels and placeholders.

## Typography

| Role | Font | Notes |
| --- | --- | --- |
| Display | **Fraunces** (serif) | Hero headlines, split-corner titles, chapter headings. Light/medium weights, tight leading. |
| Company hero | **Playfair Display** (serif) | Company split-corner title; loaded locally through `next/font/google`. |
| Body / UI | **Archivo** (sans) | Headlines in spec sections are Archivo 800 uppercase; body 400/500. |
| Spec labels | **IBM Plex Mono** | `01 //` numbering, spec tables, eyebrows, data. Uppercase, tracked. |

Type scale: hero 56–84px (clamp), section titles 36–54px, card titles
17–20px, body 16–19px, labels 11–13px.

## Signature components

- **Split-corner hero** (Davaris): two words pinned to opposite bottom
  corners of a photographic band ("Sweater / Collections"), small tracked
  eyebrow top-left. Used on every inner page. Process capability heroes
  and selected Lookbook photos preserve their full photo frame rather than
  cropping it. The Company hero uses a lighter photo overlay and Playfair
  Display title so the building remains visible.
- **Spec cards**: bordered paper cards, mono eyebrow + bold value
  (SINCE 2002 · MOQ 300/colour · SAMPLE ≈7 days).
- **Numbered divisions**: `01 // DESIGN & SAMPLING` mono rows with arrows.
- **Swatch/style cards**: subtly rounded cards; product photography fills the
  card and zooms to 1.10 over 1s on hover. Name + yarn/gauge below; "Contact
  Us" link.
- **Sticky range tabs**: pill tab bar sticks under the header on Products.
- **Stacked stat cards**: overlapping stat blocks (Company page) — real
  numbers only.
- **Collaboration band**: espresso band, "Let's start a new collaboration"
  + dossier CTA, above the footer on every page.
- **Persistent inquiry button**: gold "CONTACT US →" with forest text in the
  header.

## Motion spec

Principles: gentle, purposeful, reversible. Photos stay in frame; headings
never crop; sections never drift apart. All motion respects
`prefers-reduced-motion`.

1. **Loader** (Davaris-style): espresso overlay; wordmark fades in, five
   yarn-colour bars sweep up, tagline fades; curtain lifts after ~1.5s.
   First load per session only (`sessionStorage`), click/Escape skips,
   skipped entirely for reduced motion and on repeat navigation.
2. **Hero settle**: hero image scales 1.06 → 1 over 1.2s ease-out; headline
   lines rise with stagger; no parallax that crops content.
3. **Scroll-expanding Collections image** (homepage, client-specified):
   - Track height ≈ 360vh on mobile and 440vh from `md` up. Stage is
     `position: sticky`.
   - Image starts ≈44% × 36% of the stage, centred, radius 20px.
   - Scroll progress (rAF, eased) grows it to 100% × 100%, radius → 0;
     inner image settles scale 1.18 → 1 so the photo never jumps.
   - Once full-size, hold the pinned image for two viewport-height scrolls:
     reveal a second range photo on the first, then release into the six-range
     grid after the second.
   - Split-corner title fades in from 55% progress; CTA pill from 82%.
   - Reduced motion: image renders full-size, no pin growth.
4. **Reveals**: sections fade-rise 24px, 600ms, staggered 80–120ms; product
   range and style cards also expand from the centre outwards with a 1.1s
   clip-path transition, triggered when at least 40% of a card enters view.
   Reveals run once (IntersectionObserver, unobserve after reveal);
   reduced-motion users see cards immediately.
5. **Gauge Explorer**: stitch width/colour transitions 500ms on gauge tap;
   label cross-fades. Keyboard operable (buttons, `aria-pressed`).
6. **Card hover**: product photos zoom gently; no color-stripe overlay.
7. **Yarn swatches**: five striped bars wipe in from left to right with an
   overlapping stagger when the homepage swatch panel enters view; reduced-
   motion users see the bars immediately.
8. **Button hover**: enabled buttons and pill-shaped CTA links fill from the
   center outward over 360ms. Gold buttons fill forest; other buttons fill
   gold. Disabled controls and reduced-motion users get no animated fill.

## Layout

- Max content width 1280px; page padding 20px mobile / 56px desktop.
- Grid: range cards 3 cols desktop, 2 tablet, 1–2 mobile.
- Header height 64px sticky; range tabs stick at `top-16`.
- Breakpoints: Tailwind defaults (`sm 640`, `md 768`, `lg 1024`).

## Accessibility rules

- Contrast: meet WCAG AA for text and controls, including muted text and
  image overlays; use a solid backing where photography makes contrast vary.
- Focus: ivory 2px outline with a forest outer ring on `:focus-visible`.
- Split-corner hero words stay together in the page's single accessible `h1`.
- Touch targets ≥ 40px. Alt text on every content image (from data file).
- Motion: see reduced-motion rules above; no auto-playing video anywhere.
