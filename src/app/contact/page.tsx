import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import DossierForm from "@/components/DossierForm";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import SplitHero from "@/components/SplitHero";
import { site } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact — Production Dossier",
  description:
    "Start a knitwear order with Al-Amin Export: category, quantity, target price, deadline and tech-pack in five steps. MOQ 300 per colour, samples in ~7 days. info@alaminexport.com",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      <SplitHero
        eyebrow="Contact · Start an Order"
        words={["Production", "Dossier"]}
      >
        <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ivory">
          Five steps, three minutes. Tell us the category, quantity, target
          price, deadline and tech-pack — we reply with sampling next steps.
        </p>
      </SplitHero>

      <section className="mx-auto max-w-[1280px] px-5 py-14 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <Suspense
              fallback={
                <div className="border-2 border-espresso bg-white p-9 text-espresso">
                  Loading the dossier form…
                </div>
              }
            >
              <DossierForm />
            </Suspense>
          </Reveal>

          <Reveal delay={120}>
            <div className="space-y-4">
              <div className="border-2 border-espresso bg-white p-6">
                <h2 className="font-mono text-[12px] font-bold tracking-[0.18em] text-forest uppercase">
                  Email — new orders &amp; exports
                </h2>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-3 block text-lg font-bold text-espresso underline decoration-gold decoration-2 underline-offset-4 hover:text-forest"
                >
                  {site.email}
                </a>
                <p className="mt-2 text-sm leading-relaxed text-espresso">
                  Artwork and Pantone references for embroidery also go to this
                  address.
                </p>
              </div>

              <div className="border-2 border-espresso bg-white p-6">
                <h2 className="font-mono text-[12px] font-bold tracking-[0.18em] text-forest uppercase">
                  Factory
                </h2>
                <address className="mt-3 text-[15px] leading-relaxed text-espresso not-italic">
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                </address>
                <p className="mt-2 text-sm leading-relaxed text-espresso">
                  Factory visits by appointment — write ahead and we will
                  arrange the tour.
                </p>
              </div>

              <div className="border-2 border-dashed border-espresso/40 bg-paper p-6">
                <h2 className="font-mono text-[12px] font-bold tracking-[0.18em] text-forest uppercase">
                  WhatsApp
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-espresso">
                  {site.whatsapp
                    ? site.whatsapp
                    : "A WhatsApp number is being added — email reaches us fastest today."}
                </p>
              </div>

              <div className="bg-espresso p-6 text-paper">
                <h2 className="font-mono text-[12px] font-bold tracking-[0.18em] text-paper uppercase">
                  Before you write
                </h2>
                <ul className="mt-3 space-y-2 font-mono text-[13.5px]">
                  <li className="flex justify-between gap-3 border-b border-white/15 py-2">
                    <span className="text-paper/70">MOQ</span>
                    <strong>300 / colour</strong>
                  </li>
                  <li className="flex justify-between gap-3 border-b border-white/15 py-2">
                    <span className="text-paper/70">SAMPLE</span>
                    <strong>≈7 days</strong>
                  </li>
                  <li className="flex justify-between gap-3 py-2">
                    <span className="text-paper/70">GAUGES</span>
                    <strong>5–14GG</strong>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 pb-16 lg:px-14">
        <Reveal>
          <h2 className="font-display text-2xl font-medium sm:text-3xl">Find the factory</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-espresso">
            {site.address.line1}, {site.address.line2}, {site.address.locality}, {site.address.country}. Buyer visits are welcome — email{" "}
            <a href={`mailto:${site.email}`} className="font-bold text-forest underline underline-offset-4">
              {site.email}
            </a>{" "}
            to arrange a time.
          </p>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Al-Amin+Centre+Madani+Nagar+Sanarpar+Siddirganj+Narayanganj"
            target="_blank"
            rel="noreferrer"
            className="mt-6 block"
          >
            <Image
              src="/images/map-narayanganj.jpg"
              alt="Map of the Al-Amin Centre area in Narayanganj"
              width={1600}
              height={565}
              className="w-full border-2 border-espresso object-cover"
            />
          </a>
          <p className="mt-3 font-mono text-[12px] tracking-[0.14em] text-espresso uppercase">
            Tap the map to open in Google Maps
          </p>
        </Reveal>
      </section>
    </>
  );
}
