import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import RangeCard from "@/components/RangeCard";
import RangeTabs from "@/components/RangeTabs";
import Reveal from "@/components/Reveal";
import SplitHero from "@/components/SplitHero";
import { ranges } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Products — Six Knitwear Ranges",
  description:
    "Menswear, ladieswear, Christmas jumpers, knitted accessories, dog jumpers and homeware — fully-fashioned knitwear from Al-Amin Export, 5–14GG, MOQ 300 per colour.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ]}
      />
      <SplitHero
        eyebrow="Products · Six Ranges"
        words={["Sweater", "Collections"]}
        image="/images/hero-knit.jpg"
        imageAlt="Folded knitted sweaters in blue, red and cream"
      >
        <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ivory">
          Six export ranges, one factory. Every style is knitted
          fully-fashioned on Shima Seiki machines — choose a range for styles,
          yarns and specs.
        </p>
      </SplitHero>
      <RangeTabs />

      <section aria-label="All product ranges" className="mx-auto max-w-[1280px] px-5 py-14 lg:px-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ranges.map((range, i) => (
            <Reveal
              key={range.slug}
              delay={i * 80}
              threshold={0.4}
              className="reveal--clip"
            >
              <RangeCard range={range} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-10 flex flex-wrap gap-2.5" aria-label="Range specifications">
            <span className="border-2 border-espresso bg-white px-4 py-2 font-mono text-[13px]">
              <strong className="text-forest">GAUGES</strong> 5·7·10·12·14
            </span>
            <span className="border-2 border-espresso bg-white px-4 py-2 font-mono text-[13px]">
              <strong className="text-forest">MOQ</strong> 300 / colour
            </span>
            <span className="border-2 border-espresso bg-white px-4 py-2 font-mono text-[13px]">
              <strong className="text-forest">SAMPLE</strong> ≈7 days
            </span>
            <span className="border-2 border-espresso bg-white px-4 py-2 font-mono text-[13px]">
              <strong className="text-forest">MACHINES</strong> Shima Seiki fully-fashioned
            </span>
          </div>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-espresso">
            Style cards show representative styles from each range. Send your
            own tech pack and we knit to your specification — samples from
            sketches, images or swatches.
          </p>
        </Reveal>
      </section>
    </>
  );
}
