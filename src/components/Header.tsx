"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/data/content";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("[data-site-hero]");
    let frame = 0;

    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!hero) {
          setScrollProgress(window.scrollY > 24 ? 1 : 0);
          return;
        }

        const bounds = hero.getBoundingClientRect();
        const headerHeight = 64;
        const progress = Math.min(
          1,
          Math.max(0, -bounds.top / Math.max(1, bounds.height - headerHeight)),
        );
        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;

        setScrollProgress(
          reduceMotion ? Number(bounds.bottom <= headerHeight) : progress,
        );
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [pathname]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  // Keep the hero treatment until the topbar has fully cleared the hero.
  const overHero = ["/products", "/process", "/company", "/compliance", "/lookbook", "/contact"].some(
    (p) => pathname.startsWith(p),
  ) || pathname === "/";
  const scrolled = scrollProgress >= 1;
  const glassy = overHero && !scrolled && !open;
  const finalColorProgress = Math.min(
    1,
    Math.max(0, (scrollProgress - 0.8) / 0.2),
  );
  const heroTextLight = overHero && !open && finalColorProgress < 0.5;
  const glassTint = `color-mix(in srgb, var(--color-espresso) ${28 + scrollProgress * 42}%, transparent)`;
  const heroScrollStyle =
    overHero && !scrolled && !open
      ? {
          backgroundColor: `color-mix(in srgb, ${glassTint} ${100 - finalColorProgress * 100}%, color-mix(in srgb, var(--color-paper) 95%, transparent) ${finalColorProgress * 100}%)`,
          backdropFilter: `blur(${8 + scrollProgress * 12}px)`,
          borderBottomColor: `color-mix(in srgb, transparent, var(--color-line) ${scrollProgress * 100}%)`,
        }
      : undefined;

  return (
    <header
      className={`pointer-events-none sticky top-0 z-50 w-full ${
        overHero ? "-mb-16" : ""
      } px-0 pt-0`}
    >
      <div
        style={heroScrollStyle}
        className={`pointer-events-auto mx-auto flex items-center gap-6 transition-none ${
          glassy
            ? "h-16 max-w-full rounded-none border-b border-transparent bg-transparent px-5 lg:px-14"
            : scrolled
              ? "h-16 max-w-full rounded-none border-b border-line bg-paper/95 px-5 backdrop-blur-md lg:px-14"
              : "h-16 max-w-full rounded-none border-b border-line bg-ivory/95 px-5 backdrop-blur-md lg:px-14"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1280px] items-center gap-6">
          {/* Davaris-style animated logo mark + kinetic wordmark */}
          <Link
            href="/"
            aria-label={`${site.name} — home`}
            className="group flex shrink-0 items-center gap-2.5"
          >
            <span
              className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[4px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-6 group-hover:scale-105 motion-reduce:transition-none"
            >
              <Image
                src="/images/logo-mark.png"
                alt=""
                width={72}
                height={72}
                priority
                className="h-full w-full object-contain"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className={`relative block overflow-hidden font-sans text-[14px] font-black tracking-[0.14em] uppercase ${heroTextLight ? "text-ivory" : "text-espresso"}`}>
                <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full motion-reduce:transition-none">
                  Al-Amin
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 motion-reduce:transition-none ${heroTextLight ? "text-ivory" : "text-forest"}`}
                >
                  Al-Amin
                </span>
              </span>
              <span
                className={`font-mono text-[9px] font-bold tracking-[0.22em] uppercase ${
                  heroTextLight ? "text-ivory" : "text-forest"
                } mt-1 opacity-100`}
              >
                Export Ltd
              </span>
            </span>
          </Link>

          {/* Current nav menu always visible */}
          <nav aria-label="Primary" className="ml-4 hidden items-center gap-6 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`text-[13px] font-semibold tracking-[0.14em] uppercase ${
                  isActive(item.href)
                    ? heroTextLight
                      ? "text-ivory underline decoration-ivory decoration-2 underline-offset-8"
                      : "text-forest underline decoration-forest decoration-2 underline-offset-8"
                    : heroTextLight
                      ? "text-ivory hover:text-ivory"
                      : "text-espresso hover:text-forest"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <Link
              href="/contact"
              className="button-hover-clear hidden rounded-full bg-gold px-5 py-2.5 text-[13px] font-extrabold tracking-wide text-espresso sm:inline-block"
            >
              {site.contactCta}
            </Link>
            <button
              type="button"
              className={`flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
                heroTextLight ? "border-ivory text-ivory" : "border-espresso text-espresso"
              }`}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span aria-hidden="true" className="text-lg leading-none">
                {open ? "✕" : "☰"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className={`pointer-events-auto mx-auto mt-2 max-w-[1240px] border border-line bg-ivory/95 px-5 py-4 shadow-[0_12px_32px_rgba(46,20,20,0.12)] backdrop-blur-md lg:hidden ${
            scrolled ? "rounded-xl" : "rounded-none border-x-0"
          }`}
        >
          <ul className="flex flex-col gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block rounded-lg px-3 py-3 text-sm font-semibold tracking-[0.12em] uppercase ${
                    isActive(item.href) ? "bg-paper text-forest" : "text-espresso"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="button-hover-clear block rounded-full bg-gold/90 px-5 py-3 text-center text-sm font-extrabold text-espresso"
              >
                {site.contactCta}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
