import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

/**
 * Testimonials — STRUCTURE ONLY.
 * No fabricated quotes, names, or companies. Fill `testimonials` with real,
 * approved quotes when you have them; each placeholder maps 1:1 to the shape.
 */
type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

const testimonials: Testimonial[] = [
  {
    quote: "[TESTIMONIAL — TO BE ADDED]",
    name: "[CLIENT NAME]",
    role: "[ROLE, COMPANY]",
  },
  {
    quote: "[TESTIMONIAL — TO BE ADDED]",
    name: "[CLIENT NAME]",
    role: "[ROLE, COMPANY]",
  },
  {
    quote: "[TESTIMONIAL — TO BE ADDED]",
    name: "[CLIENT NAME]",
    role: "[ROLE, COMPANY]",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="container-lc py-20 sm:py-28">
      <SectionHeading
        eyebrow="Social proof"
        title="What clients say"
        description="Real, attributed quotes go here once projects wrap — we don't publish invented testimonials."
      />

      <RevealGroup className="mt-14 grid gap-5 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <RevealItem key={i}>
            <figure className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-7 card-hover">
              <span
                aria-hidden
                className="pointer-events-none absolute -right-4 -top-6 font-heading text-[7rem] leading-none text-brand/5"
              >
                &ldquo;
              </span>
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-bright/20 to-brand-indigo/20 text-brand ring-1 ring-inset ring-brand/20">
                <Quote className="size-5" aria-hidden="true" />
              </span>
              <blockquote className="relative mt-5 flex-1 text-base leading-relaxed text-foreground/90">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <span
                  className="size-10 rounded-full bg-gradient-to-br from-brand-bright/30 to-brand-indigo/30 ring-1 ring-inset ring-brand/20"
                  aria-hidden="true"
                />
                <span className="flex flex-col">
                  <span className="text-sm font-semibold text-foreground">
                    {t.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {t.role}
                  </span>
                </span>
              </figcaption>
            </figure>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
