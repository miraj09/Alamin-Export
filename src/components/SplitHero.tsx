import Image from "next/image";
import type { ReactNode } from "react";

type SplitHeroProps = {
  eyebrow: string;
  words: [string, string];
  image?: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
  dark?: boolean;
  overlay?: "standard" | "soft";
  titleFont?: "display" | "playfair";
  children?: ReactNode;
};

/**
 * Davaris-style split-corner hero: two words pinned to opposite bottom
 * corners of a photographic band, tracked eyebrow top-left.
 */
export default function SplitHero({
  eyebrow,
  words,
  image,
  imageAlt = "",
  imageFit = "cover",
  dark = false,
  overlay = "standard",
  titleFont = "display",
  children,
}: SplitHeroProps) {
  const heroHeight =
    imageFit === "contain"
      ? "min-h-[420px] sm:min-h-[560px] lg:min-h-[680px]"
      : "min-h-[280px] sm:min-h-[320px]";
  const imageClassName =
    imageFit === "contain"
      ? "object-contain opacity-80"
      : `hero-settle object-cover ${
          overlay === "soft" ? "opacity-100" : "opacity-65"
        }`;
  const overlayClassName =
    overlay === "soft"
      ? dark
        ? "bg-gradient-to-t from-forest/85 via-forest/40 to-forest/20"
        : "bg-gradient-to-t from-espresso/85 via-espresso/40 to-espresso/20"
      : dark
        ? "bg-gradient-to-t from-forest/90 via-forest/85 to-forest/85"
        : "bg-gradient-to-t from-espresso/90 via-espresso/85 to-espresso/85";
  const titleFontClassName =
    titleFont === "playfair" ? "hero-title-playfair" : "font-display";

  return (
    <section
      data-site-hero
      className={`relative overflow-hidden text-ivory ${
        dark ? "split-hero-forest" : "split-hero-warm"
      }`}
    >
      {image && (
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className={imageClassName}
        />
      )}
      <div
        className={`absolute inset-0 ${overlayClassName}`}
        aria-hidden="true"
      />
      <div
        className={`relative mx-auto flex ${heroHeight} max-w-[1280px] flex-col px-5 pt-24 pb-8 lg:px-14`}
      >
        <p className="text-[11px] font-bold tracking-[0.3em] text-ivory uppercase">
          {eyebrow}
        </p>
        <h1
          className={`mt-auto flex w-full items-end justify-between gap-6 pt-16 ${titleFontClassName} text-4xl leading-none font-medium sm:text-6xl`}
        >
          <span>{words[0]}</span>{" "}
          <span>{words[1]}</span>
        </h1>
        {children}
      </div>
    </section>
  );
}
