import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/content";
import { SectionHeading } from "@/components/sections/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function ServicesOverview() {
  return (
    <section id="services" className="container-lc py-20 sm:py-28">
      <SectionHeading
        eyebrow="What we do"
        title="Full-stack delivery, one accountable team"
        description="From a single screen to an entire platform, we cover the whole build — and stay responsible for how it performs in production."
      />

      {/* Bento: first two cards are wide, the rest fill a 4-up row */}
      <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, i) => {
          const Icon = service.icon;
          const wide = i < 2;
          return (
            <RevealItem
              key={service.slug}
              className={cn(wide && "sm:col-span-2")}
            >
              <Link
                href={`/services#${service.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-6 card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {/* gradient wash on hover */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 -top-24 h-40 bg-[radial-gradient(50%_80%_at_50%_100%,color-mix(in_oklab,var(--brand-bright)_22%,transparent),transparent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="relative flex items-center justify-between">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-bright/20 to-brand-indigo/20 text-brand ring-1 ring-inset ring-brand/20 transition-colors group-hover:from-brand-bright group-hover:to-brand-indigo group-hover:text-white">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <ArrowUpRight className="size-5 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                </div>
                <h3 className="relative mt-5 font-heading text-lg font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="relative mt-1 text-sm font-medium text-brand">
                  {service.tagline}
                </p>
                <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
                  {wide
                    ? service.description
                    : `${service.description.split(". ")[0]}.`}
                </p>
                {wide && (
                  <ul className="relative mt-4 flex flex-wrap gap-2">
                    {service.stack.slice(0, 5).map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}
              </Link>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </section>
  );
}
