"use client";

import { useEffect, useRef } from "react";

type NetworkInformation = EventTarget & {
  effectiveType?: string;
  saveData?: boolean;
};

type NavigatorWithNetworkInformation = Navigator & {
  connection?: NetworkInformation;
};

export default function HeroVideo({ poster }: { poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const connection = (navigator as NavigatorWithNetworkInformation).connection;
    const slowNetworkTypes = new Set(["slow-2g", "2g", "3g"]);
    const syncPlayback = () => {
      if (
        motionPreference.matches ||
        connection?.saveData ||
        slowNetworkTypes.has(connection?.effectiveType ?? "")
      ) {
        video.pause();
        return;
      }

      void video.play().catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        console.error("Unable to autoplay homepage hero video.", error);
      });
    };

    syncPlayback();
    motionPreference.addEventListener("change", syncPlayback);
    connection?.addEventListener("change", syncPlayback);
    return () => {
      motionPreference.removeEventListener("change", syncPlayback);
      connection?.removeEventListener("change", syncPlayback);
      video.pause();
    };
  }, []);

  return (
    <video
      ref={videoRef}
      muted
      loop
      playsInline
      controls={false}
      preload="none"
      poster={poster}
      width={1920}
      height={1080}
      aria-hidden="true"
      tabIndex={-1}
      className="absolute inset-0 h-full w-full object-cover opacity-75"
    >
      <source
        src="/images/knit-wing-hero-pack/hero-landscape-fill.mp4"
        type="video/mp4"
      />
      Your browser does not support background video.
    </video>
  );
}
