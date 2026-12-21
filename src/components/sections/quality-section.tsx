"use client";

import { useMemo, useState } from "react";
import {
  Archive,
  CheckCircle2,
  ChevronsDownUp,
  ChevronsUpDown,
  ExternalLink,
  FileCheck2,
  FlaskConical,
  Globe2,
  Scale,
  Search,
  SearchX,
  ShieldAlert,
  ShieldCheck,
  X,
} from "lucide-react";
import { useRfq } from "@/components/rfq/rfq-provider";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  PO_QUALITY_CLAUSES,
  QUALITY_OVERVIEW,
  QUALITY_POLICY,
  TERMS_AND_CONDITIONS,
} from "@/data/eced";
import { cn } from "@/lib/utils";

const COMPLIANCE_PILLARS = [
  {
    id: "as5553",
    code: "SAE AS5553",
    title: "Counterfeit Prevention",
    detail: "Active GIDEP participation and anti-counterfeit controls.",
    icon: ShieldAlert,
  },
  {
    id: "retention",
    code: "10-YEAR MIN",
    title: "Record Retention",
    detail: "Complete form, fit, function & lot traceability documentation.",
    icon: Archive,
  },
  {
    id: "testing",
    code: "LAB VERIFIED",
    title: "Certified Test House",
    detail: "Re-certification, electrical testing, and device programming.",
    icon: FlaskConical,
  },
  {
    id: "dfar",
    code: "DFAR & CFS",
    title: "Conflict-Free Sourcing",
    detail: "DFAR-compliant, DRC conflict-free, and export-controlled.",
    icon: Globe2,
  },
] as const;

