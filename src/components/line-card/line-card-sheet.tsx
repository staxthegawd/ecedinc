"use client";

import Image from "next/image";
import {
  CheckCircle2,
  Globe,
  Info,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import { useRfq } from "@/components/rfq/rfq-provider";
import { Badge } from "@/components/ui/badge";
import {
  COMPANY_INFO,
  KEY_CONTACTS,
  MANUFACTURERS,
  MILITARY_SPEC_GROUPS,
  PRODUCT_CATEGORIES,
  TRUSTED_CLIENTS,
  VALUE_ADDED_SERVICES,
} from "@/data/eced";
import { cn } from "@/lib/utils";

const TOTAL_MIL_SPECS = MILITARY_SPEC_GROUPS.reduce(
  (sum, group) => sum + group.specs.length,
  0
);

const ACCREDITATION_BADGES = [
  { src: "/images/as9120.png", alt: "AS9120B Certified" },
  { src: "/images/9001.png", alt: "ISO 9001:2015 Certified" },
  { src: "/images/GIDEP2.png", alt: "GIDEP Member" },
  { src: "/images/ROHS.png", alt: "RoHS Compliant" },
] as const;

const ACCREDITATION_CREDENTIALS = [
  "AS9120B / ISO 9001:2015",
  "GIDEP Member",
  "RoHS Compliant",
  "SAE AS5553 Counterfeit Prevention",
  "DFAR Compliant",
  `WOSB · ${COMPANY_INFO.combinedExperienceYears} Yrs Experience`,
] as const;

const DIRECT_CONTACT_IDS = [
  "joann-cunningham",
  "helene-garneau",
  "dolores-depalma",
  "matt-cunningham",
] as const;

const DIRECT_SALES_CONTACTS = DIRECT_CONTACT_IDS.map((id) =>
  KEY_CONTACTS.find((c) => c.id === id)
).filter((c): c is NonNullable<typeof c> => Boolean(c));

export function LineCardSheet() {
  const { openRfq } = useRfq();

  return (
    <>
      <article
        aria-label="East Coast Electronics and Data Official 1-Page Line Card"
        className="line-card-sheet flex flex-col overflow-hidden rounded-xl border border-border bg-background shadow-md"
      >
        {/* CORPORATE MASTHEAD WITH D38999 & AEROSPACE WIRE BACKDROP */}
        <header className="relative overflow-hidden border-b-4 border-primary bg-surface-navy px-5 py-5 text-surface-navy-foreground sm:px-8 sm:py-6 print:px-7 print:py-3">
          {/* Photorealistic MIL-DTL-38999 & Braided Harness Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 select-none"
          >
            <Image
              src="/images/hero-aerospace.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-right opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-surface-navy/95 via-surface-navy/75 to-surface-navy/85" />
          </div>

          <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between print:flex-row print:items-center print:justify-between print:gap-4">
            {/* Official Logo + Document Title (No Repeated Company Name) */}
            <div className="flex flex-wrap items-center gap-4 sm:flex-nowrap print:flex-nowrap print:gap-3.5">
              <div className="shrink-0 rounded-lg border border-border bg-background px-3.5 py-2 shadow-sm print:rounded-md print:px-2.5 print:py-1.5 print:shadow-none">
                <Image
                  src={COMPANY_INFO.logoPath}
                  alt={COMPANY_INFO.name}
                  width={210}
                  height={66}
                  priority
                  className="h-12 w-auto object-contain sm:h-14 print:h-11"
                />
              </div>

              <div className="min-w-0 border-l-2 border-accent-sky pl-3.5 print:pl-3">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent print:tracking-wider line-card-print-2xs">
                  Aerospace &middot; Defense &middot; Commercial
                </p>
                <h1 className="font-display text-xl font-extrabold leading-tight tracking-tight text-surface-navy-foreground sm:text-2xl print:text-lg">
                  Official Line Card
                </h1>
                <p className="mt-0.5 text-xs font-medium text-surface-navy-foreground/85 line-card-print-2xs">
                  {COMPANY_INFO.tagline} &middot; Est. {COMPANY_INFO.foundedYear}
                </p>
              </div>
            </div>

            {/* Headquarters Contact Block */}
            <address className="shrink-0 not-italic text-left text-xs leading-snug text-surface-navy-foreground/85 md:text-right print:text-right line-card-print-2xs">
              <p className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-surface-navy-foreground md:justify-end print:justify-end print:text-xs">
                <MapPin
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-accent-sky"
                />
                Main Office
              </p>
              <p className="mt-0.5">
                {COMPANY_INFO.address.street}, {COMPANY_INFO.address.city},{" "}
                {COMPANY_INFO.address.state} {COMPANY_INFO.address.zip}
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 md:justify-end print:justify-end">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-1 font-semibold text-surface-navy-foreground hover:text-accent"
                >
                  <Phone
                    aria-hidden="true"
                    className="size-3 shrink-0 text-accent-sky"
                  />
                  {COMPANY_INFO.phone}
                </a>
                <span aria-hidden="true" className="text-surface-navy-foreground/40">
                  |
                </span>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="inline-flex items-center gap-1 font-semibold text-surface-navy-foreground hover:text-accent"
                >
                  <Mail
                    aria-hidden="true"
                    className="size-3 shrink-0 text-accent-sky"
                  />
                  {COMPANY_INFO.email}
                </a>
              </div>
              <p className="mt-0.5 inline-flex items-center gap-1 font-medium text-accent md:justify-end print:justify-end">
                <Globe aria-hidden="true" className="size-3 shrink-0" />
                {COMPANY_INFO.website}
              </p>
            </address>
          </div>
        </header>

        {/* ACCREDITATION & TRUST STRIP — 2X LARGER CRYSTAL-CLEAR SEALS */}
        <div className="border-b border-border bg-surface-subtle px-5 py-3.5 sm:px-8 print:px-7 print:py-2">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between print:flex-row print:items-center print:justify-between print:gap-3">
            <div className="flex shrink-0 flex-wrap items-center gap-2.5 md:flex-nowrap print:flex-nowrap print:gap-2">
              {ACCREDITATION_BADGES.map((badge) => (
                <div
                  key={badge.src}
                  className="flex items-center justify-center rounded-md border border-border bg-background px-2.5 py-1.5 shadow-2xs print:rounded print:px-2 print:py-1 print:shadow-none"
                >
                  <Image
                    src={badge.src}
                    alt={badge.alt}
                    width={120}
                    height={56}
                    priority
                    className="h-12 w-auto object-contain sm:h-14 print:h-11"
                  />
                </div>
              ))}
            </div>

            <ul className="grid grid-cols-1 gap-x-3 gap-y-1 text-xs font-semibold text-foreground sm:grid-cols-2 md:text-right print:grid-cols-2 print:gap-x-3 print:gap-y-0.5 line-card-print-2xs">
              {ACCREDITATION_CREDENTIALS.map((cred) => (
                <li
                  key={cred}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <ShieldCheck
                    aria-hidden="true"
                    className="size-3.5 shrink-0 text-primary print:size-3"
                  />
                  <span>{cred}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* MAIN TECHNICAL CONTENT WITH AEROSPACE CAD BLUEPRINT WATERMARK */}
        <div className="relative flex flex-1 flex-col overflow-hidden bg-background">
          {/* Exploded MIL-DTL-38999 & Shielded Braided Cable CAD Blueprint Watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 select-none"
          >
            <Image
              src="/images/line-card-blueprint.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-25 print:opacity-20"
            />
          </div>

          <div className="relative z-10 flex flex-1 flex-col gap-6 px-5 py-6 sm:px-8 sm:py-7 print:gap-2.5 print:px-7 print:py-2.5">
          {/* BAND 1: PRODUCT CATEGORIES (21) + VALUE ADDED SERVICES (6) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 print:grid-cols-12 print:gap-4">
            {/* Product Categories — 8 Columns */}
            <section
              aria-labelledby="lc-products-heading"
              className="lg:col-span-8 print:col-span-8"
            >
              <div className="mb-3 flex items-center gap-2.5 print:mb-2">
                <h2
                  id="lc-products-heading"
                  className="inline-flex shrink-0 items-center rounded-sm border-l-4 border-accent-sky bg-primary px-3 py-1 font-display text-xs font-bold uppercase tracking-wider text-primary-foreground print:px-2.5 print:py-0.5 line-card-print-xs"
                >
                  Product Categories
                </h2>
                <div aria-hidden="true" className="h-px flex-1 bg-border" />
                <span className="shrink-0 font-mono text-xs font-semibold text-muted-foreground line-card-print-2xs">
                  {PRODUCT_CATEGORIES.length} Core Lines
                </span>
              </div>

              <ul className="grid grid-cols-2 gap-x-3 gap-y-1 sm:grid-cols-3 print:grid-cols-3 print:gap-x-2.5 print:gap-y-0.5">
                {PRODUCT_CATEGORIES.map((category) => (
                  <li key={category.id} className="min-w-0">
                    <button
                      type="button"
                      onClick={() =>
                        openRfq({
                          description: category.name,
                          notes: `Line Card inquiry — Product Category (${category.group}): ${category.name}`,
                        })
                      }
                      aria-label={`Request quote for ${category.name}`}
                      className="group flex w-full cursor-pointer items-center gap-1.5 rounded px-1.5 py-1 text-left text-xs font-semibold text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring print:px-0 print:py-0.5 line-card-print-xs"
                    >
                      <span
                        aria-hidden="true"
                        className="size-1.5 shrink-0 rounded-full bg-primary transition-colors group-hover:bg-accent-sky"
                      />
                      <span className="truncate print:overflow-visible print:whitespace-nowrap">
                        {category.name}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>

            {/* Value Added Services — 4 Columns, CLEAN SINGLE-COLUMN LIST */}
            <aside
              aria-labelledby="lc-services-heading"
              className="flex flex-col justify-between rounded-lg border border-border border-t-2 border-t-primary bg-surface-subtle/85 p-4 lg:col-span-4 print:col-span-4 print:rounded-md print:p-2.5"
            >
              <div>
                <h2
                  id="lc-services-heading"
                  className="mb-2.5 flex items-center justify-between gap-2 border-b border-border pb-1.5 font-display text-xs font-extrabold uppercase tracking-wider text-primary print:mb-1.5 print:pb-1 line-card-print-xs"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Star
                      aria-hidden="true"
                      className="size-3.5 shrink-0 text-accent-sky"
                    />
                    Value Added Services
                  </span>
                  <span className="font-mono font-semibold text-muted-foreground line-card-print-2xs">
                    {VALUE_ADDED_SERVICES.length}
                  </span>
                </h2>

                <ul className="grid grid-cols-1 gap-1.5 print:grid-cols-1 print:gap-1">
                  {VALUE_ADDED_SERVICES.map((service) => (
                    <li key={service.id}>
                      <button
                        type="button"
                        onClick={() =>
                          openRfq({
                            description: `Value-Added Service: ${service.name}`,
                            notes: `Line Card inquiry — ${service.name} (${service.shortLabel}): ${service.description}`,
                          })
                        }
                        aria-label={`Request quote for ${service.name}`}
                        className="group flex w-full cursor-pointer items-start gap-2 rounded px-1.5 py-0.5 text-left transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring print:px-0 print:py-0"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="mt-0.5 size-3.5 shrink-0 text-accent-sky print:size-3"
                        />
                        <span className="min-w-0 leading-tight">
                          <span className="block font-display text-xs font-bold text-primary group-hover:text-accent-foreground line-card-print-xs">
                            {service.name}
                          </span>
                          <span className="block text-xs text-muted-foreground line-card-print-2xs">
                            {service.shortLabel}
                          </span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          {/* BAND 2: AUTHORIZED & KEY MANUFACTURERS (ALL 37 — RAZOR-SHARP 5-COL MATRIX) */}
          <section aria-labelledby="lc-manufacturers-heading">
            <div className="mb-3 flex items-center gap-2.5 print:mb-2">
              <h2
                id="lc-manufacturers-heading"
                className="inline-flex shrink-0 items-center rounded-sm border-l-4 border-accent-sky bg-primary px-3 py-1 font-display text-xs font-bold uppercase tracking-wider text-primary-foreground print:px-2.5 print:py-0.5 line-card-print-xs"
              >
                Authorized &amp; Key Manufacturers
              </h2>
              <div aria-hidden="true" className="h-px flex-1 bg-border" />
              <Badge
                variant="secondary"
                className="shrink-0 font-mono print:px-2 print:py-0 line-card-print-2xs"
              >
                {MANUFACTURERS.length} Leading Lines
              </Badge>
            </div>

            <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 print:grid-cols-5 print:gap-1">
              {MANUFACTURERS.map((mfg) => (
                <li key={mfg.id} className="min-w-0">
                  <button
                    type="button"
                    onClick={() =>
                      openRfq({
                        description: `${mfg.name} (${mfg.specialty})`,
                        notes: `Line Card manufacturer inquiry: ${mfg.name} — ${mfg.specialty}`,
                      })
                    }
                    aria-label={`Request quote for ${mfg.name}`}
                    className="group flex w-full cursor-pointer items-center gap-1.5 rounded border border-border bg-card/85 px-2 py-1.5 text-left transition-colors hover:border-primary hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring print:rounded-sm print:px-1.5 print:py-0.5"
                  >
                    <span
                      aria-hidden="true"
                      className="h-3 w-0.5 shrink-0 rounded-full bg-accent-sky transition-colors group-hover:bg-primary print:h-2.5"
                    />
                    <span className="truncate font-display text-xs font-bold text-foreground group-hover:text-accent-foreground print:whitespace-nowrap line-card-print-xs">
                      {mfg.name}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* BAND 3: MILITARY SPECIFICATIONS (ALL 5 GROUPS / 33 QUALIFIED SPECS — BALANCED 12-COL MATRIX) */}
          <section aria-labelledby="lc-milspecs-heading">
            <div className="mb-3 flex items-center gap-2.5 print:mb-2">
              <h2
                id="lc-milspecs-heading"
                className="inline-flex shrink-0 items-center rounded-sm border-l-4 border-accent-sky bg-primary px-3 py-1 font-display text-xs font-bold uppercase tracking-wider text-primary-foreground print:px-2.5 print:py-0.5 line-card-print-xs"
              >
                Military Specifications
              </h2>
              <div aria-hidden="true" className="h-px flex-1 bg-border" />
              <span className="shrink-0 font-mono text-xs font-semibold text-muted-foreground line-card-print-2xs">
                {MILITARY_SPEC_GROUPS.length} Groups · {TOTAL_MIL_SPECS}{" "}
                Qualified Specs
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 rounded-lg border border-border bg-surface-subtle/80 p-4 sm:grid-cols-2 lg:grid-cols-12 print:grid-cols-12 print:gap-2.5 print:rounded-md print:p-2.5">
              {MILITARY_SPEC_GROUPS.map((group) => {
                const isWireGroup = group.id === "wire-cable";
                return (
                  <div
                    key={group.id}
                    className={cn(
                      "min-w-0 space-y-1.5 border-border print:space-y-1",
                      isWireGroup
                        ? "sm:col-span-2 lg:col-span-4 lg:border-r lg:pr-3 print:col-span-4 print:border-r print:pr-2.5"
                        : "lg:col-span-2 print:col-span-2"
                    )}
                  >
                    <h3 className="inline-block border-b-2 border-accent-sky pb-0.5 font-display text-xs font-extrabold uppercase tracking-wide text-primary line-card-print-2xs">
                      {group.category}
                    </h3>

                    <ul
                      className={cn(
                        "grid gap-x-2 gap-y-0.5 print:gap-x-1.5 print:gap-y-0.5",
                        isWireGroup ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-1 print:grid-cols-1"
                      )}
                    >
                      {group.specs.map((spec) => (
                        <li key={spec.code} className="min-w-0">
                          <button
                            type="button"
                            onClick={() =>
                              openRfq({
                                partNumber: spec.code,
                                description: `${group.category} — ${spec.summary}`,
                                notes: `Line Card MIL-SPEC quote request (${group.category}): ${spec.code}`,
                              })
                            }
                            aria-label={`Add MIL-SPEC ${spec.code} to quote`}
                            className="inline-flex cursor-pointer items-center whitespace-nowrap rounded px-1 py-0.5 font-mono text-xs font-bold text-foreground transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring print:px-0 print:py-0 line-card-print-xs"
                          >
                            {spec.code}
                          </button>
                        </li>
                      ))}
                    </ul>

                    {group.id === "capacitors" && (
                      <p className="pt-1 text-xs leading-snug text-muted-foreground line-card-print-2xs">
                        Established-reliability tantalum &amp; ceramic
                        dielectric series.
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
          </div>
        </div>

        {/* EXECUTIVE FOOTER BAND — ANCHORED TO BOTTOM EDGE OF 11IN PAGE */}
        <footer className="mt-auto border-t-4 border-primary bg-surface-navy px-5 py-4 text-surface-navy-foreground sm:px-8 print:px-7 print:py-2.5">
          {/* Top Row: Trusted By Primes + Corporate Credentials */}
          <div className="flex flex-col gap-2 border-b border-surface-navy-foreground/15 pb-3 md:flex-row md:items-center md:justify-between print:flex-row print:items-center print:justify-between print:pb-2">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs line-card-print-2xs">
              <span className="font-mono font-bold uppercase tracking-wider text-accent">
                Trusted By:
              </span>
              <span className="font-semibold text-surface-navy-foreground">
                {TRUSTED_CLIENTS.map((client) => client.name).join(" · ")}
              </span>
            </div>

            <div className="shrink-0 font-display text-xs font-bold text-accent md:text-right print:text-right line-card-print-2xs">
              {COMPANY_INFO.classification} · Est. {COMPANY_INFO.foundedYear} ·{" "}
              {COMPANY_INFO.location}
            </div>
          </div>

          {/* Bottom Row: Direct Sales Contacts */}
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4 print:mt-2 print:grid-cols-4 print:gap-2">
            {DIRECT_SALES_CONTACTS.map((contact) => (
              <div
                key={contact.id}
                className="min-w-0 text-xs leading-snug line-card-print-2xs"
              >
                <p className="font-display font-bold text-surface-navy-foreground">
                  {contact.name}
                </p>
                <p className="text-surface-navy-foreground/80">
                  {contact.phone}
                </p>
                {contact.email && (
                  <p className="truncate font-mono text-accent">
                    {contact.email}
                  </p>
                )}
              </div>
            ))}
          </div>
        </footer>
      </article>

      {/* Screen-Only Interactive Hint Strip */}
      <div className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-center text-xs text-muted-foreground shadow-2xs print:hidden">
        <Info aria-hidden="true" className="size-4 shrink-0 text-primary" />
        <p>
          <strong className="font-semibold text-foreground">Tip:</strong> Click
          any category, manufacturer, or MIL-SPEC above to request a quote, or
          click{" "}
          <strong className="font-semibold text-foreground">
            Print / Save 1-Page PDF
          </strong>{" "}
          to download a clean 1-page copy.
        </p>
      </div>
    </>
  );
}
