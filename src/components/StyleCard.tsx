import Image from "next/image";
import Link from "next/link";
import { site, type Style } from "@/data/content";

export default function StyleCard({
  style,
  rangeSlug,
  rangeName,
}: {
  style: Style;
  rangeSlug: string;
  rangeName: string;
}) {
  return (
    <article className="group overflow-hidden rounded-md bg-white shadow-[0_4px_14px_rgba(123,94,76,0.12)] transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(123,94,76,0.2)]">
      <div
        className="relative aspect-[4/5] overflow-hidden bg-paper"
        style={{ aspectRatio: "4 / 5" }}
      >
        <Image
          src={style.image}
          alt={style.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain transition-transform duration-1000 motion-safe:group-hover:scale-110"
        />
      </div>
      <div className="flex items-center justify-between gap-3 px-4 py-3.5">
        <span>
          <h3 className="text-[17px] font-bold">{style.name}</h3>
          <p className="font-mono text-[11px] tracking-wide text-forest uppercase">
            {style.yarn} · {style.gauge}
          </p>
        </span>
        <Link
          href={`/contact?range=${rangeSlug}&style=${encodeURIComponent(style.name)}`}
          className="shrink-0 rounded-full border-[1.5px] border-forest px-3 py-1.5 text-[11px] font-extrabold whitespace-nowrap text-forest transition-colors hover:text-ivory"
          aria-label={`Contact us about ${style.name} (${rangeName})`}
        >
          {site.contactCta}
        </Link>
      </div>
    </article>
  );
}
