/**
 * Single source of truth for all site content.
 *
 * Every fact here was verified in the 2026-12-07 audit of alaminexport.com.
 * See docs/CONTENT.md for sources and the factory confirmation checklist.
 * Edit content HERE — never hard-code copy in components or pages.
 */

export const site = {
  name: "Al-Amin Export Ltd",
  shortName: "Al-Amin Export",
  tagline: "Sweaters that inspire.",
  concept: "The Sweater, Engineered — Since 2002",
  closing: "From yarn to your label.",
  contactCta: "CONTACT US →",
  rangeGridHint: "Hover a range to preview its photography — open it for styles, yarns and specs.",
  styleCardHint: "Hover a style to zoom its photo · Contact us to ask about a style.",
  factoryLocationHeading: "Factory location",
  factoryLocationMapTitle: "Map showing the Al-Amin Export factory location",
  openMapLabel: "Open in Google Maps",
  factoryMapEmbedUrl:
    "https://www.google.com/maps/embed?pb=" +
    "!1m18!1m12!1m3!1d3653.4221015971084!2d90.4971732746209!3d23.696615990840566" +
    "!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1" +
    "!3m3!1m2!1s0x3755b6e92bbd842d%3A0x2d1c9c81906fecf6" +
    "!2sAL-Amin%20Export%20LTD.!5e0!3m2!1sen!2sbd!4v1796594509595!5m2!1sen!2sbd",
  factoryMapUrl:
    "https://www.google.com/maps/search/?api=1&query=23.696615990840566%2C90.4971732746209",
  founded: "June 2002",
  foundedYear: 2002,
  email: "info@alaminexport.com",
  address: {
    line1: "Al-Amin Centre, Madani Nagar, Sanarpar",
    line2: "Siddirganj, Narayanganj, Bangladesh",
    locality: "Narayanganj",
    country: "BD",
  },
  /** No phone/WhatsApp number was published on the legacy site. Add here when supplied. */
  whatsapp: null as string | null,
  heroImage: "/images/knit-wing-hero-pack/hero-poster.jpg",
  heroImageAlt: "Close-up of cream knitwear against a dark background",
};

export const nav = [
  { label: "Products", href: "/products" },
  { label: "Process", href: "/process" },
  { label: "Company", href: "/company" },
  { label: "Compliance", href: "/compliance" },
  { label: "Lookbook", href: "/lookbook" },
] as const;

export const specStrip = [
  { label: "Since", value: "2002" },
  { label: "MOQ", value: "300 / colour" },
  { label: "Sample", value: "≈7 days" },
] as const;

export const heroStats = [
  { value: "2002", label: "Established" },
  { value: "Menswear & Ladieswear", label: "Collections" },
  { value: "Yarn → Garment", label: "One factory" },
] as const;

export const divisions = [
  { no: "01", name: "Design & Sampling", href: "/process/design-sampling" },
  { no: "02", name: "Yarn Sourcing", href: "/process/yarn-sourcing" },
  { no: "03", name: "Knitting & Linking", href: "/process/knitting" },
  { no: "04", name: "Quality Control", href: "/process/finishing-qc" },
  { no: "05", name: "Labeling & Packing", href: "/process/labeling-packing" },
] as const;

export const yarns = [
  { name: "Cotton — Ecru", a: "#EDE3CE", b: "#E2D4B8" },
  { name: "Wool Blend — Rust", a: "#C96F2B", b: "#B25F22" },
  { name: "Acrylic — Sage", a: "#8A9B7C", b: "#77886A" },
  { name: "Recycled — Teal", a: "#0F766E", b: "#0B5A54" },
  { name: "Cotton — Espresso", a: "#3A2320", b: "#2E1B18" },
] as const;

export const yarnList = [
  "Combed cotton",
  "Organic combed cotton",
  "Gassed mercerized cotton",
  "Italian extra-fine Merino",
  "Lambswool",
  "Cashmere",
  "Viscose",
  "Cotton-viscose",
  "Modal-cotton",
  "Acrylic",
  "Merino-Silk",
  "Cotton-Silk",
  "Cotton/Acrylic",
  "Viscose/Nylon",
  "Linen/Cotton",
  "Recycled 60/40",
  "Regenerated Cotton Polyester",
] as const;

export type Gauge = {
  id: string;
  label: string;
  title: string;
  description: string;
  stitchWidth: number;
  colorA: string;
  colorB: string;
};

