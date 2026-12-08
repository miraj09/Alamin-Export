# Content — facts, sources & confirmation checklist

Every fact published on this site comes from the full audit of
alaminexport.com completed 2026-12-07 (20 pages enumerated via
`wp-sitemap.xml`, cross-checked against nav/footer). This document is the
record of what is verified, what is representative, and what the factory
must still confirm.

## Verified facts (published)

| Fact | Value | Source on legacy site |
| --- | --- | --- |
| Company | Al-Amin Export Ltd, 100% export-oriented sweater factory | Home, About |
| Established | June 2002 | About |
| Address | Al-Amin Centre, Madani Nagar, Sanarpar, Siddirganj, Narayanganj, Bangladesh | Contact |
| Email | info@alaminexport.com | Contact, Embroidery |
| Machines | Shima Seiki flat-bed fully-fashioned knitting machines | Knitting |
| Design | Shima Seiki Apex CAD; swatch library; samples from sketches, tech packs, images or swatches | Design & Sampling |
| Gauges (garments) | 5, 7, 10, 12, 14 | Knitting, product pages |
| Gauges (accessories/Christmas/homeware) | 7, 10, 12 | Product pages |
| Techniques | Cable, Jacquard, Intarsia | Knitting |
| MOQ | 300 pieces per colour (three sizes) | Every product page |
| Sample lead time | ≈7 days from stock yarns | Design & Sampling |
| Embroidery swatches | 5–10 working days after design/payment; two free revisions | Embroidery |
| Yarns | Combed cotton, organic combed cotton, gassed mercerized cotton, Italian extra-fine Merino, lambswool, cashmere, viscose, cotton-viscose, modal-cotton, acrylic, Merino-Silk, Cotton-Silk; product tables add Cotton/Acrylic, Viscose/Nylon, Linen/Cotton, Recycled 60/40 | Yarns/sourcing + product tables |
| Finishing steps | Washing, pressing, mending, trimming, quality control, labelling, packaging, final inspection, storage/dispatch | Finishing |
| Ranges | Menswear (Sweater, Cardigan); Ladieswear (Sweater, Cardigan, Skirt, Kurti, Leggings); Christmas Jumpers & Accessories (Mens, Womens, Kids); Knitted Accessories (Beanie, Scarf, Mittens, Wrist Warmer); Dog Jumpers; Homeware (Pillow Covers, Throws, Water Bottle Cover) | Products pages |
| Gallery | 16 product photos, mostly Christmas/festive jumpers | Gallery |

## Representative content (labelled, replace before launch)

- **Style cards** on range pages name representative styles built from the
  factory's published categories, yarns and gauges (e.g. "Crewneck Sweater —
  Cotton · 7GG"). The factory should supply the final style list with
  style numbers and photography.
- **Lookbook captions** describe the real gallery photos by category.
- **Company timeline** shows 2002 (verified) and Today (verified composite
  unit facts). Middle milestones are intentionally left as "to be written
  from factory history" — never invent milestones.

## Factory confirmation checklist (do not publish until confirmed)

- [ ] **Monthly capacity** — legacy site writes "approximately 17,0000
      pieces per month" (ambiguous: 17,000 or 170,000). Site currently says
      "available on request".
- [ ] **Bulk production lead time** — not stated anywhere on the legacy site.
- [ ] **Machine count** — not stated.
- [ ] **Export markets / countries served** — not stated.
- [ ] **Certifications** — the legacy site displays Sedex, amfori BSCI, GOTS,
      OCS, GSCS and ASCB logos. No certificate numbers, scopes or validity
      dates are published. Confirm each card's actual certificate, scope and
      validity (or remove unsupported cards) before launch.
- [ ] **Phone / WhatsApp number** — none on the legacy site. Contact page
      marks WhatsApp as "added at launch" until a number is supplied.
- [ ] **Timeline milestones** between 2002 and today (capacity growth,
      markets, fairs, awards — the legacy About page claims unnamed
      "prestigious awards"; name them or drop the claim).
- [ ] **Final style list + photography** per range; factory floor photos
      (knitting, linking, QC, finishing, people). The supplied stock
      measuring photo is not used as factory imagery; use real factory QC
      photography if adding a QC image before launch.
- [ ] **Small-MOQ policy** for emerging brands (legacy Knitting page claims
      small MOQs without a number — confirm or remove).

## Legacy-site defects fixed by this rebuild (for the record)

- `/services/` was an unedited furniture-theme demo (chairs, sofas, doors) —
  removed; redirects to `/process`.
- Lorem ipsum on homepage, Christmas Accessories and Scarf sections — removed.
- Default WordPress "Hello world!" post and empty BeBuilder portfolio item —
  removed (no redirects needed; they had no inbound value).
- "AI-Amin" misspelling on the About page — corrected to Al-Amin.
- Hedged AI-style filler copy ("likely involves", "typically") — rewritten
  from verified facts only.
- No phone number anywhere — flagged in the checklist above.
- Footer had no page links or contact details — new footer carries both.

## Editing guide

1. Open `src/data/content.ts`.
2. Facts live in `site`, `specStrip`, `ranges`, `gauges`, `processSteps`,
   `timeline`, `certifications`, `lookbook`, `contact`.
3. After editing facts, update this file's tables in the same change.
4. Run `npm run build` before delivering.

## Services content integrated (2026-12-07)
Re-checked against alaminexport.com service pages and added, in the site's voice:
- Finishing: the factory's 9 detailed gates (initial checks → final examination) on `/process/finishing-qc`.
- Knitting: technicians/small-MOQ note, gauge-by-category, yarn sourcing on `/process/knitting`.
- Design & Sampling: sample sources (sketch/tech pack/image/swatch/library), fine-to-chunky range on `/process/design-sampling`.
- Embroidery: artwork-by-email flow, placements, digitize/swatch/revision steps on `/process/embroidery`.
- Manufacturing: composite-unit section + yarn list (incl. Regenerated Cotton Polyester) on `/process`.
- Product pages: Yarns spec rows from their tables (Organic Cotton · Merino · Lambswool · Cashmere · Wool-Cotton; Christmas: Organic Cotton · Recycled 60/40).
- Company: buyer-visit note. Contact: Narayanganj map.
Hedged filler from the old site ("likely involves", "typically") was rewritten; facts kept. Capacity remains "Available on request" (source figure ambiguous).
