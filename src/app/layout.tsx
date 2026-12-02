import type { Metadata, Viewport } from "next";
import { Archivo, Bodoni_Moda, Cormorant_Garamond, Hanken_Grotesk, IBM_Plex_Serif, Spectral } from "next/font/google";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { business, siteUrl } from "@/config/business";
import { activeVertical } from "@/config/verticals";
import "./globals.css";

const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--f-body", display: "swap" });
const spectral = Spectral({ subsets: ["latin"], weight: ["300", "400"], variable: "--f-spectral", display: "swap", preload: false });
const bodoni = Bodoni_Moda({ subsets: ["latin"], variable: "--f-bodoni", display: "swap", preload: false });
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--f-archivo", display: "swap", preload: false });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--f-cormorant", display: "swap", preload: false });
const plex = IBM_Plex_Serif({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-plex", display: "swap", preload: false });

const name = business.name || activeVertical.fallbackName;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${name} | Book a consultation`, template: `%s | ${name}` },
  description: activeVertical.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: name, title: name, description: activeVertical.description },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fonts = [body, spectral, bodoni, archivo, cormorant, plex].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={fonts}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
