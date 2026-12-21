import { Award, Building2, CheckCircle2, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { COMPANY_BACKGROUND, COMPANY_INFO, TRUSTED_CLIENTS } from "@/data/eced";

const HERITAGE_STATS = [
  {
    value: String(COMPANY_INFO.foundedYear),
    label: "Founded",
    detail: "Brodheadsville, Pennsylvania",
  },
  {
    value: `${COMPANY_INFO.combinedExperienceYears} Yrs`,
    label: "Experience",
    detail: "Military, Aerospace & Commercial",
  },
  {
    value: "WOSB",
    label: "Certification",
    detail: "Woman-Owned Small Business",
  },
  {
    value: "Single Source",
    label: "Supply Model",
    detail: "Stocking & Global Distribution",
  },
] as const;

export function AboutSection() {
  const [firstParagraph, secondParagraph] = COMPANY_BACKGROUND.paragraphs;

  return (
    <section
      id="company-background"
      aria-labelledby="about-heading"
      className="bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-16">
          {/* Left Heritage & Credentials Column (5 cols) */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                COMPANY BACKGROUND
              </p>
              <h2
                id="about-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl"
              >
                Single-Source Supplier of Choice
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Three decades of aerospace, defense, and commercial electronic
                component distribution built on technical accuracy and
                responsive service.
              </p>
            </div>

            {/* Architectural Hairline 2x2 Heritage Stat Matrix */}
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border shadow-xs">
              {HERITAGE_STATS.map((stat) => (
                <div key={stat.label} className="bg-surface-subtle p-5">
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    {stat.label}
                  </dt>
                  <dd className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-primary">
                    {stat.value}
                  </dd>
                  <dd className="mt-1 text-xs text-muted-foreground">
                    {stat.detail}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Core Positioning Credentials */}
            <div className="flex flex-1 flex-col rounded-lg border border-border bg-background p-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                OPERATIONAL CREDENTIALS
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>
                    Stocking and distribution of military, commercial, and
                    aerospace parts, wire, and cable
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Building2
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>
                    Direct, enduring manufacturer relationships for timely,
                    cost-effective delivery
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>
                    Headquartered in {COMPANY_INFO.location} serving global
                    programs since {COMPANY_INFO.foundedYear}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Editorial Narrative & Executive Signature Column (7 cols) */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <blockquote className="border-l-4 border-primary bg-surface-subtle/70 py-4 pl-6 pr-5">
              <p className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                &ldquo;{COMPANY_INFO.tagline}&rdquo;
              </p>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-primary">
                {COMPANY_INFO.classification} &middot; {COMPANY_INFO.location}
              </p>
            </blockquote>

            <div className="space-y-6 text-base leading-8 text-foreground/90 sm:text-lg">
              <p>{firstParagraph}</p>

              {/* Inline Prime Customer Reference Strip completing paragraph 1 */}
              <div
                aria-label="Featured aerospace and defense customers"
                className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-surface-subtle p-4"
              >
                {TRUSTED_CLIENTS.map((client) => (
                  <Badge
                    key={client.id}
                    variant="secondary"
                    className="bg-background px-3 py-1 font-mono text-xs font-semibold text-foreground"
                  >
                    {client.name}
                  </Badge>
                ))}
              </div>

              <p>{secondParagraph}</p>
            </div>

            <Separator />

            {/* Executive Signature Block */}
            <div className="flex flex-col justify-between gap-4 rounded-lg border border-border bg-surface-subtle p-6 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  EXECUTIVE LEADERSHIP
                </p>
                <p className="font-display text-2xl font-bold tracking-tight text-foreground">
                  {COMPANY_BACKGROUND.signature.name}
                </p>
                <p className="text-sm font-semibold text-primary">
                  {COMPANY_BACKGROUND.signature.title},{" "}
                  {COMPANY_INFO.legalName}
                </p>
              </div>
              <Badge
                variant="accent"
                className="self-start px-3 py-1.5 font-mono text-xs sm:self-center"
              >
                <Award className="size-3.5" aria-hidden="true" />
                <span>EST. {COMPANY_INFO.foundedYear}</span>
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
