import type { Metadata } from "next";

/** Canonical production origin. Change here if deployed to a staging domain. */
export const siteUrl = "https://alaminexport.com";

export const siteName = "Al-Amin Export Ltd";

const defaultDescription =
  "Al-Amin Export Ltd — 100% export-oriented sweater manufacturer in Bangladesh since 2002. Fully-fashioned knitwear on Shima Seiki machines, 5–14GG, MOQ 300 per colour, samples in ~7 days.";

export function pageMetadata({
  title,
  description = defaultDescription,
  path = "/",
}: {
  title: string;
  description?: string;
  path?: string;
}): Metadata {
  const url = `${siteUrl}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} · ${siteName}`,
      description,
      url,
      siteName,
      type: "website",
      locale: "en_GB",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · ${siteName}`,
      description,
    },
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — Sweater Manufacturer, Bangladesh`,
    template: `%s · ${siteName}`,
  },
  description: defaultDescription,
  keywords: [
    "sweater manufacturer Bangladesh",
    "knitwear manufacturer",
    "fully fashioned knitwear",
    "Shima Seiki",
    "private label sweaters",
    "Christmas jumpers manufacturer",
    "Al-Amin Export",
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    title: `${siteName} — Sweater Manufacturer, Bangladesh`,
    description: defaultDescription,
    url: siteUrl,
    siteName,
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} — Sweater Manufacturer, Bangladesh`,
    description: defaultDescription,
  },
};
