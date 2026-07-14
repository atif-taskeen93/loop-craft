import { processSteps } from "@/lib/content";
import { SectionHeading } from "@/components/sections/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-y border-border bg-card/50"
    >
      <div className="container-lc py-20 sm:py-28">
        <SectionHeading
          eyebrow="How we work"
          title="A process built for momentum"
          description="Five stages, no surprises. You see working software early and often, and you always know what's happening this week."
        />

        <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step, i) => {
            const Icon = step.icon;
            return (
              <RevealItem key={step.step} className="h-full">
                <div className="relative flex h-full flex-col rounded-2xl border border-border bg-card p-6">
                  {/* connector line on large screens */}
                  {i < processSteps.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute -right-2.5 top-11 hidden h-px w-5 bg-border lg:block"
                    />
                  )}
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-bright/20 to-brand-indigo/20 text-brand ring-1 ring-inset ring-brand/20">
                      <Icon className="size-5.5" aria-hidden="true" />
                    </span>
                    <span className="font-heading text-2xl font-bold text-transparent [-webkit-text-stroke:1px_var(--brand)] opacity-30">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-base font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