export function QualitySection() {
  const { openRfq } = useRfq();

  const [clauseQuery, setClauseQuery] = useState("");
  const [expandedClauses, setExpandedClauses] = useState<string[]>([]);

  const [termsQuery, setTermsQuery] = useState("");
  const [expandedTerms, setExpandedTerms] = useState<string[]>([]);

  const normalizedClauseQuery = clauseQuery.trim().toLowerCase();
  const filteredClauses = useMemo(() => {
    if (!normalizedClauseQuery) return PO_QUALITY_CLAUSES;
    return PO_QUALITY_CLAUSES.filter((clause) => {
      const bulletsText = clause.bullets ? clause.bullets.join(" ") : "";
      return (
        clause.code.toLowerCase().includes(normalizedClauseQuery) ||
        clause.title.toLowerCase().includes(normalizedClauseQuery) ||
        clause.body.toLowerCase().includes(normalizedClauseQuery) ||
        bulletsText.toLowerCase().includes(normalizedClauseQuery)
      );
    });
  }, [normalizedClauseQuery]);

  const normalizedTermsQuery = termsQuery.trim().toLowerCase();
  const filteredTerms = useMemo(() => {
    if (!normalizedTermsQuery) return TERMS_AND_CONDITIONS;
    return TERMS_AND_CONDITIONS.filter((section) => {
      const subItemsText = section.subItems
        ? section.subItems.map((s) => `${s.label} ${s.text}`).join(" ")
        : "";
      return (
        String(section.number).includes(normalizedTermsQuery) ||
        section.title.toLowerCase().includes(normalizedTermsQuery) ||
        (section.body?.toLowerCase().includes(normalizedTermsQuery) ?? false) ||
        subItemsText.toLowerCase().includes(normalizedTermsQuery)
      );
    });
  }, [normalizedTermsQuery]);

  const visibleClauseIds = filteredClauses.map((c) => c.id);
  const allClausesExpanded =
    visibleClauseIds.length > 0 &&
    visibleClauseIds.every((id) => expandedClauses.includes(id));

  const visibleTermIds = filteredTerms.map((t) => `term-${t.number}`);
  const allTermsExpanded =
    visibleTermIds.length > 0 &&
    visibleTermIds.every((id) => expandedTerms.includes(id));

  function handleExpandAllClauses() {
    setExpandedClauses(PO_QUALITY_CLAUSES.map((c) => c.id));
  }

  function handleCollapseAllClauses() {
    setExpandedClauses([]);
  }

  function handleExpandAllTerms() {
    setExpandedTerms(TERMS_AND_CONDITIONS.map((t) => `term-${t.number}`));
  }

  function handleCollapseAllTerms() {
    setExpandedTerms([]);
  }

  function handleJumpToTerm(termNumber: number) {
    const id = `term-${termNumber}`;
    if (termsQuery) setTermsQuery("");
    setExpandedTerms((prev) => (prev.includes(id) ? prev : [...prev, id]));
    requestAnimationFrame(() => {
      const element = document.getElementById(id);
      element?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  return (
    <section
      id="quality-policy"
      aria-labelledby="quality-section-heading"
      className="border-t border-border bg-surface-subtle py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              QUALITY &amp; COMPLIANCE
            </p>
            <span aria-hidden="true" className="text-border">
              |
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              AS9120B · ISO 9001:2015 · SAE AS5553
            </span>
          </div>
          <h2
            id="quality-section-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Our Commitment to Quality
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Transparent supplier quality clauses, rigorous inspection protocols,
            and standardized commercial terms built for aerospace and defense
            auditors.
          </p>
        </div>

        {/* Asymmetric 12-Column Editorial Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* LEFT COLUMN: Quality Overview + Compliance Highlights + Quality Policy */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Quality Overview Highlight Card */}
            <Card className="overflow-hidden border-surface-navy bg-surface-navy text-surface-navy-foreground shadow-md">
              <div className="h-1.5 w-full bg-accent-sky" />
              <CardHeader className="pb-4">
                <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  <ShieldCheck aria-hidden="true" className="size-4" />
                  Quality Overview
                </div>
                <CardTitle className="text-xl leading-snug text-surface-navy-foreground">
                  {QUALITY_OVERVIEW}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* 4 Compliance Highlights */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {COMPLIANCE_PILLARS.map((pillar) => {
                    const Icon = pillar.icon;
                    return (
                      <div
                        key={pillar.id}
                        className="rounded-lg border border-surface-navy-foreground/15 bg-surface-navy-foreground/5 p-3"
                      >
                        <div className="mb-1.5 flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-accent">
                            {pillar.code}
                          </span>
                          <Icon
                            aria-hidden="true"
                            className="size-4 text-accent-sky"
                          />
                        </div>
                        <p className="font-display text-sm font-semibold text-surface-navy-foreground">
                          {pillar.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-surface-navy-foreground/75">
                          {pillar.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <Separator className="bg-surface-navy-foreground/15" />

                <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                  <Button
                    asChild
                    variant="secondary"
                    className="flex-1 bg-background text-foreground hover:bg-accent hover:text-accent-foreground"
                  >
                    <a
                      href="/AS-Certificate-2023.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FileCheck2 aria-hidden="true" />
                      AS9120B / ISO 9001 Certificate
                      <ExternalLink aria-hidden="true" className="size-3.5" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Full Quality Policy Statement Card */}
            <Card className="flex flex-1 flex-col border-border bg-card shadow-xs">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-lg">Quality Policy</CardTitle>
                  <Badge variant="success" className="font-mono">
                    <CheckCircle2 aria-hidden="true" className="size-3" />
                    Active QMS
                  </Badge>
                </div>
                <CardDescription>
                  Continual improvement, certified testing &amp; strict vendor
                  evaluation
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-between gap-4">
                <p className="text-sm leading-relaxed text-foreground">
                  {QUALITY_POLICY}
                </p>
                <div className="space-y-4">
                  <Separator />
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-muted-foreground">
                      Need supplier quality forms or test house details?
                    </span>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        openRfq({
                          description:
                            "Quality & Compliance Documentation Request",
                          notes:
                            "Requesting ECED Quality Management System documentation, C of C requirements, or third-party testing details.",
                        })
                      }
                    >
                      Contact Quality &amp; Sales
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* RIGHT COLUMN: Interactive Supplier & Legal Governance Hub */}
          <div className="flex flex-col lg:col-span-7">
            <Card className="flex flex-1 flex-col overflow-hidden border-border bg-card shadow-sm">
              <CardHeader className="border-b border-border bg-background pb-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <CardTitle className="text-xl">
                      Supplier &amp; Legal Governance Hub
                    </CardTitle>
                    <CardDescription className="mt-1">
                      Inspect ECED Purchase Order Quality Clauses (ECED1–ECED14)
                      and standard Terms &amp; Conditions of Sale (Sections 1–12).
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-4 sm:p-6">
                <Tabs defaultValue="po-quality" className="gap-5">
                  <TabsList
                    aria-label="Quality and legal documents"
                    className="grid w-full grid-cols-1 sm:grid-cols-2"
                  >
                    <TabsTrigger
                      value="po-quality"
                      className="w-full gap-1.5 whitespace-normal px-2.5 text-center text-xs leading-tight xl:whitespace-nowrap"
                    >
                      <ShieldCheck aria-hidden="true" className="size-4 shrink-0" />
                      <span>Purchase Order Quality Agreement</span>
                      <span className="shrink-0 rounded-full bg-current/15 px-2 py-0.5 font-mono text-xs tabular-nums">
                        {PO_QUALITY_CLAUSES.length}
                      </span>
                    </TabsTrigger>
                    <TabsTrigger
                      value="terms-sale"
                      className="w-full gap-1.5 whitespace-normal px-2.5 text-center text-xs leading-tight xl:whitespace-nowrap"
                    >
                      <Scale aria-hidden="true" className="size-4 shrink-0" />
                      <span>Terms &amp; Conditions of Sale</span>
                      <span className="shrink-0 rounded-full bg-current/15 px-2 py-0.5 font-mono text-xs tabular-nums">
                        {TERMS_AND_CONDITIONS.length}
                      </span>
                    </TabsTrigger>
                  </TabsList>

                  {/* GOVERNANCE TAB 1: PO QUALITY AGREEMENT (ECED1–ECED14) */}
                  <TabsContent
                    value="po-quality"
                    forceMount
                    className="space-y-4 data-[state=inactive]:hidden"
                  >
                    <div className="flex flex-col gap-3 rounded-lg border border-border bg-surface-subtle p-3.5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="relative flex-1">
                        <Search
                          aria-hidden="true"
                          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                        />
                        <Input
                          type="search"
                          value={clauseQuery}
                          onChange={(e) => setClauseQuery(e.target.value)}
                          placeholder="Search clauses (counterfeit, DFAR, ISO)..."
                          aria-label="Search Purchase Order Quality Agreement clauses"
                          className="bg-background pl-9 pr-9"
                        />
                        {clauseQuery && (
                          <button
                            type="button"
                            onClick={() => setClauseQuery("")}
                            aria-label="Clear quality clause search"
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-md p-1 text-muted-foreground transition-colors hover:bg-surface-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <X aria-hidden="true" className="size-4" />
                          </button>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={handleExpandAllClauses}
                          disabled={allClausesExpanded}
                          className="flex-1 bg-background sm:flex-initial"
                        >
                          <ChevronsUpDown aria-hidden="true" className="size-3.5" />
                          Expand All
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={handleCollapseAllClauses}
                          disabled={expandedClauses.length === 0}
                          className="flex-1 bg-background sm:flex-initial"
                        >
                          <ChevronsDownUp aria-hidden="true" className="size-3.5" />
                          Collapse All
                        </Button>
                      </div>
                    </div>

                    <div
                      role="status"
                      aria-live="polite"
                      className="flex items-center justify-between text-xs text-muted-foreground"
                    >
                      <span className="font-mono tabular-nums">
                        Showing {filteredClauses.length} of{" "}
                        {PO_QUALITY_CLAUSES.length} quality clauses
                      </span>
                      <span className="hidden sm:inline">
                        Applies to all ECED Inc. supplier purchase orders
                      </span>
                    </div>

                    {filteredClauses.length === 0 ? (
                      <div
                        role="status"
                        aria-live="polite"
                        className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface-subtle px-6 py-12 text-center"
                      >
                        <div className="mb-3 flex size-11 items-center justify-center rounded-full border border-border bg-background text-muted-foreground">
                          <SearchX aria-hidden="true" className="size-5" />
                        </div>
                        <h3 className="font-display text-base font-semibold text-foreground">
                          No quality clauses found
                        </h3>
                        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                          No clauses match “{clauseQuery.trim()}”. Try terms like
                          ISO 9001, traceability, AS5553, DFAR, or retention.
                        </p>
                        <Button
                          type="button"
                          variant="default"
                          size="sm"
                          onClick={() => setClauseQuery("")}
                          className="mt-4"
                        >
                          Clear filter
                        </Button>
                      </div>
                    ) : (
                      <Accordion
                        type="multiple"
                        value={expandedClauses}
                        onValueChange={setExpandedClauses}
                        className="space-y-2.5"
                      >
                        {filteredClauses.map((clause) => (
                          <AccordionItem key={clause.id} value={clause.id}>
                            <AccordionTrigger className="group py-3.5">
                              <span className="flex min-w-0 items-center gap-3">
                                <span className="inline-flex shrink-0 items-center rounded border border-accent-sky/30 bg-accent px-2 py-0.5 font-mono text-xs font-bold text-accent-foreground transition-colors group-data-[state=open]:border-primary-foreground/30 group-data-[state=open]:bg-primary-foreground/15 group-data-[state=open]:text-primary-foreground">
                                  {clause.code}
                                </span>
                                <span className="truncate font-display text-sm font-semibold sm:text-base">
                                  {clause.title}
                                </span>
                              </span>
                            </AccordionTrigger>
                            <AccordionContent className="space-y-3 bg-background leading-relaxed text-foreground">
                              <p>{clause.body}</p>
                              {clause.bullets && clause.bullets.length > 0 && (
                                <ul className="space-y-2 rounded-lg border border-border bg-surface-subtle p-4">
                                  {clause.bullets.map((bullet, idx) => (
                                    <li
                                      key={idx}
                                      className="flex items-start gap-2.5 text-sm text-foreground"
                                    >
                                      <CheckCircle2
                                        aria-hidden="true"
                                        className="mt-0.5 size-4 shrink-0 text-primary"
                                      />
                                      <span>{bullet}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    )}
                  </TabsContent>

                  {/* GOVERNANCE TAB 2: TERMS & CONDITIONS OF SALE (1–12) */}
                  <TabsContent
                    value="terms-sale"
                    forceMount
                    className="space-y-4 data-[state=inactive]:hidden"
                  >
                    {/* Quick-Jump Index & Controls */}
                    <div className="space-y-3 rounded-lg border border-border bg-surface-subtle p-3.5">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="relative flex-1">
                          <Search
                            aria-hidden="true"
                            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                          />
                          <Input
                            type="search"
                            value={termsQuery}
                            onChange={(e) => setTermsQuery(e.target.value)}
                            placeholder="Filter terms (warranty, RMA, net 30)..."
                            aria-label="Search Terms and Conditions of Sale"
                            className="bg-background pl-9 pr-9"
                          />
                          {termsQuery && (
                            <button
                              type="button"
                              onClick={() => setTermsQuery("")}
                              aria-label="Clear terms and conditions search"
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-md p-1 text-muted-foreground transition-colors hover:bg-surface-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              <X aria-hidden="true" className="size-4" />
                            </button>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={handleExpandAllTerms}
                            disabled={allTermsExpanded}
                            className="flex-1 bg-background sm:flex-initial"
                          >
                            <ChevronsUpDown
                              aria-hidden="true"
                              className="size-3.5"
                            />
                            Expand All
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={handleCollapseAllTerms}
                            disabled={expandedTerms.length === 0}
                            className="flex-1 bg-background sm:flex-initial"
                          >
                            <ChevronsDownUp
                              aria-hidden="true"
                              className="size-3.5"
                            />
                            Collapse All
                          </Button>
                        </div>
                      </div>

                      {/* Quick-Jump Index */}
                      <div className="border-t border-border pt-3">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Quick Jump Index
                        </p>
                        <div
                          role="navigation"
                          aria-label="Terms and Conditions section quick jump"
                          className="flex flex-wrap gap-1.5"
                        >
                          {TERMS_AND_CONDITIONS.map((section) => {
                            const id = `term-${section.number}`;
                            const isOpen = expandedTerms.includes(id);
                            return (
                              <button
                                key={section.number}
                                type="button"
                                onClick={() => handleJumpToTerm(section.number)}
                                className={cn(
                                  "inline-flex cursor-pointer items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                  isOpen
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border bg-background text-foreground hover:border-primary/40 hover:bg-accent hover:text-accent-foreground"
                                )}
                              >
                                <span className="font-mono font-bold">
                                  {section.number}.
                                </span>
                                <span className="hidden sm:inline">
                                  {section.title}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div
                      role="status"
                      aria-live="polite"
                      className="flex items-center justify-between text-xs text-muted-foreground"
                    >
                      <span className="font-mono tabular-nums">
                        Showing {filteredTerms.length} of{" "}
                        {TERMS_AND_CONDITIONS.length} sections
                      </span>
                      <span className="hidden sm:inline">
                        Governing Law: Commonwealth of Pennsylvania
                      </span>
                    </div>

                    {filteredTerms.length === 0 ? (
                      <div
                        role="status"
                        aria-live="polite"
                        className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface-subtle px-6 py-12 text-center"
                      >
                        <div className="mb-3 flex size-11 items-center justify-center rounded-full border border-border bg-background text-muted-foreground">
                          <SearchX aria-hidden="true" className="size-5" />
                        </div>
                        <h3 className="font-display text-base font-semibold text-foreground">
                          No matching sections
                        </h3>
                        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                          No sections of the Terms &amp; Conditions match “
                          {termsQuery.trim()}”.
                        </p>
                        <Button
                          type="button"
                          variant="default"
                          size="sm"
                          onClick={() => setTermsQuery("")}
                          className="mt-4"
                        >
                          Clear filter
                        </Button>
                      </div>
                    ) : (
                      <Accordion
                        type="multiple"
                        value={expandedTerms}
                        onValueChange={setExpandedTerms}
                        className="space-y-2.5"
                      >
                        {filteredTerms.map((section) => {
                          const itemId = `term-${section.number}`;
                          return (
                            <AccordionItem
                              key={itemId}
                              id={itemId}
                              value={itemId}
                            >
                              <AccordionTrigger className="group py-3.5">
                                <span className="flex min-w-0 items-center gap-3">
                                  <span className="inline-flex size-7 shrink-0 items-center justify-center rounded border border-accent-sky/30 bg-accent font-mono text-xs font-bold text-accent-foreground transition-colors group-data-[state=open]:border-primary-foreground/30 group-data-[state=open]:bg-primary-foreground/15 group-data-[state=open]:text-primary-foreground">
                                    {String(section.number).padStart(2, "0")}
                                  </span>
                                  <span className="font-display text-sm font-semibold sm:text-base">
                                    {section.number}. {section.title}
                                  </span>
                                </span>
                              </AccordionTrigger>
                              <AccordionContent className="space-y-3 bg-background leading-relaxed text-foreground">
                                {section.body && <p>{section.body}</p>}
                                {section.subItems &&
                                  section.subItems.length > 0 && (
                                    <ol className="space-y-3">
                                      {section.subItems.map((sub) => (
                                        <li
                                          key={sub.label}
                                          className="flex items-start gap-3 rounded-lg border border-border/80 bg-surface-subtle/60 p-3.5 text-sm leading-relaxed"
                                        >
                                          <span className="mt-0.5 inline-flex shrink-0 items-center rounded bg-accent px-1.5 py-0.5 font-mono text-xs font-bold text-accent-foreground">
                                            {sub.label}
                                          </span>
                                          <span className="min-w-0 flex-1 break-words">
                                            {sub.text}
                                          </span>
                                        </li>
                                      ))}
                                    </ol>
                                  )}
                              </AccordionContent>
                            </AccordionItem>
                          );
                        })}
                      </Accordion>
                    )}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
