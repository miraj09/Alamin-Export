"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ranges, site } from "@/data/content";
import RangeCard from "./RangeCard";
import Reveal from "./Reveal";

function clamp(x: number) {
  return Math.max(0, Math.min(1, x));
}
function ease(x: number) {
  x = clamp(x);
  return x * x * (3 - 2 * x);
}
function lerp(a: number, b: number, x: number) {
  return a + (b - a) * x;
}

const featuredRanges = ranges.slice(0, 3);

/**
 * Homepage Collections — Davaris-style scroll-expanding media & 3-column showcase.
 * 1. Masked "COLLECTIONS" header rises into view on scroll.
 * 2. The pinned stage scrubs `clip-path: inset(...)` from a small centred
 *    rounded card to full-bleed viewport without layout reflow.
 * 3. It stays full-bleed for two viewport scrolls, changing photography on
 *    the first; then it releases into the range grid.
 * 4. Once expanded (`isRevealed`), three interactive columns fade in; hovering
 *    or focusing a column triggers a 3-column vertical louver wipe to that
 *    range's photography and reveals its description + link.
 */
export default function ExpandCollections() {
  const headerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const mediaInnerRef = useRef<HTMLDivElement>(null);
  const scrollImageRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);

  const [headerIn, setHeaderIn] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  // Masked header reveal on scroll into view
  useEffect(() => {
    const header = headerRef.current;
    if (!header || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHeaderIn(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(header);
    return () => io.disconnect();
  }, []);

  // Scroll-scrubbed clip-path expansion
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const track = trackRef.current;
    const stage = stageRef.current;
    const clip = clipRef.current;
    if (!track || !stage || !clip) return;

    if (reduced) {
      clip.style.clipPath = "inset(0% 0% round 0px)";
      if (mediaInnerRef.current) mediaInnerRef.current.style.transform = "scale(1)";
      if (scrollImageRef.current) scrollImageRef.current.style.opacity = "0";
      if (hintRef.current) hintRef.current.style.opacity = "0";
      return;
    }

    let raf = 0;
    let revealed = false;

    const update = () => {
      const stageH = stage.clientHeight;
      const isMobile = window.innerWidth < 768;
      const rect = track.getBoundingClientRect();
      const total = track.offsetHeight - stageH;
      const scrollDistance = Math.max(0, -rect.top);
      const viewportScroll = window.innerHeight;
      const expansionDistance = Math.max(1, total - viewportScroll * 2);
      const p = ease(clamp(scrollDistance / expansionDistance));
      const imageChange = ease(
        clamp((scrollDistance - expansionDistance) / viewportScroll)
      );

      const startV = isMobile ? 20 : 24;
      const startH = isMobile ? 10 : 34;
      const v = lerp(startV, 0, p);
      const h = lerp(startH, 0, p);
      const radius = lerp(12, 0, p);

      clip.style.clipPath = `inset(${v.toFixed(2)}% ${h.toFixed(2)}% round ${radius.toFixed(1)}px)`;

      if (mediaInnerRef.current) {
        mediaInnerRef.current.style.transform = `scale(${lerp(1.12, 1, p).toFixed(4)})`;
      }
      if (scrollImageRef.current) {
        scrollImageRef.current.style.opacity = String(imageChange);
      }
      if (hintRef.current) {
        hintRef.current.style.opacity = String(1 - ease(clamp(p / 0.22)));
      }

      const nextRevealed = p >= 0.88;
      if (nextRevealed !== revealed) {
        revealed = nextRevealed;
        setIsRevealed(nextRevealed);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section aria-labelledby="collections-heading" className="bg-ivory text-espresso">
      {/* Davaris-style centered masked header */}
      <div
        ref={headerRef}
        className="mx-auto max-w-[1280px] px-5 pt-20 pb-8 text-center lg:px-14 lg:pt-28 lg:pb-10"
      >
        <p className="font-mono text-[11px] font-bold tracking-[0.3em] text-espresso uppercase">
          Knitwear · Six Ranges
        </p>
        <div className="mt-3 overflow-hidden">
          <h2
            id="collections-heading"
            className={`font-display text-5xl font-medium tracking-[0.04em] uppercase transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 sm:text-7xl ${
              headerIn ? "translate-y-0 opacity-100" : "translate-y-[105%] opacity-0"
            }`}
          >
            Collections
          </h2>
        </div>
      </div>

      {/* Pinned scroll-expanding stage */}
      <div ref={trackRef} className="relative -mt-12 h-[360vh] md:-mt-28 md:h-[440vh] motion-reduce:mt-0 motion-reduce:h-auto">
        <div
          ref={stageRef}
          className="sticky top-16 h-[calc(100vh-4rem)] w-full overflow-hidden motion-reduce:static motion-reduce:h-[75vh]"
        >
          {/* Clipped full-bleed media container */}
          <div
            ref={clipRef}
            className="relative h-full w-full will-change-[clip-path]"
            style={{ clipPath: "inset(24% 34% round 12px)" }}
          >
            {/* Base & hover-wiped photography */}
            <div ref={mediaInnerRef} className="absolute inset-0 will-change-transform">
              <Image
                src="/images/christmas-couple.webp"
                alt="Al-Amin Export knitwear collections"
                fill
                sizes="100vw"
                className="object-cover object-[center_8%] will-change-transform"
              />
              <div
                ref={scrollImageRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ opacity: 0 }}
              >
                <Image
                  src={featuredRanges[0].image}
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              {featuredRanges.map((range, idx) => (
                <div
                  key={range.slug}
                  aria-hidden="true"
                  className={`louver-layer absolute inset-0 ${
                    activeIdx === idx ? "is-active" : ""
                  }`}
                >
                  <Image
                    src={range.image}
                    alt=""
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Subtle editorial gradient scrim for legibility */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-espresso/65 via-espresso/55 to-espresso/75"
            />

            {/* 3-Column Interactive Showcase (revealed at full-bleed) */}
            <div
              className={`relative z-10 grid h-full w-full grid-cols-1 divide-y divide-ivory/20 transition-all duration-700 ease-out motion-reduce:pointer-events-auto motion-reduce:translate-y-0 motion-reduce:opacity-100 md:grid-cols-3 md:divide-x md:divide-y-0 ${
                isRevealed
                  ? "pointer-events-auto translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-6 opacity-0"
              }`}
              onMouseLeave={() => setActiveIdx(null)}
            >
              {featuredRanges.map((range, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <Link
                    key={range.slug}
                    href={`/products/${range.slug}`}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    onBlur={() => setActiveIdx(null)}
                    className="group relative flex flex-col items-center justify-center px-6 py-8 text-center text-ivory transition-colors duration-300 focus-visible:bg-espresso/30 md:px-10"
                  >
                    <div className="w-full max-w-sm bg-espresso/90 px-5 py-6">
                      <h3 className="font-display text-2xl font-medium tracking-[0.05em] text-ivory uppercase sm:text-3xl xl:text-[36px]">
                        {range.name}
                      </h3>
                      <span className="mt-2 block font-mono text-[11px] tracking-[0.22em] text-ivory uppercase">
                        {range.short}
                      </span>

                      {/* Rounded-square '+' button vs Hover description + CTA */}
                      <div className="relative mt-6 flex min-h-[96px] w-full items-center justify-center md:mt-8">
                        <span
                          aria-hidden="true"
                          className={`flex h-16 w-16 items-center justify-center rounded-xl border border-ivory/75 text-2xl font-light text-ivory transition-all duration-300 ${
                            isActive
                              ? "pointer-events-none scale-90 opacity-0"
                              : "scale-100 opacity-100"
                          }`}
                        >
                          +
                        </span>

                        <div
                          className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-300 ${
                            isActive
                              ? "translate-y-0 opacity-100"
                              : "pointer-events-none translate-y-2 opacity-0"
                          }`}
                        >
                          <p className="line-clamp-3 text-sm leading-relaxed text-ivory">
                            {range.intro}
                          </p>
                          <span className="mt-3 inline-flex items-center gap-1.5 border-b border-ivory pb-0.5 font-mono text-[11px] font-bold tracking-[0.18em] text-ivory uppercase">
                            View Range
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 12 12"
                              className="h-2.5 w-2.5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.6"
                            >
                              <path d="M2.5 9.5L9.5 2.5M4 2.5h5.5V8" />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Scroll hint (fades out as expansion begins) */}
          <p
            ref={hintRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-1/2 z-20 -translate-x-1/2 rounded-full bg-espresso px-4 py-2 font-mono text-[11px] font-bold tracking-[0.24em] text-ivory uppercase"
          >
            Keep scrolling ↓
          </p>
        </div>
      </div>

      {/* Full six-range grid below */}
      <div
        id="range-grid"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-5 pt-20 pb-20 lg:px-14"
      >
        <Reveal>
          <h3 className="font-display text-3xl font-medium sm:text-4xl">
            All six ranges
          </h3>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-espresso">
            Every range is knitted fully-fashioned on Shima Seiki machines,
            5–14GG. {site.rangeGridHint} {site.closing}
          </p>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ranges.map((range, i) => (
            <Reveal
              key={range.slug}
              delay={i * 90}
              threshold={0.4}
              className="reveal--clip"
            >
              <RangeCard range={range} />
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <Link
            href="/products"
            className="mt-8 inline-block rounded-full border-2 border-espresso px-6 py-3 text-sm font-extrabold transition-colors hover:text-ivory"
          >
            VIEW ALL PRODUCTS →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
