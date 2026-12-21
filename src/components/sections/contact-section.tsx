"use client";

import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRfq } from "@/components/rfq/rfq-provider";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { COMPANY_INFO, KEY_CONTACTS, type ContactEntry } from "@/data/eced";

const LEADERSHIP_DISPLAY_ORDER = [
  "joann-cunningham",
  "norm-cunningham",
  "helene-garneau",
  "dolores-depalma",
  "matt-cunningham",
] as const;

export function ContactSection() {
  const { openRfq } = useRfq();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const mainOffice = KEY_CONTACTS.find((contact) => contact.isMainOffice);

  const teamContacts: ContactEntry[] = LEADERSHIP_DISPLAY_ORDER.map((id) =>
    KEY_CONTACTS.find((contact) => contact.id === id)
  ).filter((contact): contact is ContactEntry => Boolean(contact));

  for (const contact of KEY_CONTACTS) {
    if (
      !contact.isMainOffice &&
      !teamContacts.some((entry) => entry.id === contact.id)
    ) {
      teamContacts.push(contact);
    }
  }

  const handleCopyEmail = async (id: string, name: string, email: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const helper = document.createElement("textarea");
        helper.value = email;
        helper.setAttribute("readonly", "");
        helper.className = "sr-only";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
      }

      setCopiedId(id);
      setLiveAnnouncement(`Copied ${email} for ${name} to clipboard.`);

      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = setTimeout(() => {
        setCopiedId(null);
      }, 2200);
    } catch {
      setLiveAnnouncement(
        `Unable to copy ${email}. Use the email link directly.`
      );
    }
  };

  return (
    <section
      id="contacts"
      aria-labelledby="contacts-heading"
      className="bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Accessible Live Announcement for Copy-Email Feedback */}
        <div role="status" aria-live="polite" className="sr-only">
          {liveAnnouncement}
        </div>

        {/* Clean Minimal Section Header */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            CONTACT US
          </p>
          <h2
            id="contacts-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl"
          >
            Contact Our Sales Team
          </h2>
          <p className="mt-3 text-base leading-relaxed text-balance text-muted-foreground">
            Reach our Brodheadsville, PA office or get in touch with our team
            directly by phone or email.
          </p>
        </div>

        {/* Unified Architectural Split Frame: Equal-Height Navy HQ (4 cols) + Crisp Directory (8 cols) */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:grid lg:grid-cols-12">
          {/* Left Panel: Main Office HQ */}
          <div className="flex flex-col justify-between bg-surface-navy p-7 text-surface-navy-foreground sm:p-8 lg:col-span-4">
            <div className="space-y-6">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                  MAIN OFFICE &middot; EST. {COMPANY_INFO.foundedYear}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-surface-navy-foreground">
                  {mainOffice?.name ?? "Main Office"}
                </h3>
                <p className="mt-1 text-sm text-surface-navy-foreground/75">
                  {mainOffice?.title ?? COMPANY_INFO.location}
                </p>
              </div>

              <Separator className="bg-surface-navy-foreground/15" />

              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-accent-sky"
                  aria-hidden="true"
                />
                <address className="not-italic text-sm leading-relaxed text-surface-navy-foreground/90">
                  {(
                    mainOffice?.addressLines ?? [
                      COMPANY_INFO.address.street,
                      `${COMPANY_INFO.address.city}, ${COMPANY_INFO.address.state} ${COMPANY_INFO.address.zip}`,
                      COMPANY_INFO.address.country,
                    ]
                  ).map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              {/* Primary Phone & Email */}
              <div className="space-y-2.5 text-sm">
                <a
                  href={mainOffice?.phoneHref ?? COMPANY_INFO.phoneHref}
                  className="flex items-center gap-3 rounded-md py-1 font-mono font-medium text-surface-navy-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky"
                >
                  <Phone
                    className="size-4 shrink-0 text-accent-sky"
                    aria-hidden="true"
                  />
                  <span>{mainOffice?.phone ?? COMPANY_INFO.phone}</span>
                </a>

                <div className="flex items-center justify-between gap-2">
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="flex min-w-0 items-center gap-3 rounded-md py-1 font-medium text-surface-navy-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky"
                  >
                    <Mail
                      className="size-4 shrink-0 text-accent-sky"
                      aria-hidden="true"
                    />
                    <span className="truncate">
                      {mainOffice?.email ?? COMPANY_INFO.email}
                    </span>
                  </a>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() =>
                      handleCopyEmail(
                        mainOffice?.id ?? "main-office",
                        mainOffice?.name ?? "Main Office",
                        mainOffice?.email ?? COMPANY_INFO.email
                      )
                    }
                    aria-label={`Copy ${mainOffice?.email ?? COMPANY_INFO.email} email address`}
                    className="size-8 shrink-0 text-surface-navy-foreground/75 hover:bg-surface-navy-foreground/10 hover:text-surface-navy-foreground"
                  >
                    {copiedId === (mainOffice?.id ?? "main-office") ? (
                      <Check
                        className="size-4 text-accent"
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy className="size-3.5" aria-hidden="true" />
                    )}
                  </Button>
                </div>
              </div>
            </div>

            {/* Single Authoritative CTA Footer */}
            <div className="mt-8 space-y-3 border-t border-surface-navy-foreground/15 pt-6">
              <Button
                type="button"
                size="lg"
                onClick={() => openRfq()}
                className="w-full"
              >
                <FileText className="size-4" aria-hidden="true" />
                <span>Request a Quote</span>
              </Button>
              <div className="flex items-center justify-between gap-2 pt-1 text-xs">
                <span className="font-mono text-surface-navy-foreground/65">
                  AS9120B &middot; ISO 9001:2015
                </span>
                <Link
                  href="/line-card"
                  className="inline-flex items-center gap-1 font-semibold text-accent transition-colors hover:text-surface-navy-foreground focus-visible:rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky"
                >
                  <span>1-Page Line Card</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Panel: Clean Architectural Team Directory */}
          <div className="flex flex-col lg:col-span-8">
            <div className="flex items-center justify-between border-b border-border bg-surface-subtle px-6 py-3.5 sm:px-8">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Sales Contacts
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {teamContacts.length} Contacts
              </span>
            </div>

            <ul className="flex flex-1 flex-col divide-y divide-border">
              {teamContacts.map((contact) => {
                const isCopied = copiedId === contact.id;
                return (
                  <li
                    key={contact.id}
                    className="group flex flex-1 flex-col justify-center px-6 py-5 transition-colors hover:bg-surface-subtle/60 sm:px-8"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-center sm:gap-4">
                      {/* Name & Role */}
                      <div className="min-w-0 sm:col-span-5">
                        <h3 className="font-display text-base font-bold tracking-tight text-foreground">
                          {contact.name}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-primary">
                          {contact.title}
                        </p>
                      </div>

                      {/* Direct Phone */}
                      <div className="sm:col-span-3">
                        {contact.phone && contact.phoneHref && (
                          <a
                            href={contact.phoneHref}
                            className="inline-flex items-center gap-2 rounded-md py-0.5 font-mono text-sm text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <Phone
                              className="size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                              aria-hidden="true"
                            />
                            <span className="whitespace-nowrap">
                              {contact.phone}
                            </span>
                          </a>
                        )}
                      </div>

                      {/* Direct Email + Subtle Copy Icon */}
                      <div className="flex items-center justify-between gap-2 sm:col-span-4 sm:justify-end">
                        {contact.email && (
                          <>
                            <a
                              href={`mailto:${contact.email}`}
                              className="inline-flex min-w-0 items-center gap-2 rounded-md py-0.5 text-sm text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              <Mail
                                className="size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                                aria-hidden="true"
                              />
                              <span className="truncate">{contact.email}</span>
                            </a>

                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() =>
                                handleCopyEmail(
                                  contact.id,
                                  contact.name,
                                  contact.email!
                                )
                              }
                              aria-label={`Copy email address for ${contact.name}`}
                              title={
                                isCopied
                                  ? "Copied!"
                                  : `Copy ${contact.email}`
                              }
                              className="size-8 shrink-0 text-muted-foreground hover:bg-accent hover:text-primary"
                            >
                              {isCopied ? (
                                <Check
                                  className="size-4 text-success"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Copy className="size-3.5" aria-hidden="true" />
                              )}
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
