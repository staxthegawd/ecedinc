"use client";

import { AlertTriangle, Phone, RotateCcw } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("ECED application error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-subtle px-4 py-16">
      <Card className="w-full max-w-lg border-t-4 border-t-primary shadow-md">
        <CardHeader className="items-center text-center">
          <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <AlertTriangle className="size-6" aria-hidden="true" />
          </div>
          <CardTitle className="text-2xl">Something went wrong</CardTitle>
          <CardDescription>
            We encountered an unexpected error loading East Coast Electronics &amp; Data.
            Please retry or reach our sales team directly.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-center">
          <div className="rounded-md border border-border bg-surface-subtle px-4 py-3 text-xs text-muted-foreground">
            <span className="font-mono">
              ECED Main Office: 570-992-1111 &middot; joann@ecedinc.com
            </span>
          </div>
          {error.digest ? (
            <p className="font-mono text-xs text-muted-foreground">
              Reference ID: {error.digest}
            </p>
          ) : null}
        </CardContent>
        <CardFooter className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button type="button" onClick={() => reset()} className="w-full sm:w-auto">
            <RotateCcw className="size-4" aria-hidden="true" />
            Try Again
          </Button>
          <Button variant="outline" asChild className="w-full sm:w-auto">
            <a href="tel:5709921111">
              <Phone className="size-4" aria-hidden="true" />
              Call 570-992-1111
            </a>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
