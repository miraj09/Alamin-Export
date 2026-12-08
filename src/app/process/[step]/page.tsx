import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import SpecTable from "@/components/SpecTable";
import SplitHero from "@/components/SplitHero";
import { processSteps, site } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return processSteps.map((step) => ({ step: step.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ step: string }>;
}): Promise<Metadata> {
  const { step: slug } = await params;
  const step = processSteps.find((s) => s.slug === slug);
  if (!step) return {};
  return pageMetadata({
    title: `${step.name} — Knitwear Process`,
    description: step.intro,
    path: `/process/${step.slug}`,
  });
}

export default async function ProcessStepPage({
  params,
}: {
  params: Promise<{ step: string }>;
}) {
  const { step: slug } = await params;
  const step = processSteps.find((s) => s.slug === slug);
  if (!step) notFound();

  const others = processSteps.filter((s) => s.slug !== step.slug);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Process", path: "/process" },
          { name: step.name, path: `/process/${step.slug}` },
        ]}
      />
      <SplitHero
        eyebrow={`Process · ${step.no} of ${String(processSteps.length).padStart(2, "0")}`}
        words={step.heroWords}
        image={step.image}
        imageAlt={step.imageAlt}
        imageFit="contain"
      />

      <section className="mx-auto max-w-[1280px] px-5 py-14 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal>
            <h2 className="text-2xl font-black tracking-tight uppercase sm:text-3xl">
              {step.no}. {step.name}
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-espresso">
              {step.body}
            </p>
            <ul className="mt-8 max-w-2xl border-t-2 border-espresso">
              {step.perks.map((perk) => (
                <li
                  key={perk}
                  className="flex items-center gap-3.5 border-b border-line py-3.5 text-[16px]"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest text-[15px] font-black text-ivory"
                  >
                    ✓
                  </span>
                  {perk}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120} className="p-6 sm:p-7">
            <SpecTable specs={step.specs} dark title="Spec card" />
            <Link
              href="/contact"
              className="mt-5 block rounded-full bg-gold px-6 py-3.5 text-center text-sm font-extrabold text-forest transition-colors"
            >
              {site.contactCta}
            </Link>
          </Reveal>
        </div>

        {step.details && (
          <Reveal delay={80}>
            <div className="mt-16 border-t-2 border-espresso pt-10">
              <h3 className="font-display text-2xl font-medium sm:text-3xl">
                {step.detailsTitle}
              </h3>
              <div className="mt-8 grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
                <ol className="border-t border-line">
                  {step.details.map((d) => (
                    <li key={d.title} className="border-b border-line py-5">
                      <h4 className="font-bold">{d.title}</h4>
                      <p className="mt-1.5 max-w-2xl leading-relaxed text-espresso">{d.text}</p>
                    </li>
                  ))}
                </ol>
                {step.detailImage && (
                  <Image
                    src={step.detailImage}
                    alt={step.detailImageAlt ?? ""}
                    width={1200}
                    height={900}
                    className="w-full border-2 border-espresso object-cover"
                  />
                )}
              </div>
            </div>
          </Reveal>
        )}

        <Reveal delay={100}>
          <div className="mt-16 border-t-2 border-espresso pt-8">
            <h3 className="font-mono text-[12px] font-bold tracking-[0.18em] text-forest uppercase">
              Other divisions
            </h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {others.map((other) => (
                <Link
                  key={other.slug}
                  href={`/process/${other.slug}`}
                  className="rounded-full border-2 border-espresso bg-white px-4 py-2 text-sm font-bold transition-colors hover:border-forest hover:text-forest"
                >
                  {other.no}. {other.name} →
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
