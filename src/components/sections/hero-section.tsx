"use client";

import {
  ArrowRight,
  ArrowUpRight,
  FileSpreadsheet,
  FileText,
  Layers,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRfq } from "@/components/rfq/rfq-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { COMPANY_INFO, MANUFACTURERS, MILITARY_SPEC_GROUPS } from "@/data/eced";

const TOTAL_MIL_SPECS = MILITARY_SPEC_GROUPS.reduce(
  (sum, group) => sum + group.specs.length,
  0
);

const TELEMETRY_METRICS = [
  {
    code: `EST. ${COMPANY_INFO.foundedYear}`,
    label: "Aerospace & Defense Heritage",
  },
  {
    code: `${COMPANY_INFO.combinedExperienceYears} YRS EXPERIENCE`,
    label: "Combined Technical Leadership",
  },
  {
    code: "AS9120B / ISO 9001:2015",
    label: "SGS Certified Quality System",
  },
  {
    code: `${MANUFACTURERS.length}+ MANUFACTURERS`,
    label: "Authorized & Key Supply Lines",
  },
  {
    code: `${TOTAL_MIL_SPECS}+ MIL-SPECS`,
    label: "Wire, Connectors & Passives",
  },
] as const;

export function HeroSection() {
  const { openRfq } = useRfq();

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-surface-navy text-surface-navy-foreground"
    >
      {/* Full-bleed Bespoke Aerospace Backdrop on Desktop */}
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block"
        aria-hidden="true"
      >
        <Image
          src="/images/hero-aerospace.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
        />
        {/* High-contrast Editorial Scrim preserving MIL-SPEC hardware clarity on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-surface-navy via-surface-navy/85 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-navy via-transparent to-surface-navy/35" />
      </div>

      {/* Main Asymmetric 12-Column Editorial Hero Grid */}
      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 sm:pb-16 sm:pt-20 lg:px-8 lg:pb-20 lg:pt-24">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Editorial Column (8 cols) — generous width keeps H1 on one clean line */}
          <div className="flex flex-col items-start gap-6 lg:col-span-8">
            {/* WOSB & AS9120B Monospace Eyebrow */}
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge
                variant="navy"
                className="border-accent-sky/40 bg-primary/30 px-3 py-1 font-mono text-xs uppercase tracking-wider text-accent"
              >
                <ShieldCheck
                  className="size-3.5 text-accent-sky"
                  aria-hidden="true"
                />
                <span>AS9120B / ISO 9001:2015</span>
              </Badge>
              <Badge
                variant="navy"
                className="border-surface-navy-foreground/20 bg-surface-navy/70 px-3 py-1 font-mono text-xs uppercase tracking-wider text-surface-navy-foreground/90"
              >
                <span>WOSB &middot; EST. {COMPANY_INFO.foundedYear}</span>
              </Badge>
            </div>

            {/* Primary Display Heading & Signature Tagline */}
            <div className="space-y-4">
              <h1
                id="hero-heading"
                className="font-display text-3xl font-extrabold leading-tight tracking-tight text-balance text-surface-navy-foreground sm:text-4xl lg:text-5xl xl:whitespace-nowrap"
              >
                {COMPANY_INFO.name}
              </h1>
              <p className="border-l-2 border-accent-sky pl-4 font-display text-lg font-semibold tracking-tight text-accent sm:text-xl">
                {COMPANY_INFO.tagline}
              </p>
            </div>

            {/* Subheadline */}
            <p className="max-w-xl text-base leading-relaxed text-balance text-surface-navy-foreground/85 sm:text-lg">
              Distributor of Military and Commercial Electronics, Connectors,
              IC&apos;s, Wire and Cable. Serving the Aerospace and Commercial
              Business Since {COMPANY_INFO.foundedYear}.
            </p>

            {/* Primary, Secondary & Line Card CTAs */}
            <div className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                type="button"
                size="lg"
                onClick={() => openRfq()}
                className="w-full sm:w-auto"
              >
                <FileText className="size-4" aria-hidden="true" />
                <span>Request a Quote</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full border-surface-navy-foreground/30 bg-surface-navy/70 text-surface-navy-foreground hover:border-accent-sky hover:bg-surface-navy-foreground/10 hover:text-surface-navy-foreground sm:w-auto"
              >
                <a href="#products">
                  <Layers className="size-4" aria-hidden="true" />
                  <span>Explore Capabilities</span>
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                variant="ghost"
                className="w-full border border-surface-navy-foreground/20 bg-surface-navy-foreground/5 text-accent hover:border-accent-sky/60 hover:bg-surface-navy-foreground/10 hover:text-surface-navy-foreground sm:w-auto"
              >
                <Link href="/line-card">
                  <FileSpreadsheet className="size-4" aria-hidden="true" />
                  <span>1-Page Line Card</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Visual Focal Column (4 cols) */}
          <div className="flex flex-col gap-4 lg:col-span-4 lg:items-end">
            {/* Mobile & Tablet Framed Focal Panel for MIL-SPEC Photography */}
            <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-surface-navy-foreground/20 bg-surface-navy shadow-xl lg:hidden">
              <Image
                src="/images/hero-aerospace.jpg"
                alt="MIL-SPEC D38999 circular aerospace connectors and shielded braided wire harness assemblies"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-right"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-surface-navy/95 via-surface-navy/40 to-transparent p-3">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  MIL-DTL-38999 &middot; HARNESS &amp; INTERCONNECT
                </p>
              </div>
            </div>

            {/* Desktop Precision Telemetry Callout anchored cleanly in bottom-right */}
            <div className="hidden w-full max-w-xs rounded-lg border border-surface-navy-foreground/20 bg-surface-navy/90 p-4 shadow-lg lg:block">
              <div className="flex items-center justify-between gap-2 border-b border-surface-navy-foreground/15 pb-2.5">
                <span className="font-mono text-xs uppercase tracking-widest text-accent">
                  SPECIFICATION FOCUS
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-surface-navy-foreground/80">
                  <span
                    className="size-2 rounded-full bg-accent-sky"
                    aria-hidden="true"
                  />
                  <span>QMS ACTIVE</span>
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 font-mono text-xs">
                <div>
                  <p className="text-surface-navy-foreground/60">INTERCONNECT</p>
                  <p className="mt-0.5 font-semibold text-surface-navy-foreground">
                    D38999 / M39029
                  </p>
                </div>
                <div>
                  <p className="text-surface-navy-foreground/60">AIRFRAME WIRE</p>
                  <p className="mt-0.5 font-semibold text-surface-navy-foreground">
                    M22759 / M27500
                  </p>
                </div>
                <div>
                  <p className="text-surface-navy-foreground/60">COUNTERFEIT</p>
                  <p className="mt-0.5 font-semibold text-surface-navy-foreground">
                    SAE AS5553 / GIDEP
                  </p>
                </div>
                <div>
                  <p className="text-surface-navy-foreground/60">HEADQUARTERS</p>
                  <p className="mt-0.5 font-semibold text-surface-navy-foreground">
                    {COMPANY_INFO.location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Telemetry Strip */}
      <div className="relative border-t border-surface-navy-foreground/15 bg-surface-navy/95">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-2 divide-y divide-surface-navy-foreground/10 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
            {TELEMETRY_METRICS.map((metric, index) => (
              <div
                key={metric.code}
                className={
                  index === TELEMETRY_METRICS.length - 1
                    ? "col-span-2 px-3 py-4 sm:col-span-1 lg:px-5 lg:py-5"
                    : "px-3 py-4 lg:px-5 lg:py-5"
                }
              >
                <dt className="font-mono text-xs font-bold tracking-wider text-accent lg:whitespace-nowrap">
                  {metric.code}
                </dt>
                <dd className="mt-1 text-xs text-surface-navy-foreground/75">
                  {metric.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
