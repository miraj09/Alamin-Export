import Image from "next/image";
import Link from "next/link";
import type { Range } from "@/data/content";

export default function RangeCard({ range }: { range: Range }) {
  return (
    <Link
      href={`/products/${range.slug}`}
      className="group relative block overflow-hidden bg-white shadow-[0_4px_14px_rgba(123,94,76,0.12)] transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(123,94,76,0.2)]"
      aria-label={`${range.name} — ${range.short}. View range`}
    >
      <div className="relative h-48 overflow-hidden sm:h-56">
        <Image
          src={range.image}
          alt={range.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {range.badge && (
          <span className="absolute top-3 left-3 rounded-full bg-gold px-3 py-1 text-[10px] font-extrabold tracking-[0.12em] text-forest uppercase">
            {range.badge}
          </span>
        )}
      </div>
      <div className="flex items-center justify-between gap-3 px-4 py-3.5">
        <span>
          <span className="block text-[17px] font-bold">{range.name}</span>
          <span className="font-mono text-[11px] tracking-wide text-forest uppercase">
            {range.short}
          </span>
        </span>
        <span className="shrink-0 text-[12px] font-extrabold tracking-wide text-forest">
          EXPLORE →
        </span>
      </div>
    </Link>
  );
}