export const gauges: Gauge[] = [
  {
    id: "5gg",
    label: "5GG",
    title: "5GG — Chunky",
    description:
      "Visible stitch, heavy and warm. Best for cable knits and winter cardigans.",
    stitchWidth: 30,
    colorA: "#C96F2B",
    colorB: "#A85A20",
  },
  {
    id: "7gg",
    label: "7GG",
    title: "7GG — Medium",
    description:
      "Textured rib, everyday weight. Best for classic sweaters and cardigans.",
    stitchWidth: 20,
    colorA: "#0F766E",
    colorB: "#0B5A54",
  },
  {
    id: "10gg",
    label: "10GG",
    title: "10GG — Classic",
    description:
      "Balanced and smooth. Best for everyday sweaters and knit tops.",
    stitchWidth: 15,
    colorA: "#8A9B7C",
    colorB: "#77886A",
  },
  {
    id: "12gg",
    label: "12GG",
    title: "12GG — Fine",
    description:
      "Smooth and light. Best for crewnecks, polos and fine cardigans.",
    stitchWidth: 11,
    colorA: "#5B7A5E",
    colorB: "#49634D",
  },
  {
    id: "14gg",
    label: "14GG",
    title: "14GG — Ultra-fine",
    description:
      "Al-Amin's finest gauge. Best for lightweight layers and fine turtlenecks.",
    stitchWidth: 8,
    colorA: "#2F4F4A",
    colorB: "#24403C",
  },
];

export type Style = {
  name: string;
  yarn: string;
  gauge: string;
  image: string;
  alt: string;
  knitA: string;
  knitB: string;
  knitW: number;
};

export type Range = {
  slug: string;
  name: string;
  short: string;
  heroWords: [string, string];
  eyebrow: string;
  intro: string;
  image: string;
  imageAlt: string;
  badge?: string;
  specs: { label: string; value: string }[];
  styles: Style[];
};

const baseSpecs = [
  { label: "Gauges", value: "5 · 7 · 10 · 12 · 14" },
  { label: "Yarns", value: "Organic Cotton · Merino · Lambswool · Cashmere · Wool-Cotton" },
  { label: "MOQ", value: "300 / colour" },
  { label: "Sample", value: "≈7 days" },
  { label: "Machines", value: "Shima Seiki fully-fashioned" },
];

