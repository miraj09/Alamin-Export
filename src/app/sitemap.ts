import type { MetadataRoute } from "next";
import { processSteps, ranges } from "@/data/content";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/products`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/process`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/company`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${siteUrl}/compliance`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${siteUrl}/lookbook`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.9 },
  ];

  const rangeRoutes: MetadataRoute.Sitemap = ranges.map((range) => ({
    url: `${siteUrl}/products/${range.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const processRoutes: MetadataRoute.Sitemap = processSteps.map((step) => ({
    url: `${siteUrl}/process/${step.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...rangeRoutes, ...processRoutes];
}
