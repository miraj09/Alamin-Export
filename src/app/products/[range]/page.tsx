import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import RangeTabs from "@/components/RangeTabs";
import Reveal from "@/components/Reveal";
import SpecTable from "@/components/SpecTable";
import SplitHero from "@/components/SplitHero";
import StyleCard from "@/components/StyleCard";
import { ranges, site } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return ranges.map((range) => ({ range: range.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ range: string }>;
}): Promise<Metadata> {
  const { range: slug } = await params;
  const range = ranges.find((r) => r.slug === slug);
  if (!range) return {};
  return pageMetadata({
    title: `${range.name} — Knitwear Manufacturer`,
    description: `${range.intro} MOQ 300 per colour, samples in ~7 days.`,
    path: `/products/${range.slug}`,
  });
}

export default async function RangePage({
  params,
}: {
  params: Promise<{ range: string }>;
}) {
  const { range: slug } = await params;
  const range = ranges.find((r) => r.slug === slug);
  if (!range) notFound();

  const others = ranges.filter((r) => r.slug !== range.slug);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: range.name, path: `/products/${range.slug}` },
        ]}
      />
      <SplitHero
        eyebrow={range.eyebrow}
        words={range.heroWords}
        image={range.image}
        imageAlt={range.imageAlt}
      />
      <RangeTabs active={range.slug} />

      <section className="mx-auto max-w-[1280px] px-5 py-14 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <h2 className="font-display text-3xl font-medium sm:text-4xl">
              {range.name}
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-espresso">
              {range.intro}
            </p>
            <p className="mt-4 font-mono text-[12px] tracking-[0.1em] text-espresso uppercase">
              {site.styleCardHint}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <SpecTable specs={range.specs} title={`${range.name} — spec card`} />
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {range.styles.map((style, i) => (
            <Reveal
              key={style.name}
              delay={i * 80}
              threshold={0.4}
              className="reveal--clip"
            >
              <StyleCard style={style} rangeSlug={range.slug} rangeName={range.name} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <div className="mt-14 border-t-2 border-espresso pt-8">
            <h3 className="font-mono text-[12px] font-bold tracking-[0.18em] text-forest uppercase">
              Explore other ranges
            </h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {others.map((other) => (
                <Link
                  key={other.slug}
                  href={`/products/${other.slug}`}
                  className="rounded-full border-2 border-espresso bg-white px-4 py-2 text-sm font-bold transition-colors hover:border-forest hover:text-forest"
                >
                  {other.name} →
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
