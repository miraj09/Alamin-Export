"use client";

import { useState } from "react";
import { gauges } from "@/data/content";

export default function GaugeExplorer() {
  const [active, setActive] = useState(1); // 7GG default
  const gauge = gauges[active];

  return (
    <div className="border-2 border-dashed border-forest bg-white p-6 sm:p-8">
      <div
        role="group"
        aria-label="Choose a knit gauge"
        className="flex flex-wrap gap-2.5"
      >
        {gauges.map((g, i) => (
          <button
            key={g.id}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`h-14 w-24 rounded-lg border-2 font-mono text-lg font-bold transition-colors ${
              i === active
                ? "border-forest bg-forest text-ivory"
                : "border-espresso bg-paper text-espresso hover:border-forest hover:text-forest"
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div
        aria-hidden="true"
        className="knit-stripes mt-6 h-24 border border-line transition-all duration-500"
        style={
          {
            "--knit-a": gauge.colorA,
            "--knit-b": gauge.colorB,
            "--knit-w": `${gauge.stitchWidth}px`,
          } as React.CSSProperties
        }
      />

      <p className="mt-5 text-lg leading-relaxed" aria-live="polite">
        <strong className="font-mono text-forest">{gauge.title}.</strong>{" "}
        {gauge.description}
      </p>
      <p className="mt-3 font-mono text-[12px] tracking-[0.08em] text-espresso uppercase">
        Shima Seiki fully-fashioned · Garment gauges 5–14 · Accessories 7–12
      </p>
    </div>
  );
}
