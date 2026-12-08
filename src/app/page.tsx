import Image from "next/image";
import Link from "next/link";
import ExpandCollections from "@/components/ExpandCollections";
import GaugeExplorer from "@/components/GaugeExplorer";
import Reveal from "@/components/Reveal";
import { certifications, divisions, heroStats, site, specStrip, yarns } from "@/data/content";

export default function HomePage() {
  return (
    <>
      {/* Cinematic hero */}
      <section data-site-hero className="relative overflow-hidden bg-espresso text-ivory">
        <Image
          src={site.heroImage}
          alt={site.heroImageAlt}
          fill
          priority
          sizes="100vw"
          className="hero-settle object-cover opacity-75"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-espresso/92 via-espresso/60 to-espresso/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-espresso/30"
        />
        <div className="relative mx-auto max-w-[1280px] px-5 pt-24 pb-16 sm:pt-32 lg:px-14">
          <p
            className="rise-in text-[12px] font-bold tracking-[0.34em] text-ivory uppercase"
            style={{ "--rise-delay": "100ms" } as React.CSSProperties}
          >
            Sweater Manufacturer · Est. 2002
          </p>
          <h1
            className="rise-in mt-5 font-display text-5xl leading-[1.04] font-medium sm:text-7xl"
            style={{ "--rise-delay": "250ms" } as React.CSSProperties}
          >
            Sweaters that
            <br />
            inspire.
          </h1>
          <p
            className="rise-in mt-6 max-w-xl text-lg leading-relaxed text-ivory"
            style={{ "--rise-delay": "400ms" } as React.CSSProperties}
          >
            100% export-oriented knitwear from Bangladesh — designed, knitted
            and finished for the world&apos;s fashion brands.
          </p>
          <div
            className="rise-in mt-8 flex flex-wrap gap-3"
            style={{ "--rise-delay": "550ms" } as React.CSSProperties}
          >
            <Link
              href="/products"
              className="rounded-full bg-ivory px-7 py-3.5 text-sm font-extrabold text-espresso transition-colors hover:text-forest"
            >
              EXPLORE THE COLLECTION
            </Link>
            <Link
              href="/contact"
              className="rounded-full border-2 border-ivory/70 px-7 py-3.5 text-sm font-extrabold text-ivory transition-colors hover:text-espresso"
            >
              {site.contactCta}
            </Link>
          </div>
          <dl className="mt-16 grid max-w-3xl grid-cols-1 gap-6 border-t border-ivory/30 pt-6 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <dt className="order-2 mt-1 text-[11px] tracking-[0.18em] text-ivory uppercase">
                  {stat.label}
                </dt>
                <dd className="font-display text-2xl font-medium">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Spec sheet */}
      <section aria-labelledby="engineered-heading" className="bg-paper text-charcoal">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:px-14">
          <div>
            <Reveal>
              <h2
                id="engineered-heading"
                className="text-5xl leading-[1.02] font-black tracking-tight uppercase sm:text-6xl"
              >
                The Sweater,
                <br />
                <span className="text-forest">Engineered.</span>
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-charcoal/75">
                Every style moves through five numbered divisions — with a
                quality gate at each step, from first sketch to sealed carton.
              </p>
            </Reveal>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {specStrip.map((spec, i) => (
                <Reveal key={spec.label} delay={i * 100}>
                  <div className="border-2 border-charcoal bg-white p-4">
                    <p className="font-mono text-[11px] tracking-[0.16em] text-forest uppercase">
                      {spec.label}
                    </p>
                    <p className="mt-1.5 text-xl font-extrabold sm:text-2xl">
                      {spec.value}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
            <ol className="mt-8 border-t-2 border-charcoal">
              {divisions.map((division, i) => (
                <Reveal as="li" key={division.no} delay={i * 80}>
                  <Link
                    href={division.href}
                    className="group flex items-center justify-between border-b border-charcoal/15 py-3.5 font-mono text-[15px] transition-colors hover:text-forest"
                  >
                    <span>
                      <span className="font-bold text-forest">{division.no}.</span>{" "}
                      {division.name.toUpperCase()}
                    </span>
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ol>
          </div>

          <Reveal delay={150} className="yarn-bars-reveal">
            <div className="relative h-full min-h-[420px] overflow-hidden border-2 border-charcoal bg-mist">
              <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pb-16">
                {yarns.map((yarn, i) => (
                  <div
                    key={yarn.name}
                    className="yarn-bar knit-stripes flex h-16 items-center border border-charcoal/40 px-4 font-mono text-[13px] tracking-[0.14em] uppercase"
                    style={
                      {
                        "--knit-a": yarn.a,
                        "--knit-b": yarn.b,
                        "--knit-w": "12px",
                        "--bar-delay": `${i * 550}ms`,
                      } as React.CSSProperties
                    }
                  >
                    <span className="bg-ivory px-2 py-1 text-charcoal">{yarn.name}</span>
                  </div>
                ))}
              </div>
              <p className="absolute right-0 bottom-0 left-0 bg-charcoal/90 px-4 py-3 font-mono text-[12px] tracking-[0.16em] text-paper uppercase">
                Yarns · Sourcing · Colour
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Scroll-expanding Collections */}
      <ExpandCollections />

      {/* Gauge Explorer */}
      <section aria-labelledby="gauge-heading" className="bg-paper text-charcoal">
        <div className="mx-auto max-w-[1280px] px-5 py-20 lg:px-14">
          <Reveal>
            <p className="font-mono text-[13px] font-bold tracking-[0.2em] text-forest uppercase">
              Buyer tool — try it
            </p>
            <h2
              id="gauge-heading"
              className="mt-3 text-4xl font-black tracking-tight uppercase sm:text-5xl"
            >
              Gauge Explorer
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-charcoal/75">
              Buyers choose the knit before they ask the price. Tap a gauge —
              the stitch, weight and best use update instantly.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-8">
            <GaugeExplorer />
          </Reveal>
        </div>
      </section>

      {/* Compliance teaser */}
      <section aria-labelledby="compliance-heading" className="bg-ivory">
        <div className="mx-auto max-w-[1280px] px-5 py-20 lg:px-14">
          <Reveal>
            <p className="font-mono text-[13px] font-bold tracking-[0.2em] text-forest uppercase">
              Compliance · Credentials
            </p>
            <h2
              id="compliance-heading"
              className="mt-3 font-display text-4xl font-medium sm:text-5xl"
            >
              Checked at every gate.
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-espresso">
              Nine finishing steps, inline QC and final inspection on every
              garment — with audit and certification reports available to
              buyers on request.
            </p>
          </Reveal>
          <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-5">
            {certifications.map((cert, i) => (
              <Reveal key={cert.name} delay={i * 90}>
                <Image
                  src={cert.logo}
                  alt={`${cert.name} logo`}
                  width={480}
                  height={360}
                  className="h-16 w-auto object-contain"
                />
              </Reveal>
            ))}
            <Reveal delay={certifications.length * 90}>
              <Link
                href="/compliance"
                className="inline-flex items-center rounded-full bg-espresso px-6 py-3.5 text-sm font-extrabold text-ivory transition-colors"
              >
                SEE COMPLIANCE →
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
