import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/about-section";
import { CatalogSection } from "@/components/sections/catalog-section";
import { CertificationsSection } from "@/components/sections/certifications-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { QualitySection } from "@/components/sections/quality-section";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteHeader } from "@/components/sections/site-header";
import { TrustedBySection } from "@/components/sections/trusted-by-section";
import { buildHomePageJsonLd, serializeJsonLd } from "@/lib/seo-schema";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const homeJsonLd = buildHomePageJsonLd();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd) }}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
      >
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <HeroSection />
        <TrustedBySection />
        <AboutSection />
        <CertificationsSection />
        <CatalogSection />
        <QualitySection />
        <ContactSection />
      </main>

      <SiteFooter />
    </div>
  );
}
