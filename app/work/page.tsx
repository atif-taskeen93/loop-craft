import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBanner } from "@/components/sections/cta-banner";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { industries } from "@/lib/content";
import { unsplash } from "@/lib/images";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected Loop Craft case studies across healthcare, fintech, and logistics.",
};

/**
 * Case studies use real industry imagery + honest "in progress" framing —
 * no fabricated project names, clients, or metrics. Replace each card with a
 * real, approved case study when ready.
 */
export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Case studies, in progress"
        description="We're preparing detailed, honest case studies — the problem, what we built, and the measurable outcome. Real projects only; nothing invented."
      />

      <div className="container-lc py-16 sm:py-24">
        <RevealGroup className="grid gap-6 md:grid-cols-3">
          {industries.map((industry) => {
            const Icon = industry.icon;
            return (
              <RevealItem key={industry.slug}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card card-hover">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={unsplash(industry.image, 700)}
                      alt={`${industry.name} project by Loop Craft`}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                      <Clock className="size-3" aria-hidden="true" />
                      Case study coming soon
                    </span>
                    <div className="absolute bottom-4 left-4 flex items-center gap-2">
                      <Icon className="size-4.5 text-brand-bright" aria-hidden="true" />
                      <h2 className="font-heading text-lg font-semibold text-white">
                        {industry.name}
                      </h2>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {industry.summary} We&apos;re writing up a recent{" "}
                      {industry.name.toLowerCase()} engagement with the problem,
                      approach, and outcome.
                    </p>
                    <Link
                      href="/contact"
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-strong"
                    >
                      Ask for relevant references
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </article>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>

      <CtaBanner
        title="Your project could be the next case study."
        description="Let's talk about what you're building and whether we're the right team to build it with you."
      />
    </>
  );
}
