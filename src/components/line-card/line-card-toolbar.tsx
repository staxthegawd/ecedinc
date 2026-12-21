"use client";

import Link from "next/link";
import { ArrowLeft, FileText, Printer } from "lucide-react";
import { useRfq } from "@/components/rfq/rfq-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function LineCardToolbar() {
  const { openRfq, pendingPartCount } = useRfq();

  return (
    <div className="sticky top-0 z-30 border-b border-border bg-background print:hidden">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <Button asChild variant="ghost" size="sm">
            <Link href="/">
              <ArrowLeft aria-hidden="true" />
              Back to Website
            </Link>
          </Button>
          <Badge variant="accent" className="hidden font-mono sm:inline-flex">
            1-Page US Letter · Ready to Print or Save as PDF
          </Badge>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              openRfq({
                notes: "Quote request initiated from ECED Inc. Official Line Card.",
              })
            }
          >
            <FileText aria-hidden="true" />
            Request a Quote
            {pendingPartCount > 0 && (
              <Badge variant="default" className="ml-1 font-mono">
                {pendingPartCount}
              </Badge>
            )}
          </Button>

          <Button
            type="button"
            variant="default"
            size="sm"
            onClick={() => window.print()}
          >
            <Printer aria-hidden="true" />
            Print / Save 1-Page PDF
          </Button>
        </div>
      </div>
    </div>
  );
}
