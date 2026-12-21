import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { RfqProvider } from "@/components/rfq/rfq-provider";
import { SITE_URL } from "@/lib/seo-schema";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const DEFAULT_TITLE =
  "East Coast Electronics & Data (ECED Inc.) | AS9120B Military & Aerospace Electronic Components Distributor";
const DEFAULT_DESCRIPTION =
  "AS9120B & ISO 9001:2015 certified Woman-Owned Small Business in Brodheadsville, PA serving aerospace, defense, and commercial programs since 1993. Stocking D38999 connectors, M22759/M27500/BMS13 wire & cable, 37 key manufacturers, and GIDEP / SAE AS5553 quality assurance.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | ECED Inc.",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: "ECED Inc.",
  category: "Aerospace & Defense Electronic Component Distribution",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "ECED Inc",
    "East Coast Electronics & Data",
    "AS9120B distributor",
    "ISO 9001:2015 electronic components distributor",
    "Woman-Owned Small Business aerospace distributor",
    "WOSB defense electronics supplier",
    "MIL-SPEC wire and cable distributor",
    "D38999 connectors",
    "M22759 hookup wire",
    "M27500 shielded cable",
    "BMS13 Boeing wire",
    "Airbus wire distributor",
    "M23053 heat shrink tubing",
    "M39029 crimp contacts",
    "M39003 tantalum capacitors",
    "Amphenol distributor",
    "Glenair distributor",
    "Raychem TE wire and tubing",
    "ITT Cannon connectors",
    "Alpha Wire distributor",
    "Belden cable distributor",
    "Nexans aerospace wire",
    "SAE AS5553 counterfeit prevention",
    "GIDEP member distributor",
    "RoHS compliant defense components",
    "aerospace kitting and cutting marking",
    "Brodheadsville PA electronic components",
    "Pennsylvania military electronics distributor",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    siteName: "East Coast Electronics & Data (ECED Inc.)",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground selection:bg-accent selection:text-accent-foreground">
        <RfqProvider>{children}</RfqProvider>
      </body>
    </html>
  );
}
