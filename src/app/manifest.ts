import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Al-Amin Export Ltd — Sweater Manufacturer",
    short_name: "Al-Amin Export",
    description:
      "100% export-oriented sweater manufacturer in Bangladesh since 2002. Fully-fashioned knitwear, 5–14GG.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFDF2",
    theme_color: "#1E3A2F",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