export const ranges: Range[] = [
  {
    slug: "menswear",
    name: "Menswear",
    short: "Sweater · Cardigan",
    heroWords: ["Mens", "Knitwear"],
    eyebrow: "Products · Menswear",
    intro:
      "Fully-fashioned menswear sweaters and cardigans, knitted to shape on Shima Seiki machines — Cable, Jacquard and Intarsia, from chunky 5GG to ultra-fine 14GG.",
    image: "/images/stripe-jumper.png",
    imageAlt: "Men's striped knitted jumper",
    specs: baseSpecs,
    styles: [
      { name: "Ribbed Round-Neck Sweater", yarn: "Available on request", gauge: "Available on request", image: "/images/round-neck.jpg", alt: "Men's green ribbed round-neck sweater", knitA: "#4F665A", knitB: "#3E5448", knitW: 15 },
      { name: "Blue Round-Neck Sweater", yarn: "Cashmere", gauge: "Available on request", image: "/images/cashmere-round-neck.jpg", alt: "Men's blue round-neck sweater", knitA: "#38506E", knitB: "#293D58", knitW: 11 },
      { name: "Burgundy Round-Neck Sweater", yarn: "Cashmere", gauge: "Available on request", image: "/images/cashmere-round-neck-2.jpg", alt: "Men's burgundy round-neck sweater", knitA: "#7A3038", knitB: "#60252C", knitW: 11 },
      { name: "V-Neck Cardigan", yarn: "Available on request", gauge: "Available on request", image: "/images/mens-cardigan.jpg", alt: "Men's navy V-neck knitted cardigan", knitA: "#263E63", knitB: "#1B2F4D", knitW: 11 },
      { name: "Sleeveless Knit Vest", yarn: "Available on request", gauge: "Available on request", image: "/images/mens-cardigan-2.jpg", alt: "Man wearing a sleeveless knitted vest", knitA: "#314F65", knitB: "#21384A", knitW: 11 },
      { name: "Cable V-Neck Vest", yarn: "Available on request", gauge: "Available on request", image: "/images/mens-cardigan-3.jpg", alt: "Man wearing a cream cable V-neck vest", knitA: "#C9B99A", knitB: "#A99677", knitW: 11 },
      { name: "Argyle Knit Vest", yarn: "Available on request", gauge: "Available on request", image: "/images/mens-cardigan-4.jpg", alt: "Mannequin displaying an argyle knit vest", knitA: "#B2A98F", knitB: "#7B6F58", knitW: 11 },
      { name: "Diamond Knit Vest", yarn: "Available on request", gauge: "Available on request", image: "/images/mens-cardigan-5.jpg", alt: "Mannequin displaying a diamond-pattern knit vest", knitA: "#A9AFAF", knitB: "#5F696B", knitW: 11 },
      { name: "Crewneck Sweater", yarn: "Combed Cotton", gauge: "7GG", image: "/images/stripe-jumper.png", alt: "Men's crewneck sweater", knitA: "#0F766E", knitB: "#0B5A54", knitW: 20 },
      { name: "Fair-Isle Sweater", yarn: "Merino Blend", gauge: "12GG", image: "/images/christmas-jumper-1.jpg", alt: "Men's fair-isle knitted sweater", knitA: "#5B7A5E", knitB: "#49634D", knitW: 11 },
      { name: "Cable Knit", yarn: "Lambswool", gauge: "5GG", image: "/images/hero-knit.jpg", alt: "Folded cable-knit sweaters", knitA: "#C96F2B", knitB: "#A85A20", knitW: 30 },
    ],
  },
  {
    slug: "ladieswear",
    name: "Ladieswear",
    short: "Sweater · Kurti · Skirt",
    heroWords: ["Ladies", "Knitwear"],
    eyebrow: "Products · Ladieswear",
    intro:
      "Ladies' sweaters, cardigans, kurtis, skirts and leggings — soft-hand yarns knitted fully-fashioned for a clean, tailored fit.",
    image: "/images/ladies-sweater.jpg",
    imageAlt: "Ladies' knitted sweater",
    specs: baseSpecs,
    styles: [
      { name: "Sweater", yarn: "Viscose Blend", gauge: "12GG", image: "/images/ladies-sweater.jpg", alt: "Ladies' sweater", knitA: "#8A9B7C", knitB: "#77886A", knitW: 11 },
      { name: "Cardigan", yarn: "Cotton-Silk", gauge: "12GG", image: "/images/ladies-cardigan.jpg", alt: "Ladies' cardigan", knitA: "#2F4F4A", knitB: "#24403C", knitW: 11 },
      { name: "Kurti", yarn: "Combed Cotton", gauge: "14GG", image: "/images/kurti.jpg", alt: "Knitted kurti", knitA: "#A9714B", knitB: "#8F5D3C", knitW: 8 },
      { name: "Skirt", yarn: "Cotton/Acrylic", gauge: "12GG", image: "/images/skirt.jpg", alt: "Knitted skirt", knitA: "#5B7A5E", knitB: "#49634D", knitW: 11 },
      { name: "Leggings", yarn: "Viscose/Nylon", gauge: "14GG", image: "/images/leggings.jpg", alt: "Knitted leggings", knitA: "#3A2320", knitB: "#2E1B18", knitW: 8 },
    ],
  },
  {
    slug: "christmas-jumpers",
    name: "Christmas Jumpers",
    short: "Mens · Womens · Kids",
    heroWords: ["Christmas", "Jumpers"],
    eyebrow: "Products · Seasonal",
    intro:
      "Festive jumpers for mens, womens and kids — Al-Amin's seasonal strength. Jacquard and Intarsia motifs knitted in, never printed on. Our in-house design and technical teams bring festive collections to bulk within months, with scalable manufacturing from a fully operational facility. Order early for the season.",
    image: "/images/christmas-couple.webp",
    imageAlt: "Couple wearing Christmas jumpers",
    badge: "Seasonal",
    specs: [
      { label: "Gauges", value: "7 · 10 · 12" },
      { label: "MOQ", value: "300 / colour" },
      { label: "Sample", value: "≈7 days" },
      { label: "Season", value: "Order early" },
      { label: "Yarns", value: "Organic Cotton · Recycled 60% Cotton / 40% Polyester" },
    ],
    styles: [
      { name: "Mens Jumper", yarn: "Organic Cotton", gauge: "7GG", image: "/images/christmas-jumper-1.jpg", alt: "Men's Christmas jumper with snowman motif", knitA: "#8E2F2F", knitB: "#752626", knitW: 20 },
      { name: "Womens Jumper", yarn: "Acrylic", gauge: "10GG", image: "/images/christmas-jumper-2.jpg", alt: "Women's Christmas jumper", knitA: "#1E3A2F", knitB: "#173026", knitW: 15 },
      { name: "Kids Jumper", yarn: "Recycled 60/40", gauge: "12GG", image: "/images/christmas-jumper-3.jpg", alt: "Kids' fair-isle Christmas jumper", knitA: "#C96F2B", knitB: "#A85A20", knitW: 11 },
      { name: "Festive Beanie", yarn: "Acrylic", gauge: "7GG", image: "/images/christmas-jumper-4.jpg", alt: "Festive pom-pom beanie", knitA: "#8E2F2F", knitB: "#752626", knitW: 20 },
      { name: "Couple Set", yarn: "Cotton Blend", gauge: "10GG", image: "/images/christmas-couple.webp", alt: "Matching couple Christmas jumpers", knitA: "#8E2F2F", knitB: "#5A1E1E", knitW: 15 },
    ],
  },
  {
    slug: "knitted-accessories",
    name: "Knitted Accessories",
    short: "Beanie · Scarf · Mittens",
    heroWords: ["Knitted", "Accessories"],
    eyebrow: "Products · Accessories",
    intro:
      "Beanies, scarves, mittens and wrist warmers — the finishing pieces of a knitwear programme, matched to your garment yarns and colours.",
    image: "/images/beanie.jpg",
    imageAlt: "Knitted beanie",
    specs: [
      { label: "Gauges", value: "7 · 10 · 12" },
      { label: "MOQ", value: "300 / colour" },
      { label: "Sample", value: "≈7 days" },
      { label: "Matching", value: "Garment yarns & colours" },
      { label: "Yarns", value: "Organic Cotton · Merino · Lambswool · Cashmere · Wool-Cotton" },
    ],
    styles: [
      { name: "Beanie", yarn: "Acrylic", gauge: "7GG", image: "/images/beanie.jpg", alt: "Knitted beanie", knitA: "#0F766E", knitB: "#0B5A54", knitW: 20 },
      { name: "Scarf", yarn: "Lambswool", gauge: "7GG", image: "/images/scarf.jpg", alt: "Knitted scarf", knitA: "#C96F2B", knitB: "#A85A20", knitW: 20 },
      { name: "Mittens", yarn: "Cotton Blend", gauge: "10GG", image: "/images/mittens.jpg", alt: "Knitted mittens", knitA: "#8A9B7C", knitB: "#77886A", knitW: 15 },
      { name: "Wrist Warmer", yarn: "Merino Blend", gauge: "12GG", image: "/images/wrist-warmers.jpg", alt: "Knitted wrist warmers", knitA: "#5B7A5E", knitB: "#49634D", knitW: 11 },
    ],
  },
  {
    slug: "dog-jumpers",
    name: "Dog Jumpers",
    short: "Pet knitwear",
    heroWords: ["Dog", "Jumpers"],
    eyebrow: "Products · Pet Knitwear",
    intro:
      "Knitted jumpers for dogs — the same fully-fashioned construction and yarn quality as our garment ranges, sized for four legs. Available in a wide range of specifications — shape, size and colour — with sizes for different breeds.",
    image: "/images/dog-jumpers.jpg",
    imageAlt: "Dog wearing a knitted jumper",
    specs: baseSpecs,
    styles: [
      { name: "Festive Dog Jumper", yarn: "Available on request", gauge: "Available on request", image: "/images/dog-jumpers-1.jpg", alt: "Small dog wearing a red festive jumper", knitA: "#B83C43", knitB: "#8F2E35", knitW: 15 },
      { name: "Christmas Dog Sweater", yarn: "Available on request", gauge: "Available on request", image: "/images/dog-jumpers-2.jpg", alt: "Dog wearing a red Christmas sweater", knitA: "#C74A4E", knitB: "#922F35", knitW: 15 },
      { name: "Cable Dog Jumper", yarn: "Acrylic", gauge: "7GG", image: "/images/dog-cable.jpg", alt: "Dog in a green cable-knit jumper", knitA: "#0F766E", knitB: "#0B5A54", knitW: 20 },
      { name: "Classic Dog Jumper", yarn: "Cotton Blend", gauge: "10GG", image: "/images/dog-jumpers.jpg", alt: "Dog in a classic knitted jumper", knitA: "#8A9B7C", knitB: "#77886A", knitW: 15 },
    ],
  },
  {
    slug: "homeware",
    name: "Homeware",
    short: "Throws · Pillow Covers",
    heroWords: ["Knitted", "Homeware"],
    eyebrow: "Products · Homeware",
    intro:
      "Knitted throws, pillow covers and hot-water-bottle covers — garment-grade yarns and finishing, made for the home. Pillow covers are knitted on Shima Seiki flat-bed machinery; throws come in a range of textures and colours.",
    image: "/images/homeware.jpg",
    imageAlt: "Knitted homeware collection",
    specs: [
      { label: "Gauges", value: "7 · 10 · 12" },
      { label: "MOQ", value: "300 / colour" },
      { label: "Sample", value: "≈7 days" },
      { label: "Finishing", value: "Washed & pressed" },
      { label: "Yarns", value: "Organic Cotton · Merino · Lambswool · Cashmere · Wool-Cotton" },
    ],
    styles: [
      { name: "Throw", yarn: "Cotton Blend", gauge: "7GG", image: "/images/throw.jpg", alt: "Knitted throw blanket", knitA: "#A9714B", knitB: "#8F5D3C", knitW: 20 },
      { name: "Pillow Cover", yarn: "Cotton/Acrylic", gauge: "10GG", image: "/images/pillow-cover.jpg", alt: "Knitted pillow cover", knitA: "#8A9B7C", knitB: "#77886A", knitW: 15 },
      { name: "Water Bottle Cover", yarn: "Acrylic", gauge: "12GG", image: "/images/bottle-cover.jpg", alt: "Knitted hot water bottle cover", knitA: "#0F766E", knitB: "#0B5A54", knitW: 11 },
    ],
  },
];

