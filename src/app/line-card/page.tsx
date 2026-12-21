import type { Metadata } from "next";
import { LineCardSheet } from "@/components/line-card/line-card-sheet";
import { LineCardToolbar } from "@/components/line-card/line-card-toolbar";
import {
  buildLineCardJsonLd,
  serializeJsonLd,
  SITE_URL,
} from "@/lib/seo-schema";

const LINE_CARD_TITLE =
  "Official 1-Page Line Card | East Coast Electronics & Data (ECED Inc.)";
const LINE_CARD_DESCRIPTION =
  "Printable 1-page US Letter aerospace and military electronics line card for ECED Inc. — 21 product categories, 37 manufacturers, 33 military specifications (D38999, M22759, M27500, BMS13), and AS9120B / ISO 9001:2015 certified value-added services.";

export const metadata: Metadata = {
  title: LINE_CARD_TITLE,
  description: LINE_CARD_DESCRIPTION,
  alternates: {
    canonical: "/line-card",
  },
  openGraph: {
    title: LINE_CARD_TITLE,
    description: LINE_CARD_DESCRIPTION,
    url: `${SITE_URL}/line-card`,
    siteName: "East Coast Electronics & Data (ECED Inc.)",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: LINE_CARD_TITLE,
    description: LINE_CARD_DESCRIPTION,
  },
};

export default function LineCardPage() {
  const lineCardJsonLd = buildLineCardJsonLd();

  return (
    <div className="min-h-screen bg-surface-subtle print:h-auto print:min-h-0 print:overflow-hidden print:bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(lineCardJsonLd) }}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 print:hidden"
      >
        Skip to main content
      </a>

      {/* Screen-only Action Toolbar */}
      <LineCardToolbar />

      {/* Main Executive Line Card Sheet */}
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-5xl px-4 py-6 outline-none sm:px-6 sm:py-8 print:m-0 print:max-w-none print:p-0"
      >
        <LineCardSheet />
      </main>
    </div>
  );
}
