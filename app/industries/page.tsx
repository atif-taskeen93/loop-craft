import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { industries } from "@/lib/content";
import { unsplash } from "@/lib/images";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Software for healthcare, fintech, logistics, e-commerce, SaaS, education, real estate, and insurance — built for the constraints of regulated, high-stakes domains.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries we serve"
        title="We start where the constraints are hardest"
        description="Regulation, security, uptime, and scale aren't edge cases in these sectors — they're the requirement. Here's how we approach each."
      >
        <ul className="flex flex-wrap justify-center gap-2">
          {industries.map((i) => (
            <li key={i.slug}>
              <a
                href={`#${i.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
              >
                {i.name}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="container-lc py-16 sm:py-24">
        <div className="flex flex-col gap-16 sm:gap-24">
          {industries.map((industry, idx) => {
            const Icon = industry.icon;
            const reversed = idx % 2 === 1;
            return (
              <Reveal
                as="section"
                key={industry.slug}
                id={industry.slug}
                className="scroll-mt-24"
              >
                <div
                  className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${
                    reversed ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  {/* Image */}
                  <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-border shadow-xl">
                    <Image
                      src={unsplash(industry.image, 800)}
                      alt={`${industry.name} software built by Loop Craft`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute left-5 top-5 inline-flex size-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white backdrop-blur">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Copy */}
                  <div>
                    <span className="eyebrow">{industry.name}</span>
                    <h2 className="mt-4 font-heading text-2xl font-semibold text-foreground sm:text-3xl">
                      {industry.summary}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                      {industry.description}
                    </p>
                    <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {industry.focusAreas.map((area) => (
                        <li key={area} className="flex items-start gap-2.5">
                          <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-bright/25 to-brand-indigo/25 text-brand ring-1 ring-inset ring-brand/20">
                            <Check className="size-3" aria-hidden="true" />
                          </span>
                          <span className="text-sm text-foreground/90">{area}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-strong"
                    >
                      Discuss a {industry.name.toLowerCase()} project
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <CtaBanner
        title="Working in a regulated or complex domain?"
        description="We're comfortable where compliance, security, and scale are non-negotiable. Tell us what you're up against."
      />
    </>
  );
}