export type ProcessStep = {
  slug: string;
  no: string;
  name: string;
  heroWords: [string, string];
  intro: string;
  body: string;
  perks: string[];
  specs: { label: string; value: string; highlight?: boolean }[];
  image?: string;
  imageAlt?: string;
  detailsTitle?: string;
  details?: { title: string; text: string }[];
  detailImage?: string;
  detailImageAlt?: string;
};

export const processSteps: ProcessStep[] = [
  {
    slug: "design-sampling",
    no: "01",
    name: "Design & Sampling",
    heroWords: ["Design", "Sampling"],
    image: "/images/design-sampling.jpg",
    imageAlt: "Designer working on knitwear at a computer",
    intro:
      "From sketch to sealed sample in about a week — designed on Shima Seiki Apex CAD and knitted from stock yarns.",
    body: "Send a sketch, tech pack, image or swatch. Our design team builds the style in Apex CAD and knits a physical sample for your approval.",
    detailsTitle: "How sampling works",
    details: [
      { title: "Start from anything", text: "Samples are produced from sketches, tech packs, inspirational images, swatches — or developed from our own swatch library." },
      { title: "In-house design team", text: "Design and sampling run in-house, with a team that combines commercial and production knowledge on Shima Seiki Apex CAD." },
      { title: "Fine to chunky", text: "Sample qualities span fine 14, 12 and 10 gauge through to 5 gauge chunky, in Cable, Jacquard and Intarsia structures." },
      { title: "Stock-yarn speed", text: "Initial samples from stock yarns are ready in approximately 7 days, so fit and hand-feel can be approved before bulk yarn is committed." },
    ],
    perks: [
      "Samples from sketches, tech packs, images or swatches",
      "Apex CAD pattern engineering before knitting",
      "Physical sample for buyer approval",
    ],
    specs: [
      { label: "Design", value: "Shima Seiki Apex CAD" },
      { label: "Sample", value: "≈7 days (stock yarns)" },
      { label: "Input", value: "Sketch / tech pack / swatch" },
      { label: "MOQ", value: "300 / colour" },
    ],
  },
  {
    slug: "yarn-sourcing",
    no: "02",
    name: "Yarn Sourcing",
    heroWords: ["Yarn", "Sourcing"],
    image: "/images/leading-yarns.jpg",
    imageAlt: "Yarn library at Al-Amin Export",
    intro:
      "Yarn sourcing starts with a swatch library across cotton, wool and blended yarns.",
    body: "The factory's published range includes combed and organic cotton, gassed mercerized cotton, Merino, lambswool, cashmere, viscose, acrylic and blends. Yarn selection is integrated with design and sampling.",
    perks: [
      "Swatch library across cotton, wool and blend yarns",
      "Organic cotton, Merino, lambswool and cashmere options",
      "Yarn selection integrated with design and sampling",
    ],
    specs: [
      { label: "Library", value: "Swatches available" },
      { label: "Yarn groups", value: "Cotton · Wool · Blends" },
      { label: "Sample", value: "≈7 days (stock yarns)" },
      { label: "MOQ", value: "300 / colour" },
    ],
  },
  {
    slug: "knitting",
    no: "03",
    name: "Knitting & Linking",
    heroWords: ["Knitting", "Process"],
    image: "/images/leading-linking.jpg",
    imageAlt: "Linking fully-fashioned knitwear panels",
    intro:
      "Shima Seiki flat-bed fully-fashioned machines knit every panel to shape — Cable, Jacquard and Intarsia — then panels are linked, washed and finished under one roof.",
    body: "Fully-fashioned knitting shapes each panel on the machine, so garments need minimal cutting and keep their fit wash after wash. Gauges run 5–14 for garments and 7–12 for accessories, Christmas and homeware ranges.",
    detailsTitle: "Inside the knitting department",
    details: [
      { title: "Electronic Shima Seiki flat-beds", text: "Japanese Shima Seiki flat-bed fully-fashioned machines knit each panel to shape with precision — minimal cutting, cleaner fit." },
      { title: "Gauges 5 to 14", text: "Garments knit at 5, 7, 10, 12 and 14 gauge; Christmas ranges, accessories and homeware at 7, 10 and 12 — from chunky winter knits to ultra-fine layers." },
      { title: "Experienced technicians", text: "Highly experienced technicians handle complex designs and small minimum order quantities for emerging brands." },
      { title: "Yarn sourcing", text: "Natural and man-made yarns, locally sourced and imported — combed and organic cottons, Italian extra-fine Merino, lambswool, cashmere, viscose and regenerated cotton polyester." },
    ],
    detailImage: "/images/hero-knitting-machines.jpg",
    detailImageAlt: "Shima Seiki knitting machines at Al-Amin Export",
    perks: [
      "Fully-fashioned panels, minimal cutting waste",
      "Gauges 5–14 for garments, 7–12 for accessories",
      "Inline QC at the machine, final inspection before packing",
    ],
    specs: [
      { label: "Machines", value: "Shima Seiki" },
      { label: "Design", value: "Apex CAD" },
      { label: "Gauges", value: "5 · 7 · 10 · 12 · 14" },
      { label: "Sample", value: "≈7 days" },
      { label: "MOQ", value: "300 / colour" },
      { label: "Capacity", value: "Available on request", highlight: true },
    ],
  },
  {
    slug: "finishing-qc",
    no: "04",
    name: "Finishing & QC",
    heroWords: ["Finishing", "Quality"],
    image: "/images/hero-finishing-qc.jpg",
    imageAlt: "Garment finishing and quality-control work at the factory",
    intro:
      "Nine finishing gates stand between the knitting floor and the sealed carton — every garment checked at every step.",
    body: "Washing, pressing, mending, trimming, quality control and final inspection prepare garments for storage and dispatch.",
    detailsTitle: "The nine finishing gates",
    details: [
      { title: "1 · Initial checks", text: "Knitted panels are inspected for measurements and knitting faults immediately off the machines, so issues surface early." },
      { title: "2 · Fabric quality control", text: "Panels are examined on a glass table to scrutinize fabric quality before assembly." },
      { title: "3 · Washing", text: "Garments are washed with certified detergents, cleaning and preparing them for the finishing stages." },
      { title: "4 · Linking & assembly", text: "Skilled linkers assemble each garment to the specified style and measurements, panel by panel." },
      { title: "5 · Hand finishing", text: "Linked garments are hand-finished — fine craftsmanship and attention to detail in the final stages." },
      { title: "6 · Online checks", text: "Every subsequent operation runs with constant online checks at each stage." },
      { title: "7 · Light & manual checks", text: "Every ready garment passes both light-machine and manual inspection before the final stages." },
      { title: "8 · Final pressing", text: "Steam press or hand iron, chosen by fabric composition, for the finished appearance." },
      { title: "9 · Final examination", text: "A comprehensive final examination of measurements and customer-specified parameters before packing." },
    ],
    detailImage: "/images/leading-measuring.jpg",
    detailImageAlt: "Measuring a garment during final examination",
    perks: [
      "Nine-step finishing line, checked at every gate",
      "Mending and trimming before final inspection",
      "Final inspection before garments leave the finishing line",
    ],
    specs: [
      { label: "Steps", value: "9 finishing gates" },
      { label: "QC", value: "Inline + final inspection" },
    ],
  },
  {
    slug: "labeling-packing",
    no: "05",
    name: "Labeling & Packing",
    heroWords: ["Labeling", "Packing"],
    image: "/images/leading-label.jpg",
    imageAlt: "Garment care label close-up",
    intro:
      "Brand labeling and packing follow each buyer's specification for labels, cartons, polybags and barcodes.",
    body: "Labeling and packing follow your brand's carton, polybag and barcode specification, with final details prepared to buyer requirements.",
    perks: [
      "Brand labeling and packaging to specification",
      "Carton marking, polybags and barcodes to buyer spec",
      "Final inspection before packing",
    ],
    specs: [
      { label: "Labeling", value: "To buyer specification" },
      { label: "Packing", value: "Carton / polybag / barcode" },
      { label: "Inspection", value: "Final check before packing" },
    ],
  },
  {
    slug: "embroidery",
    no: "06",
    name: "Embroidery",
    heroWords: ["Embroidery", "Detail"],
    image: "/images/leading-sketch.jpg",
    imageAlt: "Sweater design sketch",
    intro:
      "Embroidery swatches in 5–10 working days, with two free revisions before bulk.",
    body: "Email your artwork and Pantone references to info@alaminexport.com. We return an embroidered swatch for approval, revise twice free of charge, then embroider bulk garments to the approved standard.",
    detailsTitle: "How embroidery orders work",
    details: [
      { title: "Stock or bespoke", text: "Choose a style from our stock service, or send a bespoke design — the service covers sweaters, cardigans, jumpers and accessories at any scale." },
      { title: "Email your artwork", text: "Send your design, logo or motif with Pantone colours, preferred size and placement — left breast, sleeve, bottom hem, cuff — to info@alaminexport.com." },
      { title: "Digitize & swatch", text: "We digitize the design and run a sample on a swatch for your approval within 5–10 working days." },
      { title: "Revise & approve", text: "Two revisions are free of charge. Sampling is charged by complexity, so intricate motifs are quoted before work begins." },
    ],
    perks: [
      "Swatches in 5–10 working days after design & payment",
      "Two free revisions included",
      "Artwork and Pantone matching by email",
    ],
    specs: [
      { label: "Swatch", value: "5–10 working days" },
      { label: "Revisions", value: "2 free" },
      { label: "Artwork", value: "Email + Pantone refs" },
      { label: "Contact", value: "info@alaminexport.com" },
    ],
  },
];

