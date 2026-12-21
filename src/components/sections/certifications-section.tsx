import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  ExternalLink,
  FileCheck2,
  FileSpreadsheet,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CERTIFICATIONS } from "@/data/eced";

const AS9120B_SCOPE_HIGHLIGHTS = [
  {
    title: "SAE AS5553 Counterfeit Prevention",
    detail:
      "Stringent supplier vetting, authenticity screening, and zero-tolerance mitigation protocols across every procurement channel.",
  },
  {
    title: "Certified Test-House Re-Certification",
    detail:
      "Accredited third-party electrical testing, inspection, and component verification supporting mission-critical assemblies.",
  },
  {
    title: "DFAR Compliance & Full Traceability",
    detail:
      "Complete manufacturer lot documentation, specialty metals compliance, and ten-year auditable quality record retention.",
  },
] as const;

export function CertificationsSection() {
  const flagshipCert = CERTIFICATIONS[0];
  const gidepCert = CERTIFICATIONS[1];
  const rohsCert = CERTIFICATIONS[2];

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-y border-border bg-surface-subtle py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            CERTIFICATIONS &amp; COMPLIANCE
          </p>
          <h2
            id="certifications-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Aerospace Quality &amp; Regulatory Assurance
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Independently audited quality management systems, active government
            data-exchange participation, and environmental material compliance
            built for defense and commercial prime contractors.
          </p>
        </div>

        {/* Asymmetric 12-Column Bento Showcase */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Flagship Wide Panel: AS9120B / ISO 9001:2015 (7 cols) */}
          <Card className="flex flex-col justify-between border-t-4 border-t-primary bg-background shadow-sm lg:col-span-7">
            <div>
              <CardHeader className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="default" className="font-mono text-xs">
                    <ShieldCheck className="size-3.5" aria-hidden="true" />
                    <span>PRIMARY QMS CERTIFICATION</span>
                  </Badge>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    SGS ACCREDITED SYSTEM
                  </span>
                </div>

                <div>
                  <CardTitle className="text-2xl font-bold sm:text-3xl">
                    {flagshipCert.title}
                  </CardTitle>
                  <CardDescription className="mt-1 text-sm font-medium text-primary">
                    {flagshipCert.subtitle}
                  </CardDescription>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Dual-Logo Architectural Display Plate */}
                <div className="grid grid-cols-2 gap-4 rounded-lg border border-border bg-surface-subtle p-4 sm:p-5">
                  {flagshipCert.logos.map((logo) => (
                    <div
                      key={logo.src}
                      className="flex h-32 items-center justify-center rounded-md border border-border bg-background p-4 shadow-xs sm:h-36"
                    >
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        width={140}
                        height={140}
                        className="max-h-24 w-auto max-w-full object-contain sm:max-h-28"
                      />
                    </div>
                  ))}
                </div>

                <p className="text-sm leading-relaxed text-foreground/90 sm:text-base">
                  {flagshipCert.description}
                </p>

                <Separator />

                {/* Scope Highlights */}
                <div className="space-y-3">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                    CERTIFIED SCOPE &amp; GOVERNANCE CONTROLS
                  </p>
                  <ul className="space-y-3">
                    {AS9120B_SCOPE_HIGHLIGHTS.map((item) => (
                      <li
                        key={item.title}
                        className="flex items-start gap-3 text-sm"
                      >
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="font-semibold text-foreground">
                            {item.title}:
                          </span>{" "}
                          <span className="text-muted-foreground">
                            {item.detail}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </div>

            {flagshipCert.certificatePdfUrl && (
              <CardFooter className="flex flex-col gap-2.5 border-t border-border bg-surface-subtle/60 pt-5 sm:flex-row sm:flex-wrap sm:items-center">
                <Button asChild className="w-full sm:w-auto">
                  <a
                    href={flagshipCert.certificatePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FileCheck2 className="size-4" aria-hidden="true" />
                    <span>
                      {flagshipCert.certificateLabel ?? "View Certificate (PDF)"}
                    </span>
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="w-full sm:w-auto"
                >
                  <a
                    href={flagshipCert.certificatePdfUrl}
                    download="ECED-AS9120B-ISO9001-Certificate.pdf"
                  >
                    <Download className="size-4" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </Button>

                <Button
                  asChild
                  variant="secondary"
                  className="w-full sm:ml-auto sm:w-auto"
                >
                  <Link href="/line-card">
                    <FileSpreadsheet className="size-4" aria-hidden="true" />
                    <span>View 1-Page Line Card</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </Button>
              </CardFooter>
            )}
          </Card>

          {/* Right Vertical Stack: GIDEP Member & RoHS Compliant (5 cols) */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {/* GIDEP Member Card */}
            <Card className="flex flex-col justify-between bg-background shadow-xs transition-colors hover:border-primary/40">
              <CardHeader className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <Badge variant="accent" className="font-mono text-xs">
                      <ShieldAlert className="size-3.5" aria-hidden="true" />
                      <span>ALERT NETWORK</span>
                    </Badge>
                    <CardTitle className="text-xl font-bold">
                      {gidepCert.title}
                    </CardTitle>
                    <CardDescription className="font-medium text-primary">
                      {gidepCert.subtitle}
                    </CardDescription>
                  </div>
                  <div className="flex size-20 shrink-0 items-center justify-center rounded-md border border-border bg-background p-2 shadow-xs sm:size-24">
                    <Image
                      src={gidepCert.logos[0].src}
                      alt={gidepCert.logos[0].alt}
                      width={96}
                      height={96}
                      className="max-h-full w-auto max-w-full object-contain"
                    />
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {gidepCert.description}
                </p>
              </CardContent>

              <CardFooter className="border-t border-border bg-surface-subtle/50 py-3">
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  SAE AS5553 COUNTERFEIT AVOIDANCE ALIGNED
                </span>
              </CardFooter>
            </Card>

            {/* RoHS Compliant Card */}
            <Card className="flex flex-col justify-between bg-background shadow-xs transition-colors hover:border-primary/40">
              <CardHeader className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <Badge variant="success" className="font-mono text-xs">
                      <CheckCircle2 className="size-3.5" aria-hidden="true" />
                      <span>MATERIAL COMPLIANCE</span>
                    </Badge>
                    <CardTitle className="text-xl font-bold">
                      {rohsCert.title}
                    </CardTitle>
                    <CardDescription className="font-medium text-primary">
                      {rohsCert.subtitle}
                    </CardDescription>
                  </div>
                  <div className="flex size-20 shrink-0 items-center justify-center rounded-md border border-border bg-background p-2 shadow-xs sm:size-24">
                    <Image
                      src={rohsCert.logos[0].src}
                      alt={rohsCert.logos[0].alt}
                      width={96}
                      height={96}
                      className="max-h-full w-auto max-w-full object-contain"
                    />
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {rohsCert.description}
                </p>
              </CardContent>

              <CardFooter className="border-t border-border bg-surface-subtle/50 py-3">
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  COMMERCIAL &amp; DEFENSE DIRECTIVES SUPPORTED
                </span>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
