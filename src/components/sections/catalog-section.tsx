"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Building2,
  Clock,
  Cpu,
  Disc,
  FileText,
  Layers,
  PackageCheck,
  Plus,
  Printer,
  Scissors,
  Search,
  SearchX,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { useRfq } from "@/components/rfq/rfq-provider";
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
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  MANUFACTURERS,
  MILITARY_SPEC_GROUPS,
  PRODUCT_CATEGORIES,
  VALUE_ADDED_SERVICES,
  type ProductCategoryGroup,
} from "@/data/eced";
import { cn } from "@/lib/utils";

type CatalogTab = "categories" | "manufacturers" | "mil-specs" | "services";

const PRODUCT_GROUPS: readonly ("All" | ProductCategoryGroup)[] = [
  "All",
  "Wire & Harness",
  "Interconnect & Hardware",
  "Active & Passive Components",
  "Protection & Switching",
  "Custom & Consumables",
];

const ALPHABET_KEYS: readonly string[] = [
  "ALL",
  "#",
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
];

const SERVICE_ICONS: Record<string, typeof Scissors> = {
  "cutting-marking": Scissors,
  "jit-delivery": Clock,
  kanban: Layers,
  kitting: PackageCheck,
  respooling: Disc,
  testing: ShieldCheck,
};

const TOTAL_MIL_SPECS = MILITARY_SPEC_GROUPS.reduce(
  (sum, group) => sum + group.specs.length,
  0
);

function getManufacturerIndexKey(name: string): string {
  const first = name.trim().charAt(0).toUpperCase();
  return /^[A-Z]$/.test(first) ? first : "#";
}

