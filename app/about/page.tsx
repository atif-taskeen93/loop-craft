import type { Metadata } from "next";
import Image from "next/image";
import { Compass, Handshake, ShieldCheck, Sparkles, UserCheck, Eye, Code2, GitBranch } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { ProcessSection } from "@/components/sections/process-section";
import { CtaBanner } from "@/components/sections/cta-banner";
import { SectionHeading } from "@/components/sections/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { images, unsplash } from "@/lib/images";

export const metadata: Metadata = {
  title: "About",
  description:
    "Loop Craft is a custom software team that partners with companies in healthcare, fintech, and logistics to design, build, and ship software that lasts.",
};

const principles = [
  {
    icon: Compass,
    title: "We scope for reality, not the sales call",
    description:
      "We'd rather tell you a feature will take longer than promise a date we can't hit. Honest estimates and clear trade-offs are the whole relationship.",
  },
  {
    icon: ShieldCheck,
    title: "Security and quality are defaults",
    description:
      "Access control, audit trails, tests, and observability aren't line items you pay extra for — they're how we build by default.",
  },
  {
    icon: Handshake,
    title: "We optimize for your independence",
    description:
      "Success is you not needing us. We write code your team can own and document it so the handover is boring — in the best way.",
  },
  {
    icon: Sparkles,
    title: "Senior judgment, applied",
    description:
      "The hard part of software is deciding what not to build. You get people who've made those calls before and will make them with you.",
  },
];

// Honest, qualitative — no fabricated numbers.
const capabilities = [
  { icon: UserCheck, label: "Senior-only engineering team" },
  { icon: ShieldCheck, label: "Security & compliance-first" },
  { icon: Eye, label: "Weekly demos, shared roadmap" },
  { icon: Code2, label: "Clean, documented, tested code" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Loop Craft"
        title="A senior engineering team that ships"
        description="We build custom frontend, backend, and mobile applications for companies in healthcare, fintech, and logistics — and we stay accountable for how they run."
      />

      {/* Story + image */}
      <section className="container-lc py-16 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border shadow-xl">
              <Image
                src={unsplash(images.team, 900)}
                alt="The Loop Craft team collaborating"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-heading text-2xl font-semibold sm:text-3xl">
              Why we exist
            </h2>
            <div className="mt-5 space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                Too many teams have been burned by software work that looked
                fine in a demo and fell apart in production — handed off to
                juniors after the pitch, delivered as a black box, or built
                without any thought for the compliance and scale realities of
                the industry it serves.
              </p>
              <p>
                Loop Craft exists to be the opposite of that. We&apos;re a team
                of senior engineers and designers who take a small number of
                projects seriously — scoping them honestly, building them in the
                open, and staying responsible for the result. We work best with
                teams in regulated, operationally complex domains where getting
                it right actually matters.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {capabilities.map((c) => {
                const Icon = c.icon;
                return (
                  <div
                    key={c.label}
                    className="flex items-center gap-3 rounded-xl border border-border bg-card p-3"
                  >
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-bright/20 to-brand-indigo/20 text-brand ring-1 ring-inset ring-brand/20">
                      <Icon className="size-4.5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {c.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Principles */}
      <section className="border-y border-border bg-card/40">
        <div className="container-lc py-16 sm:py-24">
          <SectionHeading
            align="left"
            eyebrow="What we believe"
            title="Principles we actually work by"
            description="Not wall art — these are the rules we use to make day-to-day decisions on your project."
            className="max-w-3xl"
          />
          <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2">
            {principles.map((p) => {
              const Icon = p.icon;
              return (
                <RevealItem key={p.title}>
                  <div className="flex h-full gap-4 rounded-2xl border border-border bg-card p-6 card-hover">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-bright/20 to-brand-indigo/20 text-brand ring-1 ring-inset ring-brand/20">
                      <Icon className="size-5.5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-foreground">
                        {p.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {p.description}
                      </p>
                    </div>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>

          <Reveal className="mt-8">
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <GitBranch className="size-4 text-brand" aria-hidden="true" />
              Loop Craft&apos;s founding story, team, and location —{" "}
              <span className="font-medium text-foreground">
                add your real details in{" "}
                <code className="font-mono text-xs">app/about/page.tsx</code>.
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      <WhyChooseUs />
      <ProcessSection />
      <CtaBanner />
    </>
  );
}
