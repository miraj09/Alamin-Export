"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const BARS = [
  { color: "#F3EDE2", delay: "0.05s" },
  { color: "#C5A253", delay: "0.12s" },
  { color: "#1E3A2F", delay: "0.19s" },
  { color: "#513020", delay: "0.26s" },
  { color: "#C5A253", delay: "0.33s" },
];

/**
 * Davaris-style branded intro loader.
 * First load per session only; skippable by click/Escape; never shown to
 * reduced-motion users. Content underneath is never blocked from rendering.
 */
export default function Loader() {
  const [phase, setPhase] = useState<"hidden" | "play" | "done">("hidden");
  const timers = useRef<number[]>([]);

  const finish = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    setPhase("done");
    try {
      sessionStorage.setItem("aa-loader-seen", "1");
    } catch {
      /* storage unavailable — loader simply shows again next load */
    }
    timers.current.push(window.setTimeout(() => setPhase("hidden"), 850));
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem("aa-loader-seen") === "1";
    } catch {
      seen = false;
    }
    if (reduced || seen) return;

    const localTimers = timers.current;
    const raf = window.requestAnimationFrame(() => setPhase("play"));
    localTimers.push(window.setTimeout(finish, 1750));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
      localTimers.forEach((t) => window.clearTimeout(t));
    };
  }, [finish]);

  if (phase === "hidden") return null;

  return (
    <div
      role="presentation"
      aria-hidden="true"
      onClick={finish}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center gap-5 bg-espresso text-ivory transition-transform duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] ${phase === "play" ? "loader-play translate-y-0" : "-translate-y-full"
        }`}
    >
      <div className="loader-fade">
        <Image src="/images/logo-white.png" alt="" width={1206} height={360} priority className="h-16 w-auto sm:h-20" />
      </div>
      <div className="flex gap-1.5" aria-hidden="true">
        {BARS.map((bar) => (
          <span
            key={bar.color}
            className="loader-bar block h-11 w-2.5"
            style={{ background: bar.color, transitionDelay: bar.delay }}
          />
        ))}
      </div>
      <p
        className="loader-fade text-[11px] font-bold tracking-[0.34em] text-ivory"
        style={{ transitionDelay: "0.35s" }}
      >
        SWEATERS THAT INSPIRE · SINCE 2002
      </p>
    </div>
  );
}
