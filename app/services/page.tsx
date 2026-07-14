import type { Metadata } from "next";
import { Check } from "lucide-react";
import { services } from "@/lib/content";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Frontend, backend, mobile, cloud/DevOps, product design, and QA — full-stack software delivery from one accountable senior team.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything it takes to ship — under one team"
        description="Pick a single capability or hand us the whole build. Either way, senior engineers stay accountable for how it performs in production."
      />

      <div className="container-lc py-16 sm:py-24">
        <div className="flex flex-col gap-16 sm:gap-24">
          {services.map((service, i) => {
            const Icon = service.icon;
            const reversed = i % 2 === 1;
            return (
              <Reveal
                as="section"
                key={service.slug}
                id={service.slug}
                className="scroll-mt-24"
              >
                <div
                  className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${
                    reversed ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  {/* Copy */}
                  <div>
                    <span className="inline-flex size-12 items-center justify-center rounded-xl bg-brand-soft text-brand-soft-foreground">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <h2 className="mt-5 font-heading text-2xl font-semibold text-foreground sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-base font-medium text-brand">
                      {service.tagline}
                    </p>
                    <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {service.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Capabilities card */}
                  <div className="rounded-2xl border border-border bg-card p-7">
                    <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                      What we deliver
                    </h3>
                    <ul className="mt-5 space-y-4">
                      {service.capabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-3">
                          <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-soft-foreground">
                            <Check className="size-3.5" aria-hidden="true" />
                          </span>
                          <span className="text-sm leading-relaxed text-foreground/90">
                            {cap}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <CtaBanner
        title="Not sure which of these you need?"
        description="Tell us the problem, not the spec. We'll help you figure out the right scope — and whether we're the right team for it."
      />
    </>
  );
}
