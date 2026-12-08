import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import SplitHero from "@/components/SplitHero";
import Timeline from "@/components/Timeline";
import {
  companyStats,
  companyStory,
  departments,
  factoryVideo,
  site,
} from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Company — Our Story Since 2002",
  description:
    "Al-Amin Export Ltd: a 100% export-oriented sweater factory in Narayanganj, Bangladesh, established June 2002. Shima Seiki fully-fashioned knitting, six export ranges, one composite unit.",
  path: "/company",
});

export default function CompanyPage() {
  const factoryAddress = `${site.address.line1}, ${site.address.line2}`;

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Company", path: "/company" },
        ]}
      />
      <SplitHero
        eyebrow="Company · Est. 2002"
        words={["Our", "Story"]}
        image="/images/building-wide.jpg"
        imageAlt="Al-Amin Export Ltd factory building in Narayanganj, Bangladesh"
        overlay="soft"
        titleFont="playfair"
      />

      <section className="border-b border-line bg-paper text-charcoal">
        <div className="mx-auto max-w-[1280px] px-5 py-16 lg:px-14">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
            <Reveal>
              <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-forest uppercase">
                {companyStory.eyebrow}
              </p>
              <h2 className="mt-3 max-w-xl font-display text-4xl font-medium text-espresso sm:text-5xl">
                {companyStory.heading}
              </h2>
              <div className="mt-8">
                <Timeline />
              </div>
            </Reveal>

            <Reveal delay={100} className="lg:border-l lg:border-line lg:pl-10">
              <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-forest uppercase">
                {companyStory.divisionsEyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium text-espresso">
                {companyStory.divisionsHeading}
              </h2>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {departments.map((dept, i) => (
                  <Reveal key={dept.no} delay={i * 50}>
                    <div className="h-full border border-line bg-ivory px-5 py-5 transition-colors hover:border-forest/60">
                      <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-forest">
                        {dept.no}
                      </p>
                      <p className="mt-2 text-[16px] font-semibold text-charcoal">{dept.name}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-14 lg:px-14">
        <Reveal>
          <p className="font-mono text-[12px] font-bold tracking-[0.18em] text-forest uppercase">
            Visit the factory
          </p>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed text-espresso">
            An experienced management team runs the factory day to day, and
            buyer visits are welcome — come and see the knitting floor, the
            nine finishing gates and the samples in progress at Al-Amin
            Centre, Madani Nagar, Sanarpar, Siddirganj, Narayanganj. Our
            commitment on every order is quality, quantity and timely
            delivery.
          </p>
        </Reveal>
      </section>

      <section aria-label="Factory facts" className="mx-auto max-w-[1280px] px-5 py-16 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <h2 className="font-display text-3xl font-medium sm:text-4xl">
              One composite unit, yarn to carton.
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-espresso">
              Design, sampling, knitting, linking, finishing, quality control
              and export packing happen under one roof at {site.address.line1},{" "}
              {site.address.line2}. That control is why a sample takes about
              seven days — and why every garment is checked at every gate.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-3">
              {companyStats.map((stat) => (
                <div key={stat.label} className="border-2 border-espresso bg-white p-5">
                  <dd className="font-display text-3xl font-medium">{stat.value}</dd>
                  <dt className="mt-1 font-mono text-[11px] tracking-[0.16em] text-forest uppercase">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={120}>
            <div className="border-2 border-espresso bg-paper p-7">
              <h3 className="font-mono text-[12px] font-bold tracking-[0.18em] text-forest uppercase">
                Factory facts
              </h3>
              <dl className="mt-3">
                {[
                  ["Established", "June 2002"],
                  ["Orientation", "100% export-oriented"],
                  ["Machines", "Shima Seiki fully-fashioned"],
                  ["Design", "Shima Seiki Apex CAD"],
                  ["Gauges", "5 · 7 · 10 · 12 · 14"],
                  ["Techniques", "Cable · Jacquard · Intarsia"],
                  ["MOQ", "300 pieces per colour"],
                  ["Capacity", "Available on request"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-baseline justify-between gap-4 border-b border-line py-2.5 font-mono text-[13.5px]"
                  >
                    <dt className="text-espresso">{label.toUpperCase()}</dt>
                    <dd className="text-right font-bold text-forest">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm leading-relaxed text-espresso">
                Planning a factory visit or a capacity discussion? Write to{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="font-semibold text-forest underline underline-offset-4"
                >
                  {site.email}
                </a>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="factory-video-heading"
        className="border-t border-line bg-ivory"
      >
        <div className="mx-auto max-w-[1280px] px-5 py-16 lg:px-14">
          <Reveal>
            <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-forest uppercase">
              {factoryVideo.eyebrow}
            </p>
            <h2
              id="factory-video-heading"
              className="mt-2 font-display text-3xl font-medium sm:text-4xl"
            >
              {factoryVideo.heading}
            </h2>
            <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-espresso">
              {factoryVideo.description}
            </p>
          </Reveal>
          <Reveal delay={100} className="mt-8">
            <div className="overflow-hidden border-2 border-espresso bg-espresso">
              <video
                src={factoryVideo.src}
                poster={factoryVideo.poster}
                controls
                playsInline
                preload="metadata"
                className="aspect-video w-full object-cover"
              >
                Your browser does not support embedded video.
              </video>
              <p className="border-t border-espresso bg-espresso px-4 py-3 font-mono text-[11px] tracking-[0.16em] text-ivory uppercase">
                {factoryVideo.caption}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="factory-location-heading"
        className="bg-paper"
      >
        <div className="mx-auto max-w-[1280px] px-5 py-16 lg:px-14">
          <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-forest uppercase">
                {site.factoryLocationHeading}
              </p>
              <h2
                id="factory-location-heading"
                className="mt-2 font-display text-3xl font-medium sm:text-4xl"
              >
                {factoryAddress}
              </h2>
            </div>
            <a
              href={site.factoryMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-full border-2 border-espresso px-5 py-3 text-center text-sm font-extrabold transition-colors hover:text-ivory"
            >
              {site.openMapLabel} →
            </a>
          </div>
          <div className="h-[320px] w-full overflow-hidden border-2 border-espresso bg-white sm:h-[400px] lg:h-[480px]">
            <iframe
              src={site.factoryMapEmbedUrl}
              width={600}
              height={450}
              title={site.factoryLocationMapTitle}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="h-full w-full border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
