import { differentiators } from "@/lib/content";
import { SectionHeading } from "@/components/sections/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

export function WhyChooseUs() {
  return (
    <section id="why-us" className="container-lc py-20 sm:py-28">
      <SectionHeading
        align="left"
        eyebrow="Why Loop Craft"
        title="A senior engineering partner, not a vendor"
        description="You get a team that treats your product like its own — accountable for decisions, transparent about trade-offs, and focused on what actually ships."
        className="max-w-3xl"
      />

      <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2">
        {differentiators.map((item) => {
          const Icon = item.icon;
          return (
            <RevealItem key={item.title}>
              <div className="flex h-full gap-4 rounded-2xl border border-border bg-card p-6 card-hover">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-bright/20 to-brand-indigo/20 text-brand ring-1 ring-inset ring-brand/20">
                  <Icon className="size-5.5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </section>
  );
}
