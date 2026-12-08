import type { Metadata } from "next";
import {
  Archivo,
  Cormorant_Garamond,
  Fraunces,
  IBM_Plex_Mono,
} from "next/font/google";
import type { ReactNode } from "react";
import CollaborationBand from "@/components/CollaborationBand";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/JsonLd";
import Loader from "@/components/Loader";
import { rootMetadata } from "@/lib/seo";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = rootMetadata;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${cormorantGaramond.variable} ${archivo.variable} ${plexMono.variable} bg-ivory text-espresso antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[110] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-ivory"
        >
          Skip to content
        </a>
        <Loader />
        <Header />
        <main id="main">{children}</main>
        <CollaborationBand />
        <Footer />
        <OrganizationJsonLd />
        <WebSiteJsonLd />
      </body>
    </html>
  );
}