export const timeline = [
  {
    id: "2002",
    label: "2002",
    title: "2002 — The beginning",
    text: "Al-Amin Export Ltd is established in Bangladesh as a 100% export-oriented sweater factory, starting with an experienced management team.",
  },
  {
    id: "today",
    label: "Today",
    title: "Today — One composite unit",
    text: "A modern composite unit at Madani Nagar, Siddirganj, Narayanganj: Shima Seiki fully-fashioned knitting with Apex CAD, six export ranges from menswear to Christmas jumpers.",
  },
] as const;

export const companyStory = {
  eyebrow: "01. Our Story",
  heading: "One factory, built from yarn to carton.",
  divisionsEyebrow: "02. Factory Divisions",
  divisionsHeading: "The work behind every sweater.",
} as const;

export const departments = [
  { no: "01", name: "Design & Sampling" },
  { no: "02", name: "Knitting" },
  { no: "03", name: "Finishing & QC" },
  { no: "04", name: "Merchandising" },
  { no: "05", name: "Exports" },
  { no: "06", name: "Sampling" },
] as const;

export const companyStats = [
  { value: "2002", label: "Established" },
  { value: "6", label: "Export ranges" },
  { value: "5–14GG", label: "Gauge range" },
  { value: "300", label: "MOQ per colour" },
] as const;

