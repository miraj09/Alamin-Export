import Image from "next/image";
import Link from "next/link";
import { nav, processSteps, ranges, site } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-espresso text-ivory">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-14">
        <div>
          <Image src="/images/logo-white.png" alt="Al-Amin Export Ltd" width={1206} height={360} className="h-14 w-auto" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory">
            100% export-oriented sweater manufacturer in Bangladesh since 2002.
            Fully-fashioned knitwear, engineered from yarn to label.
          </p>
          <p className="mt-4 font-mono text-xs tracking-[0.14em] text-ivory">
            EST. 2002 · NARAYANGANJ, BANGLADESH
          </p>
        </div>

        <nav aria-label="Products">
          <h2 className="font-mono text-xs font-bold tracking-[0.2em] text-ivory">
            PRODUCTS
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {ranges.map((range) => (
              <li key={range.slug}>
                <Link
                  href={`/products/${range.slug}`}
                  className="text-ivory transition-colors hover:underline"
                >
                  {range.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="font-mono text-xs font-bold tracking-[0.2em] text-ivory">
            COMPANY
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-ivory transition-colors hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {processSteps.map((step) => (
              <li key={step.slug}>
                <Link
                  href={`/process/${step.slug}`}
                  className="text-ivory transition-colors hover:underline"
                >
                  {step.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-mono text-xs font-bold tracking-[0.2em] text-ivory">
            CONTACT
          </h2>
          <address className="mt-4 text-sm leading-relaxed text-ivory not-italic">
            {site.address.line1}
            <br />
            {site.address.line2}
          </address>
          <p className="mt-3 text-sm">
            <a
              href={`mailto:${site.email}`}
              className="font-semibold text-ivory underline decoration-gold decoration-2 underline-offset-4"
            >
              {site.email}
            </a>
          </p>
          <Link
            href="/contact"
            className="button-hover-clear mt-5 inline-block rounded-full bg-gold px-5 py-2.5 text-[13px] font-extrabold text-espresso"
          >
            {site.contactCta}
          </Link>
        </div>
      </div>

      <div className="border-t border-ivory/15">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-3 px-5 py-5 text-xs text-ivory lg:px-14">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="ml-auto font-mono tracking-[0.14em]">
            FROM YARN TO YOUR LABEL
          </p>
        </div>
      </div>
    </footer>
  );
}
