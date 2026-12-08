import type { Metadata } from "next";
import Image from "next/image";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import SplitHero from "@/components/SplitHero";
import { lookbook } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Lookbook — Knitwear Gallery",
  description:
    "Al-Amin Export lookbook: Christmas jumpers, ladieswear, accessories, dog jumpers and homeware — fully-fashioned knitwear with yarn and gauge details.",
  path: "/lookbook",
});

export default function LookbookPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Lookbook", path: "/lookbook" },
        ]}
      />
      <SplitHero
        eyebrow="Lookbook · Gallery"
        words={["The", "Lookbook"]}
        image="/images/christmas-couple.webp"
        imageAlt="Couple in matching Christmas jumpers"
      >
        <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ivory">
          Work from the factory floor — every piece captioned with its yarn
          and gauge, so buyers can judge the knit, not just the photograph.
        </p>
      </SplitHero>

      <section aria-label="Lookbook gallery" className="mx-auto max-w-[1280px] px-5 py-14 lg:px-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {lookbook.map((item, i) => (
            <Reveal key={item.caption} delay={(i % 3) * 80}>
              <figure className="group overflow-hidden rounded-md bg-white shadow-[0_4px_14px_rgba(123,94,76,0.12)] transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(123,94,76,0.2)]">
                <div
                  className="relative aspect-[4/5] overflow-hidden bg-paper"
                  style={{ aspectRatio: "4 / 5" }}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain transition-transform duration-700 motion-safe:group-hover:scale-105"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-3 px-4 py-3.5">
                  <span className="text-[15px] font-bold">{item.caption}</span>
                  <span className="shrink-0 font-mono text-[11px] tracking-wide text-forest uppercase">
                    {item.spec}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