export const certifications = [
  {
    name: "Sedex",
    title: "Ethical Trade Audit",
    logo: "/images/cert-sedex.png",
    text: "Responsible supply-chain audit framework. Scope and latest audit summary available to buyers on request.",
  },
  {
    name: "amfori BSCI",
    title: "Social Compliance",
    logo: "/images/cert-amfori-bsci.png",
    text: "amfori Business Social Compliance Initiative — social compliance auditing for export production.",
  },
  {
    name: "GOTS",
    title: "Global Organic Textile Standard",
    logo: "/images/cert-gots.png",
    text: "Organic textile certification for applicable yarns and styles. Certificate available on request.",
  },
  {
    name: "OCS",
    title: "Organic Content Standard",
    logo: "/images/cert-ocs.png",
    text: "Organic-content tracking for blended and 100% organic yarns. Scope stated per yarn on request.",
  },
  {
    name: "GSCS",
    title: "Compliance Partner",
    logo: "/images/cert-gscs.png",
    text: "Global Sustainable Certification Services — compliance certification partner.",
  },
  {
    name: "ASCB",
    title: "Accreditation Services",
    logo: "/images/cert-ascb.png",
    text: "Accreditation Services Worldwide — certification through ASCB-accredited bodies.",
  },
] as const;

export const qcPractices = [
  "Washing",
  "Pressing",
  "Mending",
  "Trimming",
  "Quality control",
  "Labelling",
  "Packaging",
  "Final inspection",
] as const;

