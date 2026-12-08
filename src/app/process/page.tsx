import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import SplitHero from "@/components/SplitHero";
import { divisions, processSteps, yarnList } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Process — From Sketch to Sealed Carton",
  description:
    "Al-Amin Export's five-division knitwear process: design & sampling on Apex CAD, Shima Seiki fully-fashioned knitting, nine-step finishing and QC, embroidery and export packing.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Process", path: "/process" },
        ]}
      />
      <SplitHero
        eyebrow="Process · Five Divisions"
        words={["The Sweater,", "Engineered"]}
        image="/images/design-sampling.jpg"
        imageAlt="Design and sampling at Al-Amin Export"
      >
        <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ivory">
          One factory, five numbered divisions, a quality gate at every step —
          from first sketch to sealed carton.
        </p>
      </SplitHero>

      <section className="mx-auto max-w-[1280px] px-5 pt-14 lg:px-14">
        <Reveal>
          <Image
            src="/images/hero-factory-floor.jpg"
            alt="Inside the Al-Amin factory — finishing and quality control"
            width={1920}
            height={474}
            className="w-full border-2 border-espresso object-cover"
          />
        </Reveal>
      </section>

      <section aria-label="Manufacturing" className="mx-auto max-w-[1280px] px-5 py-14 lg:px-14">
        <Reveal>
          <p className="font-mono text-[12px] font-bold tracking-[0.18em] text-forest uppercase">
            Manufacturing · One Composite Unit
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">
            Design, knitting and finishing under one roof.
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-espresso">
            Al-Amin is a modern composite unit: design and sampling run
            in-house, yarns and trims are sourced for both chunky and
            lightweight garments, and every order moves from Apex CAD to
            sealed carton without leaving the factory. Natural fibres are
            chosen for softness on the skin and long-lasting comfort;
            man-made yarns cover fashion and classic looks alike.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {yarnList.map((y) => (
              <span key={y} className="rounded-full border border-espresso/25 bg-white px-3.5 py-1.5 text-sm font-semibold">
                {y}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      <section aria-label="Process divisions" className="bg-paper text-charcoal">
        <div className="mx-auto max-w-[1280px] px-5 py-16 lg:px-14">
          <ol className="border-t-2 border-charcoal">
            {divisions.map((division, i) => (
              <Reveal as="li" key={division.no} delay={i * 70}>
                <Link
                  href={division.href}
                  className="group flex items-center justify-between gap-4 border-b border-charcoal/15 py-5 transition-colors hover:text-forest"
                >
                  <span className="font-mono text-lg sm:text-xl">
                    <span className="font-bold text-forest">{division.no} </span>{" "}
                    {division.name.toUpperCase()}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-xl transition-transform group-hover:translate-x-1.5"
                  >
                    →
                  </span>
                </Link>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section aria-label="Capability pages" className="mx-auto max-w-[1280px] px-5 py-16 lg:px-14">
        <Reveal>
          <h2 className="font-display text-3xl font-medium sm:text-4xl">
            Inside each division
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {processSteps.map((step, i) => (
            <Reveal key={step.slug} delay={i * 80}>
              <Link
                href={`/process/${step.slug}`}
                className="group block h-full border-2 border-espresso bg-white p-6 transition-colors hover:border-forest sm:p-8"
              >
                <p className="font-mono text-[12px] font-bold tracking-[0.16em] text-forest">
                  {step.no}  CAPABILITY
                </p>
                <h3 className="mt-3 text-2xl font-extrabold uppercase">
                  {step.name}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-espresso">
                  {step.intro}
                </p>
                <p className="mt-5 text-sm font-extrabold text-forest">
                  READ THE SPEC →
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
