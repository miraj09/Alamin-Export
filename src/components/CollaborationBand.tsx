import Link from "next/link";
import { site } from "@/data/content";

export default function CollaborationBand() {
  return (
    <section className="bg-espresso text-ivory">
      <div className="knit-tex mx-auto flex max-w-[1280px] flex-col items-start gap-6 px-5 py-14 sm:flex-row sm:items-center lg:px-14">
        <div>
          <p className="text-[11px] font-bold tracking-[0.3em] text-ivory uppercase">
            New season · New label · New range
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">
            Let&apos;s start a new collaboration.
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ivory">
            Send a sketch, tech pack or swatch — we return a sample in about
            seven days. MOQ 300 pieces per colour.
          </p>
        </div>
        <Link
          href="/contact"
          className="shrink-0 rounded-full bg-ivory px-7 py-3.5 text-sm font-extrabold text-espresso transition-colors hover:text-forest sm:ml-auto"
        >
          {site.contactCta}
        </Link>
      </div>
    </section>
  );
}
