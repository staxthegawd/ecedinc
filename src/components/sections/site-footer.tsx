"use client";

import {
  ArrowUp,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { COMPANY_INFO } from "@/data/eced";

const FOOTER_NAV_LINKS = [
  { label: "About Us", href: "/#company-background", isRoute: false },
  { label: "Certifications", href: "/#certifications", isRoute: false },
  { label: "Products & Specs", href: "/#products", isRoute: false },
  { label: "Quality Policy", href: "/#quality-policy", isRoute: false },
  { label: "Printable Line Card", href: "/line-card", isRoute: true },
  { label: "Contacts", href: "/#contacts", isRoute: false },
] as const;

export function SiteFooter() {
  const pathname = usePathname();
  const [showBackToTop, setShowBackToTop] = useState(false);

  const currentYear = new Date().getFullYear();

  useEffect(() => {
    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const next = window.scrollY > 400;
        setShowBackToTop((prev) => (prev === next ? prev : next));
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="border-t-4 border-t-primary bg-surface-navy text-surface-navy-foreground print:hidden">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Brand & Identity Column (4 cols) */}
            <div className="space-y-4 lg:col-span-4">
              <Link
                href="/"
                aria-label={`${COMPANY_INFO.name} — Back to top`}
                onClick={(e) => {
                  if (pathname === "/") {
                    e.preventDefault();
                    scrollToTop();
                    if (window.location.hash) {
                      window.history.replaceState(null, "", "/");
                    }
                  }
                }}
                className="inline-flex items-center rounded-md bg-background px-3 py-2 shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky"
              >
                <Image
                  src={COMPANY_INFO.logoPath}
                  alt={COMPANY_INFO.name}
                  width={185}
                  height={48}
                  className="h-9 w-auto object-contain"
                />
              </Link>
              <p className="font-display text-sm font-semibold text-accent">
                {COMPANY_INFO.tagline}
              </p>
              <p className="max-w-sm text-sm leading-relaxed text-surface-navy-foreground/75">
                {COMPANY_INFO.headline} {COMPANY_INFO.subheadline}
              </p>
            </div>

            {/* Quick Navigation Column (3 cols) */}
            <div className="lg:col-span-3">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                NAVIGATION
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_NAV_LINKS.map((item) => (
                  <li key={item.label}>
                    {item.isRoute ? (
                      <Link
                        href={item.href}
                        className="text-surface-navy-foreground/80 transition-colors hover:text-accent focus-visible:rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        className="text-surface-navy-foreground/80 transition-colors hover:text-accent focus-visible:rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky"
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Certifications Summary Column (2 cols) */}
            <div className="lg:col-span-2">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                CERTIFICATIONS
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-surface-navy-foreground/80">
                <li className="flex items-center gap-2">
                  <ShieldCheck
                    className="size-3.5 shrink-0 text-accent-sky"
                    aria-hidden="true"
                  />
                  <span>AS9120B</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck
                    className="size-3.5 shrink-0 text-accent-sky"
                    aria-hidden="true"
                  />
                  <span>ISO 9001:2015</span>
                </li>
                <li>GIDEP Member</li>
                <li>RoHS Compliant</li>
                <li>WOSB Since {COMPANY_INFO.foundedYear}</li>
                <li className="pt-1">
                  <a
                    href="/AS-Certificate-2023.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent underline-offset-4 hover:underline focus-visible:rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky"
                  >
                    <span>AS9120B PDF</span>
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Brodheadsville PA HQ Address Column (3 cols) */}
            <div className="lg:col-span-3">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                MAIN OFFICE
              </h2>
              <div className="mt-4 space-y-3 text-sm text-surface-navy-foreground/80">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-accent-sky"
                    aria-hidden="true"
                  />
                  <address className="not-italic leading-relaxed">
                    <span className="block">{COMPANY_INFO.address.street}</span>
                    <span className="block">
                      {COMPANY_INFO.address.city}, {COMPANY_INFO.address.state}{" "}
                      {COMPANY_INFO.address.zip}
                    </span>
                    <span className="block">
                      {COMPANY_INFO.address.country}
                    </span>
                  </address>
                </div>

                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-center gap-2.5 font-mono transition-colors hover:text-accent focus-visible:rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky"
                >
                  <Phone
                    className="size-4 shrink-0 text-accent-sky"
                    aria-hidden="true"
                  />
                  <span>{COMPANY_INFO.phone}</span>
                </a>

                <a
                  href={COMPANY_INFO.emailHref}
                  className="flex items-center gap-2.5 transition-colors hover:text-accent focus-visible:rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky"
                >
                  <Mail
                    className="size-4 shrink-0 text-accent-sky"
                    aria-hidden="true"
                  />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>

          <Separator className="my-8 bg-surface-navy-foreground/15" />

          <div className="flex flex-col items-start justify-between gap-4 text-xs text-surface-navy-foreground/70 sm:flex-row sm:items-center">
            <p>
              &copy; {currentYear} ECED, Inc. All Rights Reserved. Woman-Owned
              Small Business.
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex cursor-pointer items-center gap-1.5 font-mono uppercase tracking-wider text-surface-navy-foreground/80 transition-colors hover:text-accent focus-visible:rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky"
            >
              <span>Back to top</span>
              <ArrowUp className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>

      {/* Accessible Floating Back-to-Top Button */}
      {showBackToTop && (
        <Button
          type="button"
          size="icon"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-30 rounded-full shadow-lg print:hidden"
        >
          <ArrowUp className="size-4" aria-hidden="true" />
        </Button>
      )}
    </>
  );
}