export const lookbook = [
  { image: "/images/round-neck.jpg", alt: "Men's green ribbed round-neck sweater", caption: "Menswear — ribbed round-neck", spec: "Yarn & gauge on request" },
  { image: "/images/cashmere-round-neck.jpg", alt: "Men's blue round-neck sweater", caption: "Menswear — blue cashmere round-neck", spec: "Cashmere · gauge on request" },
  { image: "/images/cashmere-round-neck-2.jpg", alt: "Men's burgundy round-neck sweater", caption: "Menswear — burgundy cashmere round-neck", spec: "Cashmere · gauge on request" },
  { image: "/images/mens-cardigan.jpg", alt: "Men's navy V-neck knitted cardigan", caption: "Menswear — V-neck cardigan", spec: "Yarn & gauge on request" },
  { image: "/images/mens-cardigan-2.jpg", alt: "Man wearing a sleeveless knitted vest", caption: "Menswear — sleeveless knit vest", spec: "Yarn & gauge on request" },
  { image: "/images/mens-cardigan-3.jpg", alt: "Man wearing a cream cable V-neck vest", caption: "Menswear — cable V-neck vest", spec: "Yarn & gauge on request" },
  { image: "/images/mens-cardigan-4.jpg", alt: "Mannequin displaying an argyle knit vest", caption: "Menswear — argyle knit vest", spec: "Yarn & gauge on request" },
  { image: "/images/mens-cardigan-5.jpg", alt: "Mannequin displaying a diamond-pattern knit vest", caption: "Menswear — diamond knit vest", spec: "Yarn & gauge on request" },
  { image: "/images/dog-jumpers-1.jpg", alt: "Small dog wearing a red festive jumper", caption: "Dog Jumpers — festive", spec: "Yarn & gauge on request" },
  { image: "/images/dog-jumpers-2.jpg", alt: "Dog wearing a red Christmas sweater", caption: "Dog Jumpers — Christmas", spec: "Yarn & gauge on request" },
  { image: "/images/christmas-couple.webp", alt: "Couple in matching Christmas jumpers", caption: "Christmas Jumpers — couple set", spec: "Cotton blend · 10GG" },
  { image: "/images/christmas-jumper-1.jpg", alt: "Men's Christmas jumper with snowman motif", caption: "Christmas Jumpers — mens", spec: "Organic cotton · 7GG" },
  { image: "/images/christmas-jumper-2.jpg", alt: "Women's Christmas jumper", caption: "Christmas Jumpers — womens", spec: "Acrylic · 10GG" },
  { image: "/images/ladies-cardigan.jpg", alt: "Ladies' knitted cardigan", caption: "Ladieswear — cardigan", spec: "Cotton-Silk · 12GG" },
  { image: "/images/kurti.jpg", alt: "Knitted kurti", caption: "Ladieswear — kurti", spec: "Combed cotton · 14GG" },
  { image: "/images/beanie.jpg", alt: "Knitted beanie", caption: "Accessories — beanie", spec: "Acrylic · 7GG" },
  { image: "/images/scarf.jpg", alt: "Knitted scarf", caption: "Accessories — scarf", spec: "Lambswool · 7GG" },
  { image: "/images/dog-cable.jpg", alt: "Dog in a green cable-knit jumper", caption: "Dog Jumpers — cable knit", spec: "Acrylic · 7GG" },
  { image: "/images/pillow-cover.jpg", alt: "Knitted pillow cover", caption: "Homeware — pillow cover", spec: "Cotton/Acrylic · 10GG" },
  { image: "/images/throw.jpg", alt: "Knitted throw", caption: "Homeware — throw", spec: "Cotton blend · 7GG" },
  { image: "/images/stripe-jumper.png", alt: "Men's striped jumper", caption: "Menswear — stripe jumper", spec: "Combed cotton · 7GG" },
  { image: "/images/design-sampling.jpg", alt: "Design and sampling studio", caption: "Design & Sampling studio", spec: "Apex CAD" },
  { image: "/images/leading-yarns.jpg", alt: "Yarn library at Al-Amin Export", caption: "Yarn library", spec: "Cotton · Wool · Blends" },
  { image: "/images/leading-linking.jpg", alt: "Linking knitwear panels", caption: "Knitting & Linking", spec: "Fully-fashioned" },
  { image: "/images/leading-label.jpg", alt: "Garment care label close-up", caption: "Labeling & Packing", spec: "To buyer spec" },
] as const;

export const dossierSteps = [
  { id: "category", label: "Category", hint: "Which range is this order for?" },
  { id: "quantity", label: "Quantity per style", hint: "MOQ is 300 pieces per colour (three sizes)." },
  { id: "price", label: "Target price", hint: "Your target range per piece, if you have one." },
  { id: "deadline", label: "Deadline", hint: "Season or delivery date you are working to." },
  { id: "techpack", label: "Tech-pack", hint: "Sketch, tech pack, image or swatch reference." },
] as const;

export const factoryVideo = {
  src: "/images/factory-video.mp4",
  poster: "/images/hero-banner.jpg",
  eyebrow: "Factory Floor · Narayanganj",
  heading: "Inside the factory.",
  description:
    "A look inside our composite knitwear unit — from Shima Seiki flat-bed knitting to linking, washing and export packing.",
  caption: "Al-Amin Export Ltd · Narayanganj, Bangladesh",
} as const;
