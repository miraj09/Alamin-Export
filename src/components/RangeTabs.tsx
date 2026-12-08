"use client";

import Link from "next/link";
import { ranges } from "@/data/content";

/**
 * Sticky pill tabs for the Products hub — Davaris-style range switching.
 * Tabs link to the range pages; the active tab follows the `active` slug.
 */
export default function RangeTabs({ active }: { active?: string }) {
  return (
    <div className="sticky top-16 z-30 border-b border-line bg-ivory/95 backdrop-blur">
      <div
        className="mx-auto flex max-w-[1280px] gap-2 overflow-x-auto px-5 py-3 lg:px-14"
        role="navigation"
        aria-label="Product ranges"
      >
        <Link
          href="/products"
          aria-current={!active ? "page" : undefined}
          className={`shrink-0 rounded-full border-2 px-4 py-2 text-sm font-bold whitespace-nowrap transition-colors ${
            !active
              ? "button-hover-clear border-gold bg-gold text-espresso"
              : "border-espresso bg-white"
          }`}
        >
          All Ranges
        </Link>
        {ranges.map((range) => (
          <Link
            key={range.slug}
            href={`/products/${range.slug}`}
            aria-current={active === range.slug ? "page" : undefined}
            className={`shrink-0 rounded-full border-2 px-4 py-2 text-sm font-bold whitespace-nowrap transition-colors ${
              active === range.slug
                ? "button-hover-clear border-gold bg-gold text-espresso"
                : "border-espresso bg-white"
            }`}
          >
            {range.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
