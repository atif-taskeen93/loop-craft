import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { industries } from "@/lib/content";
import { unsplash } from "@/lib/images";
import { SectionHeading } from "@/components/sections/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

export function IndustriesSection() {
  // Feature six on the home page; the full set lives on /industries.
  const featured = industries.slice(0, 6);

  return (
    <section id="industries" className="border-y border-border bg-card/40">
      <div className="container-lc py-20 sm:py-28">
        <SectionHeading
          eyebrow="Industries we serve"
          title="Domain context, not just code"
          description="We build across regulated and operationally complex sectors — starting with the constraints your competitors' developers learn the hard way."
        />

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((industry) => {
            const Icon = industry.icon;
            return (
              <RevealItem key={industry.slug}>
                <Link
                  href={`/industries#${industry.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={unsplash(industry.image, 640)}
                      alt={`${industry.name} software built by Loop Craft`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                    <span className="absolute left-4 top-4 inline-flex size-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white backdrop-blur">
                      <Icon className="size-5.5" aria-hidden="true" />
                    </span>
                    <h3 className="absolute bottom-4 left-4 right-10 font-heading text-xl font-semibold text-white">
                      {industry.name}
                    </h3>
                    <ArrowUpRight className="absolute bottom-4 right-4 size-5 text-white/80 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-sm font-medium text-brand">
                      {industry.summary}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {industry.focusAreas.slice(0, 2).map((area) => (
                        <li
                          key={area}
                          className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground"
                        >
                          {area}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <div className="mt-10 flex justify-center">
          <Link href="/industries" className="btn-ghost h-11 px-6">
            View all {industries.length} industries
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
