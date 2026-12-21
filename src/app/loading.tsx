import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header Skeleton */}
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 rounded-full" />
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-3 w-28" />
            </div>
          </div>
          <div className="hidden items-center gap-6 md:flex">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-10 w-36 rounded-md" />
          </div>
        </div>
      </header>

      {/* Hero Skeleton */}
      <section className="bg-surface-navy py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <Skeleton className="h-6 w-64 bg-surface-navy-foreground/15" />
            <Skeleton className="h-12 w-full bg-surface-navy-foreground/15" />
            <Skeleton className="h-12 w-4/5 bg-surface-navy-foreground/15" />
            <Skeleton className="h-6 w-2/3 bg-surface-navy-foreground/10" />
            <div className="flex gap-4 pt-4">
              <Skeleton className="h-12 w-44 bg-surface-navy-foreground/20" />
              <Skeleton className="h-12 w-40 bg-surface-navy-foreground/10" />
            </div>
          </div>
        </div>
      </section>

      {/* Content Grid Skeleton */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-center gap-3">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <Skeleton className="h-56 w-full rounded-lg" />
          <Skeleton className="h-56 w-full rounded-lg" />
          <Skeleton className="h-56 w-full rounded-lg" />
        </div>
      </section>
    </div>
  );
}
