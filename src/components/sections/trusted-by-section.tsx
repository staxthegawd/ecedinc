import Image from "next/image";
import { TRUSTED_CLIENTS } from "@/data/eced";
import { cn } from "@/lib/utils";

const CLIENT_LOGO_SCALE: Record<string, string> = {
  boeing: "h-14 sm:h-16 w-auto max-w-full",
  itt: "h-12 sm:h-14 w-auto max-w-full",
  "northrop-grumman": "h-10 sm:h-11 w-auto max-w-full",
  "lockheed-martin": "h-auto max-h-14 w-full",
  l3harris: "h-14 sm:h-16 w-auto max-w-full",
};

const CLIENT_BOX_PADDING: Record<string, string> = {
  "lockheed-martin": "px-3 py-3",
};

export function TrustedBySection() {
  return (
    <section
      id="trusted-by"
      aria-labelledby="trusted-by-heading"
      className="border-b border-border bg-surface-subtle py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              AEROSPACE &amp; DEFENSE HERITAGE
            </p>
            <h2
              id="trusted-by-heading"
              className="mt-1.5 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              Trusted By The Industry&apos;s Best
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-balance text-muted-foreground md:text-right">
            Partnering with leading aerospace and defense organizations
            worldwide.
          </p>
        </div>

        <ul
          aria-label="Aerospace and defense customers served by ECED Inc."
          className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
        >
          {TRUSTED_CLIENTS.map((client, index) => (
            <li
              key={client.id}
              className={cn(
                index === TRUSTED_CLIENTS.length - 1 &&
                  "col-span-2 sm:col-span-1"
              )}
            >
              <div
                className={cn(
                  "group flex h-24 items-center justify-center rounded-lg border border-border bg-background shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md",
                  CLIENT_BOX_PADDING[client.id] ?? "px-4 py-3"
                )}
              >
                <Image
                  src={client.logo}
                  alt={client.alt}
                  width={220}
                  height={80}
                  className={cn(
                    "object-contain opacity-95 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100",
                    CLIENT_LOGO_SCALE[client.id] ?? "max-h-12 w-auto max-w-full"
                  )}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