export function CatalogSection() {
  const { openRfq, pendingPartCount } = useRfq();

  const [activeTab, setActiveTab] = useState<CatalogTab>("categories");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchScopedToTab, setSearchScopedToTab] = useState(false);
  const [selectedProductGroup, setSelectedProductGroup] = useState<
    "All" | ProductCategoryGroup
  >("All");
  const [selectedLetter, setSelectedLetter] = useState<string>("ALL");
  const [selectedSpecGroup, setSelectedSpecGroup] = useState<string>("all");

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const availableManufacturerLetters = useMemo(() => {
    const letters = new Set<string>();
    for (const mfg of MANUFACTURERS) {
      letters.add(getManufacturerIndexKey(mfg.name));
    }
    return letters;
  }, []);

  const searchFilteredCategories = useMemo(() => {
    if (!normalizedQuery) return PRODUCT_CATEGORIES;
    return PRODUCT_CATEGORIES.filter(
      (cat) =>
        cat.name.toLowerCase().includes(normalizedQuery) ||
        cat.group.toLowerCase().includes(normalizedQuery) ||
        cat.description.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const displayedCategories = useMemo(() => {
    if (selectedProductGroup === "All") return searchFilteredCategories;
    return searchFilteredCategories.filter(
      (cat) => cat.group === selectedProductGroup
    );
  }, [searchFilteredCategories, selectedProductGroup]);

  const searchFilteredManufacturers = useMemo(() => {
    if (!normalizedQuery) return MANUFACTURERS;
    return MANUFACTURERS.filter(
      (mfg) =>
        mfg.name.toLowerCase().includes(normalizedQuery) ||
        mfg.specialty.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const displayedManufacturers = useMemo(() => {
    if (selectedLetter === "ALL") return searchFilteredManufacturers;
    return searchFilteredManufacturers.filter(
      (mfg) => getManufacturerIndexKey(mfg.name) === selectedLetter
    );
  }, [searchFilteredManufacturers, selectedLetter]);

  const searchFilteredSpecGroups = useMemo(() => {
    return MILITARY_SPEC_GROUPS.map((group) => {
      if (!normalizedQuery) return group;
      const categoryMatches = group.category
        .toLowerCase()
        .includes(normalizedQuery);
      const specs = categoryMatches
        ? group.specs
        : group.specs.filter(
            (spec) =>
              spec.code.toLowerCase().includes(normalizedQuery) ||
              spec.summary.toLowerCase().includes(normalizedQuery)
          );
      return { ...group, specs };
    }).filter((group) => group.specs.length > 0);
  }, [normalizedQuery]);

  const totalSearchFilteredSpecs = useMemo(
    () =>
      searchFilteredSpecGroups.reduce(
        (sum, group) => sum + group.specs.length,
        0
      ),
    [searchFilteredSpecGroups]
  );

  const displayedSpecGroups = useMemo(() => {
    if (selectedSpecGroup === "all") return searchFilteredSpecGroups;
    return searchFilteredSpecGroups.filter(
      (group) => group.id === selectedSpecGroup
    );
  }, [searchFilteredSpecGroups, selectedSpecGroup]);

  const displayedSpecCount = useMemo(
    () =>
      displayedSpecGroups.reduce((sum, group) => sum + group.specs.length, 0),
    [displayedSpecGroups]
  );

  const displayedServices = useMemo(() => {
    if (!normalizedQuery) return VALUE_ADDED_SERVICES;
    return VALUE_ADDED_SERVICES.filter(
      (svc) =>
        svc.name.toLowerCase().includes(normalizedQuery) ||
        svc.shortLabel.toLowerCase().includes(normalizedQuery) ||
        svc.description.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const tabMatchCounts: Record<CatalogTab, number> = {
    categories: searchFilteredCategories.length,
    manufacturers: searchFilteredManufacturers.length,
    "mil-specs": totalSearchFilteredSpecs,
    services: displayedServices.length,
  };

  const totalCrossTabMatches =
    tabMatchCounts.categories +
    tabMatchCounts.manufacturers +
    tabMatchCounts["mil-specs"] +
    tabMatchCounts.services;

  const isShowingUnifiedSearch = Boolean(normalizedQuery) && !searchScopedToTab;

  function handleResetFilters() {
    setSearchQuery("");
    setSearchScopedToTab(false);
    setSelectedProductGroup("All");
    setSelectedLetter("ALL");
    setSelectedSpecGroup("all");
  }

  function renderEmptyState(contextLabel: string) {
    const alternativeTabs = (
      [
        {
          id: "categories" as const,
          label: "Product Categories",
          count: tabMatchCounts.categories,
        },
        {
          id: "manufacturers" as const,
          label: "Manufacturers",
          count: tabMatchCounts.manufacturers,
        },
        {
          id: "mil-specs" as const,
          label: "Military Specifications",
          count: tabMatchCounts["mil-specs"],
        },
        {
          id: "services" as const,
          label: "Value Added Services",
          count: tabMatchCounts.services,
        },
      ] as const
    ).filter((tab) => tab.id !== activeTab && tab.count > 0);

    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface-subtle px-6 py-14 text-center"
      >
        <div className="mb-4 flex size-12 items-center justify-center rounded-full border border-border bg-background text-muted-foreground shadow-xs">
          <SearchX aria-hidden="true" className="size-6" />
        </div>
        <h3 className="font-display text-lg font-semibold text-foreground">
          No matching {contextLabel}
        </h3>
        <p className="mt-1.5 max-w-md text-sm text-muted-foreground">
          {normalizedQuery
            ? `We couldn’t find any ${contextLabel} matching “${searchQuery.trim()}”.`
            : `No ${contextLabel} match the currently active filter selection.`}
        </p>

        {normalizedQuery && alternativeTabs.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-medium text-muted-foreground">
              Matches found in:
            </span>
            {alternativeTabs.map((tab) => (
              <Button
                key={tab.id}
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
                <Badge variant="accent" className="ml-1 font-mono">
                  {tab.count}
                </Badge>
              </Button>
            ))}
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button
            type="button"
            variant="default"
            size="sm"
            onClick={handleResetFilters}
          >
            Clear filter
          </Button>
          {normalizedQuery && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                openRfq({
                  partNumber: searchQuery.trim(),
                  notes: `Custom sourcing request from catalog search: ${searchQuery.trim()}`,
                })
              }
            >
              Request sourcing for “{searchQuery.trim()}”
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <section
      id="products"
      aria-labelledby="catalog-section-heading"
      className="border-t border-border bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                PRODUCTS &amp; CAPABILITIES
              </p>
              <span aria-hidden="true" className="text-border">
                |
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {PRODUCT_CATEGORIES.length} Categories · {MANUFACTURERS.length}{" "}
                Manufacturers · {TOTAL_MIL_SPECS} MIL-SPECs
              </span>
            </div>
            <h2
              id="catalog-section-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              Our Products &amp; Capabilities
            </h2>
            <p className="mt-3 text-base leading-relaxed text-balance text-muted-foreground">
              Search stocked military and commercial electronic components,
              authorized manufacturers, MIL-SPEC qualifications, and aerospace
              fulfillment programs. Click any item to launch a pre-filled quote
              request.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {pendingPartCount > 0 && (
              <Button
                type="button"
                variant="secondary"
                onClick={() => openRfq()}
              >
                <FileText aria-hidden="true" />
                Active Quote
                <Badge variant="default" className="font-mono">
                  {pendingPartCount}
                </Badge>
              </Button>
            )}
            <Button asChild variant="outline">
              <Link href="/line-card">
                <Printer aria-hidden="true" />
                View 1-Page Line Card
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Technical Search & Navigation Shell */}
        <Tabs
          value={activeTab}
          onValueChange={(val) => {
            setActiveTab(val as CatalogTab);
            if (normalizedQuery) {
              setSearchScopedToTab(true);
            }
          }}
          className="mt-10 gap-6"
        >
          <div className="rounded-xl border border-border bg-surface-subtle p-4 shadow-xs sm:p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Live Universal Search Input */}
              <div className="relative flex-1 lg:max-w-lg">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchScopedToTab(false);
                  }}
                  placeholder="Search parts, brands, or specs..."
                  aria-label="Search products, manufacturers, or military specifications"
                  className="bg-background pl-10 pr-10"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setSearchScopedToTab(false);
                    }}
                    aria-label="Clear catalog search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-md p-1 text-muted-foreground transition-colors hover:bg-surface-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <X aria-hidden="true" className="size-4" />
                  </button>
                )}
              </div>

              {/* Tab Switcher with Live Match Counts */}
              <TabsList
                aria-label="Catalog views"
                className="w-full justify-start bg-background p-1 lg:w-auto"
              >
                <TabsTrigger value="categories" className="flex-1 sm:flex-initial">
                  <span>Product Categories</span>
                  <span className="rounded-full bg-current/15 px-2 py-0.5 font-mono text-xs tabular-nums">
                    {tabMatchCounts.categories}
                  </span>
                </TabsTrigger>
                <TabsTrigger
                  value="manufacturers"
                  className="flex-1 sm:flex-initial"
                >
                  <span>Manufacturers</span>
                  <span className="rounded-full bg-current/15 px-2 py-0.5 font-mono text-xs tabular-nums">
                    {tabMatchCounts.manufacturers}
                  </span>
                </TabsTrigger>
                <TabsTrigger value="mil-specs" className="flex-1 sm:flex-initial">
                  <span>Military Specifications</span>
                  <span className="rounded-full bg-current/15 px-2 py-0.5 font-mono text-xs tabular-nums">
                    {tabMatchCounts["mil-specs"]}
                  </span>
                </TabsTrigger>
                <TabsTrigger value="services" className="flex-1 sm:flex-initial">
                  <span>Value Added Services</span>
                  <span className="rounded-full bg-current/15 px-2 py-0.5 font-mono text-xs tabular-nums">
                    {tabMatchCounts.services}
                  </span>
                </TabsTrigger>
              </TabsList>
            </div>

            {normalizedQuery && (
              <div
                role="status"
                aria-live="polite"
                className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted-foreground"
              >
                <span>
                  {isShowingUnifiedSearch ? (
                    <>
                      Showing{" "}
                      <span className="font-mono font-semibold text-primary">
                        {totalCrossTabMatches}
                      </span>{" "}
                      {totalCrossTabMatches === 1 ? "match" : "matches"} across
                      all catalog sections for{" "}
                      <strong className="font-mono text-foreground">
                        “{searchQuery.trim()}”
                      </strong>
                      .
                    </>
                  ) : (
                    <>
                      Filtering active tab for{" "}
                      <strong className="font-mono text-foreground">
                        “{searchQuery.trim()}”
                      </strong>{" "}
                      —{" "}
                      <span className="font-mono font-semibold text-primary">
                        {tabMatchCounts[activeTab]}
                      </span>{" "}
                      {tabMatchCounts[activeTab] === 1 ? "result" : "results"}.
                    </>
                  )}
                </span>
                <div className="flex items-center gap-3">
                  {!isShowingUnifiedSearch && totalCrossTabMatches > 0 && (
                    <button
                      type="button"
                      onClick={() => setSearchScopedToTab(false)}
                      className="cursor-pointer font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      Show all {totalCrossTabMatches} matches
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="cursor-pointer font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Reset search &amp; filters
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* UNIFIED CROSS-CATALOG SEARCH RESULTS (NO TAB SWITCHING REQUIRED) */}
          {isShowingUnifiedSearch ? (
            totalCrossTabMatches === 0 ? (
              renderEmptyState("catalog items")
            ) : (
              <div className="space-y-8">
                {searchFilteredManufacturers.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 border-b border-border pb-2">
                      <h3 className="font-display text-sm font-bold uppercase tracking-wider text-primary">
                        Manufacturers
                      </h3>
                      <Badge variant="secondary" className="font-mono text-xs">
                        {searchFilteredManufacturers.length}{" "}
                        {searchFilteredManufacturers.length === 1
                          ? "Match"
                          : "Matches"}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                      {searchFilteredManufacturers.map((mfg) => (
                        <button
                          key={mfg.id}
                          type="button"
                          onClick={() =>
                            openRfq({
                              description: `${mfg.name} (${mfg.specialty})`,
                              notes: `Manufacturer quote inquiry: ${mfg.name} — ${mfg.specialty}`,
                            })
                          }
                          aria-label={`Request a quote for ${mfg.name}`}
                          className="group flex cursor-pointer flex-col justify-between gap-3 rounded-lg border border-border bg-card p-4 text-left shadow-2xs transition-colors hover:border-primary/50 hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display text-sm font-bold text-foreground transition-colors group-hover:text-primary">
                                {mfg.name}
                              </span>
                              <Plus
                                aria-hidden="true"
                                className="size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                              />
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                              {mfg.specialty}
                            </p>
                          </div>
                          <span className="font-mono text-xs font-semibold text-primary">
                            + Quote {mfg.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {searchFilteredSpecGroups.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 border-b border-border pb-2">
                      <h3 className="font-display text-sm font-bold uppercase tracking-wider text-primary">
                        Military Specifications
                      </h3>
                      <Badge variant="secondary" className="font-mono text-xs">
                        {totalSearchFilteredSpecs}{" "}
                        {totalSearchFilteredSpecs === 1 ? "Match" : "Matches"}
                      </Badge>
                    </div>
                    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
                      <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-2 md:divide-y-0">
                        {searchFilteredSpecGroups.flatMap((group) =>
                          group.specs.map((spec) => (
                            <div
                              key={`${group.id}-${spec.code}`}
                              className="flex flex-col justify-between gap-3 border-border p-4 transition-colors hover:bg-surface-subtle/70 sm:flex-row sm:items-center md:border-b md:odd:border-r"
                            >
                              <div className="min-w-0 flex-1 space-y-1.5">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="inline-flex items-center rounded-md border border-accent-sky/30 bg-accent px-2.5 py-0.5 font-mono text-xs font-bold tracking-tight text-accent-foreground">
                                    {spec.code}
                                  </span>
                                  <span className="font-mono text-xs text-muted-foreground">
                                    {group.category}
                                  </span>
                                </div>
                                <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                                  {spec.summary}
                                </p>
                              </div>
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                  openRfq({
                                    partNumber: spec.code,
                                    description: `${group.category} — ${spec.summary}`,
                                    notes: `MIL-SPEC quote request (${group.category}): ${spec.code}`,
                                  })
                                }
                                aria-label={`Add ${spec.code} to quote`}
                                className="shrink-0 self-start border-primary/30 text-primary hover:border-primary hover:bg-primary hover:text-primary-foreground sm:self-center"
                              >
                                <Plus aria-hidden="true" className="size-3.5" />
                                Add to Quote
                              </Button>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {searchFilteredCategories.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 border-b border-border pb-2">
                      <h3 className="font-display text-sm font-bold uppercase tracking-wider text-primary">
                        Product Categories
                      </h3>
                      <Badge variant="secondary" className="font-mono text-xs">
                        {searchFilteredCategories.length}{" "}
                        {searchFilteredCategories.length === 1
                          ? "Match"
                          : "Matches"}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {searchFilteredCategories.map((category) => {
                        const indexNumber =
                          PRODUCT_CATEGORIES.findIndex(
                            (c) => c.id === category.id
                          ) + 1;
                        return (
                          <Card
                            key={category.id}
                            className="group flex flex-col justify-between transition-colors hover:border-primary/40"
                          >
                            <CardHeader className="pb-3">
                              <div className="mb-2 flex items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary">
                                  <Cpu aria-hidden="true" className="size-3.5" />
                                  CAT-{String(indexNumber).padStart(2, "0")}
                                </span>
                                <Badge variant="outline" className="text-xs">
                                  {category.group}
                                </Badge>
                              </div>
                              <CardTitle className="text-base font-bold text-foreground transition-colors group-hover:text-primary">
                                {category.name}
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-1 flex-col justify-between gap-4 pt-0">
                              <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                                {category.description}
                              </p>
                              <div className="flex items-center justify-end border-t border-border pt-3">
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  onClick={() =>
                                    openRfq({
                                      description: category.name,
                                      notes: `Product category inquiry (${category.group}): ${category.name}`,
                                    })
                                  }
                                  aria-label={`Request quote for ${category.name}`}
                                  className="text-primary hover:bg-accent hover:text-accent-foreground"
                                >
                                  <Plus aria-hidden="true" className="size-3.5" />
                                  Quote Category
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  </div>
                )}

                {displayedServices.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 border-b border-border pb-2">
                      <h3 className="font-display text-sm font-bold uppercase tracking-wider text-primary">
                        Value Added Services
                      </h3>
                      <Badge variant="secondary" className="font-mono text-xs">
                        {displayedServices.length}{" "}
                        {displayedServices.length === 1 ? "Match" : "Matches"}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {displayedServices.map((service) => (
                        <Card
                          key={service.id}
                          className="group flex flex-col justify-between transition-colors hover:border-primary/40"
                        >
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between gap-2">
                              <CardTitle className="text-base font-bold text-foreground group-hover:text-primary">
                                {service.name}
                              </CardTitle>
                              <Badge variant="accent" className="font-mono text-xs">
                                {service.shortLabel}
                              </Badge>
                            </div>
                          </CardHeader>
                          <CardContent className="flex flex-1 flex-col justify-between gap-4 pt-0">
                            <p className="text-sm leading-relaxed text-muted-foreground">
                              {service.description}
                            </p>
                            <div className="flex items-center justify-end border-t border-border pt-3">
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                  openRfq({
                                    description: `Value-Added Service: ${service.name}`,
                                    notes: `Value-added service inquiry — ${service.name} (${service.shortLabel}): ${service.description}`,
                                  })
                                }
                                aria-label={`Request quote for ${service.name}`}
                              >
                                <Plus aria-hidden="true" className="size-3.5" />
                                Request Service
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          ) : (
            <>

          {/* TAB 1: PRODUCT CATEGORIES (ALL 21) */}
          <TabsContent
            value="categories"
            forceMount
            className="space-y-5 data-[state=inactive]:hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 xl:flex-nowrap">
              <div
                role="group"
                aria-label="Filter product categories by discipline"
                className="flex flex-wrap items-center gap-1.5"
              >
                <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <SlidersHorizontal aria-hidden="true" className="size-3.5" />
                  Discipline:
                </span>
                {PRODUCT_GROUPS.map((group) => {
                  const isActive = selectedProductGroup === group;
                  const groupCount =
                    group === "All"
                      ? searchFilteredCategories.length
                      : searchFilteredCategories.filter(
                          (c) => c.group === group
                        ).length;
                  return (
                    <button
                      key={group}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedProductGroup(group)}
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                        isActive
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                      )}
                    >
                      <span>{group}</span>
                      <span className="font-mono text-xs opacity-80 tabular-nums">
                        {groupCount}
                      </span>
                    </button>
                  );
                })}
              </div>

              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                Showing {displayedCategories.length} of{" "}
                {PRODUCT_CATEGORIES.length} categories
              </span>
            </div>

            {displayedCategories.length === 0 ? (
              renderEmptyState("product categories")
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {displayedCategories.map((category) => {
                  const catalogIndex =
                    PRODUCT_CATEGORIES.findIndex((c) => c.id === category.id) +
                    1;
                  const formattedIndex = String(catalogIndex).padStart(2, "0");

                  return (
                    <Card
                      key={category.id}
                      className="group flex flex-col justify-between transition-all hover:border-primary/50 hover:shadow-md"
                    >
                      <CardHeader className="pb-3">
                        <div className="mb-2 flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent-sky">
                            <Cpu aria-hidden="true" className="size-3.5" />
                            CAT-{formattedIndex}
                          </span>
                          <Badge variant="secondary" className="font-medium">
                            {category.group}
                          </Badge>
                        </div>
                        <CardTitle className="text-base transition-colors group-hover:text-primary">
                          {category.name}
                        </CardTitle>
                        <CardDescription className="mt-1 leading-relaxed">
                          {category.description}
                        </CardDescription>
                      </CardHeader>
                      <CardFooter className="border-t border-border/70 bg-surface-subtle/60 px-6 py-3">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            openRfq({
                              description: category.name,
                              notes: `Product category inquiry (${category.group}): ${category.name} — ${category.description}`,
                            })
                          }
                          aria-label={`Request quote for ${category.name}`}
                          className="ml-auto h-8 px-2.5 text-xs font-semibold text-primary hover:bg-accent hover:text-accent-foreground"
                        >
                          <Plus aria-hidden="true" className="size-3.5" />
                          Quote Category
                        </Button>
                      </CardFooter>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>

          {/* TAB 2: MANUFACTURERS (ALL 37) */}
          <TabsContent
            value="manufacturers"
            forceMount
            className="space-y-5 data-[state=inactive]:hidden"
          >
            {/* Interactive A-Z Quick Filter Bar */}
            <div className="rounded-lg border border-border bg-surface-subtle p-3">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <Building2 aria-hidden="true" className="size-3.5" />
                  A–Z Manufacturer Index
                </span>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  Showing {displayedManufacturers.length} of{" "}
                  {MANUFACTURERS.length} manufacturers
                </span>
              </div>
              <div
                role="group"
                aria-label="Filter manufacturers alphabetically"
                className="flex flex-wrap gap-1"
              >
                {ALPHABET_KEYS.map((key) => {
                  const hasEntries =
                    key === "ALL" || availableManufacturerLetters.has(key);
                  const isActive = selectedLetter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      disabled={!hasEntries}
                      aria-pressed={isActive}
                      aria-label={
                        key === "ALL"
                          ? "Show all manufacturers"
                          : key === "#"
                            ? "Filter manufacturers starting with a number"
                            : `Filter manufacturers starting with ${key}`
                      }
                      onClick={() => setSelectedLetter(key)}
                      className={cn(
                        "inline-flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-md border px-2 font-mono text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isActive
                          ? "border-primary bg-primary text-primary-foreground shadow-xs"
                          : hasEntries
                            ? "border-border bg-background text-foreground hover:border-primary/50 hover:bg-accent hover:text-accent-foreground"
                            : "cursor-not-allowed border-transparent bg-transparent text-muted-foreground/35"
                      )}
                    >
                      {key === "ALL" ? "All" : key}
                    </button>
                  );
                })}
              </div>
            </div>

            {displayedManufacturers.length === 0 ? (
              renderEmptyState("manufacturers")
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {displayedManufacturers.map((mfg) => {
                  const indexChar = getManufacturerIndexKey(mfg.name);
                  return (
                    <button
                      key={mfg.id}
                      type="button"
                      onClick={() =>
                        openRfq({
                          description: `${mfg.name} (${mfg.specialty})`,
                          notes: `Authorized / key manufacturer sourcing inquiry: ${mfg.name} — ${mfg.specialty}`,
                        })
                      }
                      aria-label={`Request quote for ${mfg.name} products`}
                      className="group flex w-full cursor-pointer flex-col justify-between rounded-lg border border-border bg-card p-4 text-left shadow-xs transition-all hover:border-primary hover:bg-surface-subtle/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="font-display text-sm font-bold text-foreground transition-colors group-hover:text-primary">
                            {mfg.name}
                          </h3>
                          <p className="mt-1 text-xs leading-snug text-muted-foreground">
                            {mfg.specialty}
                          </p>
                        </div>
                        <span
                          aria-hidden="true"
                          className="flex size-7 shrink-0 items-center justify-center rounded-md border border-border bg-surface-subtle font-mono text-xs font-bold text-muted-foreground transition-colors group-hover:border-accent-sky/40 group-hover:bg-accent group-hover:text-accent-foreground"
                        >
                          {indexChar}
                        </span>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-2.5 text-xs font-semibold text-primary">
                        <span>Quote this line</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </TabsContent>

          {/* TAB 3: MILITARY SPECIFICATIONS (5 GROUPS / ALL 33 SPECS) */}
          <TabsContent
            value="mil-specs"
            forceMount
            className="space-y-6 data-[state=inactive]:hidden"
          >
            {/* Group Filter Pills */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="group"
                aria-label="Filter military specifications by group"
                className="flex flex-wrap items-center gap-1.5"
              >
                <button
                  type="button"
                  aria-pressed={selectedSpecGroup === "all"}
                  onClick={() => setSelectedSpecGroup("all")}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    selectedSpecGroup === "all"
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  )}
                >
                  <span>All Groups</span>
                  <span className="font-mono opacity-85 tabular-nums">
                    {totalSearchFilteredSpecs}
                  </span>
                </button>

                {MILITARY_SPEC_GROUPS.map((group) => {
                  const matchedGroup = searchFilteredSpecGroups.find(
                    (g) => g.id === group.id
                  );
                  const count = matchedGroup ? matchedGroup.specs.length : 0;
                  const isActive = selectedSpecGroup === group.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedSpecGroup(group.id)}
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                        isActive
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                      )}
                    >
                      <span>{group.category}</span>
                      <span className="font-mono opacity-85 tabular-nums">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                Showing {displayedSpecCount} of {TOTAL_MIL_SPECS} specifications
              </span>
            </div>

            {displayedSpecGroups.length === 0 ? (
              renderEmptyState("military specifications")
            ) : (
              <div className="space-y-6">
                {displayedSpecGroups.map((group) => (
                  <div
                    key={group.id}
                    className="overflow-hidden rounded-xl border border-border bg-card shadow-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-navy px-5 py-3.5 text-surface-navy-foreground">
                      <div className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="h-4 w-1 rounded-full bg-accent-sky"
                        />
                        <h3 className="font-display text-sm font-bold uppercase tracking-wider">
                          {group.category}
                        </h3>
                      </div>
                      <Badge
                        variant="navy"
                        className="font-mono text-xs tabular-nums"
                      >
                        {group.specs.length}{" "}
                        {group.specs.length === 1 ? "Spec" : "Specs"}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-2 md:divide-y-0">
                      {group.specs.map((spec) => (
                        <div
                          key={spec.code}
                          className="flex flex-col justify-between gap-3 border-border p-4 transition-colors hover:bg-surface-subtle/70 sm:flex-row sm:items-center md:border-b md:odd:border-r"
                        >
                          <div className="min-w-0 flex-1 space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="inline-flex items-center rounded-md border border-accent-sky/30 bg-accent px-2.5 py-0.5 font-mono text-xs font-bold tracking-tight text-accent-foreground">
                                {spec.code}
                              </span>
                            </div>
                            <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                              {spec.summary}
                            </p>
                          </div>

                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              openRfq({
                                partNumber: spec.code,
                                description: `${group.category} — ${spec.summary}`,
                                notes: `MIL-SPEC quote request (${group.category}): ${spec.code}`,
                              })
                            }
                            aria-label={`Add ${spec.code} to quote`}
                            className="shrink-0 self-start border-primary/30 text-primary hover:border-primary hover:bg-primary hover:text-primary-foreground sm:self-center"
                          >
                            <Plus aria-hidden="true" className="size-3.5" />
                            Add to Quote
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* TAB 4: VALUE ADDED SERVICES (ALL 6) */}
          <TabsContent
            value="services"
            forceMount
            className="space-y-6 data-[state=inactive]:hidden"
          >
            {/* Editorial Overview Strip */}
            <div className="grid grid-cols-1 gap-6 rounded-xl border border-border bg-surface-navy p-6 text-surface-navy-foreground lg:grid-cols-12 lg:items-center lg:p-8">
              <div className="space-y-2 lg:col-span-8">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  <Wrench aria-hidden="true" className="size-3.5" />
                  Aerospace Fulfillment &amp; Custom Processing
                </div>
                <h3 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                  Built to Integrate Directly Into Your Production Line
                </h3>
                <p className="text-sm leading-relaxed text-surface-navy-foreground/80">
                  Beyond stocking authorized military and commercial components,
                  ECED Inc. delivers turnkey wire preparation, bonded inventory
                  programs, kitting, and accredited third-party lab testing —
                  backed by full AS9120B lot traceability.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() =>
                    openRfq({
                      description: "Custom Value-Added Fulfillment Program",
                      notes:
                        "Interested in discussing ECED Value-Added Services (Cutting & Marking, JIT, Kanban, Kitting, Respooling, or Testing).",
                    })
                  }
                >
                  <Sparkles aria-hidden="true" />
                  Discuss a Custom Program
                </Button>
              </div>
            </div>

            {displayedServices.length === 0 ? (
              renderEmptyState("value added services")
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {displayedServices.map((service, idx) => {
                  const Icon = SERVICE_ICONS[service.id] ?? Wrench;
                  const stepNumber = String(idx + 1).padStart(2, "0");
                  return (
                    <Card
                      key={service.id}
                      className="group flex flex-col justify-between overflow-hidden transition-all hover:border-primary/50 hover:shadow-md"
                    >
                      <CardHeader className="pb-4">
                        <div className="mb-3 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="flex size-10 items-center justify-center rounded-lg border border-accent-sky/30 bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                              <Icon aria-hidden="true" className="size-5" />
                            </div>
                            <Badge variant="secondary" className="font-mono">
                              {service.shortLabel}
                            </Badge>
                          </div>
                          <span
                            aria-hidden="true"
                            className="font-mono text-xs font-semibold text-muted-foreground"
                          >
                            VAS-{stepNumber}
                          </span>
                        </div>
                        <CardTitle className="text-lg">
                          {service.name}
                        </CardTitle>
                        <CardDescription className="mt-1.5 text-sm leading-relaxed">
                          {service.description}
                        </CardDescription>
                      </CardHeader>

                      <Separator />

                      <CardFooter className="justify-between bg-surface-subtle/50 px-6 py-3.5">
                        <span className="text-xs font-medium text-muted-foreground">
                          Full AS9120B traceability included
                        </span>
                        <Button
                          type="button"
                          variant="link"
                          size="sm"
                          onClick={() =>
                            openRfq({
                              description: `Value-Added Service: ${service.name}`,
                              notes: `${service.name} (${service.shortLabel}) inquiry — ${service.description}`,
                            })
                          }
                          aria-label={`Request quote for ${service.name}`}
                          className="h-auto p-0 text-xs font-semibold"
                        >
                          Request Service Quote
                          <ArrowUpRight aria-hidden="true" className="size-3.5" />
                        </Button>
                      </CardFooter>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>
            </>
          )}
        </Tabs>
      </div>
    </section>
  );
}
