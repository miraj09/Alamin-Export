import type { Metadata } from "next";
import CertCard from "@/components/CertCard";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import SplitHero from "@/components/SplitHero";
import { certifications, qcPractices, site } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Compliance — Audits & Quality Control",
  description:
    "Al-Amin Export compliance: Sedex ethical trade, GOTS and OCS organic standards, and a nine-step finishing and QC line with inline checks and final inspection on every garment.",
  path: "/compliance",
});

export default function CompliancePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Compliance", path: "/compliance" },
        ]}
      />
      <SplitHero
        eyebrow="Compliance · Credentials"
        words={["Checked", "Certified"]}
        image="/images/hero-finishing-qc.jpg"
        imageAlt="Quality control and garment inspection at Al-Amin Export"
      >
        <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ivory">
          Credentials buyers can verify, and a quality line they can audit —
          reports available on request.
        </p>
      </SplitHero>

      <section aria-label="Certifications" className="mx-auto max-w-[1280px] px-5 py-14 lg:px-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <Reveal key={cert.name} delay={i * 90}>
              <CertCard
                name={cert.name}
                title={cert.title}
                text={cert.text}
                logo={cert.logo}
              />
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-espresso">
            Certification scopes and validity are confirmed per yarn and style
            at order stage. Email{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-semibold text-forest underline underline-offset-4"
            >
              {site.email}
            </a>{" "}
            for the current certificate set.
          </p>
        </Reveal>
      </section>

      <section aria-labelledby="practices-heading" className="bg-paper text-charcoal">
        <div className="mx-auto max-w-[1280px] px-5 py-16 lg:px-14">
          <Reveal>
            <p className="font-mono text-[13px] font-bold tracking-[0.2em] text-forest uppercase">
              On the factory floor
            </p>
            <h2 id="practices-heading" className="mt-3 text-4xl font-black tracking-tight uppercase">
              Nine gates. Every garment.
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-charcoal/75">
              Practices from the real finishing line — every garment checked
              at every gate, with inspection reports available to buyers on
              request.
            </p>
          </Reveal>
          <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {qcPractices.map((practice, i) => (
              <Reveal as="li" key={practice} delay={i * 60}>
                <div className="flex h-full items-center gap-3.5 border-2 border-charcoal bg-white px-5 py-4">
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest text-[15px] font-black text-ivory"
                  >
                    ✓
                  </span>
                  <span className="font-semibold">{practice}</span>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
