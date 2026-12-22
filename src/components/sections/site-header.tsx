"use client";

import {
  FileText,
  Mail,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useRfq } from "@/components/rfq/rfq-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { COMPANY_INFO } from "@/data/eced";
import { cn } from "@/lib/utils";

interface HeaderNavItem {
  label: string;
  href: string;
  sectionId?: string;
  isRoute?: boolean;
}

const HEADER_NAV_ITEMS: readonly HeaderNavItem[] = [
  { label: "About", href: "/#company-background", sectionId: "company-background" },
  { label: "Certifications", href: "/#certifications", sectionId: "certifications" },
  { label: "Products & Specs", href: "/#products", sectionId: "products" },
  { label: "Quality", href: "/#quality-policy", sectionId: "quality-policy" },
  { label: "Line Card", href: "/line-card", isRoute: true },
  { label: "Contacts", href: "/#contacts", sectionId: "contacts" },
];

const OBSERVED_SECTION_IDS = HEADER_NAV_ITEMS.filter(
  (item): item is HeaderNavItem & { sectionId: string } => Boolean(item.sectionId)
).map((item) => item.sectionId);

export function SiteHeader() {
  const pathname = usePathname();
  const { openRfq, pendingPartCount } = useRfq();
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHomePage = pathname === "/";

  useEffect(() => {
    if (!isHomePage) {
      return;
    }

    const elements = OBSERVED_SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const intersectingIds = new Set<string>();
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;

    const pickActiveSection = () => {
      if (intersectingIds.size > 0) {
        // Pick the active section currently intersecting the top reading band in document order
        for (const id of OBSERVED_SECTION_IDS) {
          if (intersectingIds.has(id)) {
            setActiveSection((prev) => (prev === id ? prev : id));
            return;
          }
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            intersectingIds.add(entry.target.id);
          } else {
            intersectingIds.delete(entry.target.id);
          }
        }

        if (debounceTimer) {
          clearTimeout(debounceTimer);
        }
        debounceTimer = setTimeout(pickActiveSection, 50);
      },
      {
        rootMargin: "-25% 0px -65% 0px",
        threshold: 0,
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => {
      if (debounceTimer) {
        clearTimeout(debounceTimer);
      }
      observer.disconnect();
    };
  }, [isHomePage]);

  const getHref = (item: HeaderNavItem) => {
    if (item.isRoute) {
      return item.href;
    }
    return isHomePage && item.sectionId ? `#${item.sectionId}` : item.href;
  };

  const isItemActive = (item: HeaderNavItem) => {
    if (item.isRoute) {
      return pathname === item.href;
    }
    return isHomePage && activeSection === item.sectionId;
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 w-full border-b border-border bg-background shadow-xs print:hidden">
        {/* Top Aerospace Utility Strip */}
        <div className="hidden h-8 border-b border-surface-navy-foreground/10 bg-surface-navy text-surface-navy-foreground md:flex md:items-center">
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-5">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-mono text-surface-navy-foreground/90 transition-colors hover:text-accent focus-visible:rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky"
            >
              <Phone className="size-3.5 text-accent-sky" aria-hidden="true" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <span
              className="h-3 w-px bg-surface-navy-foreground/20"
              aria-hidden="true"
            />
            <a
              href={COMPANY_INFO.emailHref}
              className="inline-flex items-center gap-1.5 text-surface-navy-foreground/90 transition-colors hover:text-accent focus-visible:rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky"
            >
              <Mail className="size-3.5 text-accent-sky" aria-hidden="true" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-4 font-mono text-xs tracking-wide text-surface-navy-foreground/85">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck
                className="size-3.5 text-accent-sky"
                aria-hidden="true"
              />
              <span>AS9120B / ISO 9001:2015 Certified</span>
            </span>
            <span
              className="h-3 w-px bg-surface-navy-foreground/20"
              aria-hidden="true"
            />
            <span className="inline-flex items-center gap-1.5 text-accent">
              <Sparkles className="size-3" aria-hidden="true" />
              <span>WOSB Since {COMPANY_INFO.foundedYear}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Precision Navigation Bar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={`${COMPANY_INFO.name} — Back to top`}
          onClick={(e) => {
            if (isHomePage) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
              if (window.location.hash) {
                window.history.replaceState(null, "", "/");
              }
            }
          }}
          className="inline-flex shrink-0 items-center rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <Image
            src={COMPANY_INFO.logoPath}
            alt={COMPANY_INFO.name}
            width={220}
            height={58}
            priority
            className="h-10 w-auto object-contain sm:h-11"
          />
        </Link>

        {/* Desktop Anchor & Route Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {HEADER_NAV_ITEMS.map((item) => {
            const active = isItemActive(item);
            const href = getHref(item);
            const linkClassName = cn(
              "relative inline-flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              active
                ? "bg-accent/60 font-semibold text-primary"
                : "text-foreground/80 hover:bg-surface-subtle hover:text-primary"
            );

            if (item.isRoute) {
              return (
                <Link
                  key={item.label}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={linkClassName}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            }

            return (
              <a
                key={item.label}
                href={href}
                aria-current={active ? "location" : undefined}
                className={linkClassName}
              >
                <span>{item.label}</span>
                {active && (
                  <span
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Action CTA & Mobile Drawer Trigger */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            type="button"
            onClick={() => openRfq()}
            className="hidden sm:inline-flex"
          >
            <FileText className="size-4" aria-hidden="true" />
            <span>Request a Quote</span>
            {pendingPartCount > 0 && (
              <Badge
                variant="accent"
                className="ml-1 font-mono text-xs"
                aria-label={`${pendingPartCount} parts queued in quote`}
              >
                {pendingPartCount}
              </Badge>
            )}
          </Button>

          <Button
            type="button"
            size="sm"
            onClick={() => openRfq()}
            className="sm:hidden"
          >
            <span>RFQ</span>
            {pendingPartCount > 0 && (
              <Badge
                variant="accent"
                className="font-mono text-xs"
                aria-label={`${pendingPartCount} parts queued in quote`}
              >
                {pendingPartCount}
              </Badge>
            )}
          </Button>

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="lg:hidden"
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                <Menu className="size-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col">
              <SheetHeader>
                <SheetTitle className="flex items-center">
                  <Image
                    src={COMPANY_INFO.logoPath}
                    alt={COMPANY_INFO.name}
                    width={180}
                    height={48}
                    className="h-9 w-auto object-contain"
                  />
                </SheetTitle>
                <SheetDescription className="font-mono text-xs uppercase tracking-wider text-primary">
                  AS9120B / ISO 9001:2015 &middot; WOSB Since{" "}
                  {COMPANY_INFO.foundedYear}
                </SheetDescription>
              </SheetHeader>

              <Separator />

              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-1"
              >
                {HEADER_NAV_ITEMS.map((item) => {
                  const active = isItemActive(item);
                  const href = getHref(item);
                  const mobileLinkClassName = cn(
                    "flex items-center justify-between rounded-md px-3 py-2.5 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "bg-accent text-primary font-semibold"
                      : "text-foreground hover:bg-surface-subtle hover:text-primary"
                  );

                  if (item.isRoute) {
                    return (
                      <Link
                        key={item.label}
                        href={href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                        className={mobileLinkClassName}
                      >
                        <span>{item.label}</span>
                      </Link>
                    );
                  }

                  return (
                    <a
                      key={item.label}
                      href={href}
                      aria-current={active ? "location" : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={mobileLinkClassName}
                    >
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </nav>

              <Separator />

              <div className="flex flex-col gap-2.5 text-sm">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 rounded-md px-3 py-2 font-mono text-foreground transition-colors hover:bg-surface-subtle hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Phone className="size-4 text-primary" aria-hidden="true" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 rounded-md px-3 py-2 text-foreground transition-colors hover:bg-surface-subtle hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Mail className="size-4 text-primary" aria-hidden="true" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </div>

              <SheetFooter>
                <Button
                  type="button"
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openRfq();
                  }}
                >
                  <FileText className="size-4" aria-hidden="true" />
                  <span>Request a Quote</span>
                  {pendingPartCount > 0 && (
                    <Badge variant="accent" className="font-mono text-xs">
                      {pendingPartCount}
                    </Badge>
                  )}
                </Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      </header>
      <div
        aria-hidden="true"
        className="h-16 sm:h-20 md:h-28 print:hidden"
      />
    </>
  );
}
