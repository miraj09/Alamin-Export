"use client";

import { useState } from "react";
import { timeline } from "@/data/content";

export default function Timeline() {
  const [active, setActive] = useState(0);
  const item = timeline[active];

  return (
    <div className="border-t border-line pt-6">
      <div role="group" aria-label="Company timeline" className="flex flex-wrap gap-2">
        {timeline.map((entry, i) => (
          <button
            key={entry.id}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`rounded-full border-2 px-5 py-2 font-display text-base transition-colors ${
              i === active
                ? "border-forest bg-forest font-bold text-ivory"
                : "border-line bg-ivory text-espresso hover:border-forest hover:text-forest"
            }`}
          >
            {entry.label}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-7">
        <h3 className="font-display text-3xl font-medium text-espresso">{item.title}</h3>
        <p className="mt-3 max-w-3xl text-[17px] leading-relaxed text-charcoal/75">
          {item.text}
        </p>
      </div>
    </div>
  );
}
