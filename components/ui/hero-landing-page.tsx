"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { images, unsplash } from "@/lib/images";
import { LogoMark } from "@/components/brand/logo";

/**
 * Cinematic dark hero (adapted from the provided 21st.dev "TuringLanding"
 * component). The original relied on an external S3 test video; we use a
 * dimmed HD image + animated aurora/grid instead (reliable + no external
 * asset), and Loop Craft copy with honest, non-fabricated stats.
 */

const stats = [
  { value: "8+", label: "Industries we build for" },
  { value: "6", label: "Services, end to end" },
  { value: "100%", label: "Code ownership on handover" },
];

export function HeroLanding() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
  };
  const item = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#05070f] text-white">
      {/* Background: dim HD image + gradient washes + animated aurora + grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Image
          src={unsplash(images.heroDark, 1920)}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#05070f] via-[#05070f]/85 to-[#05070f]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05070f] via-transparent to-[#05070f]/70" />
        <div className="absolute inset-0 grid-bg opacity-[0.35] [mask-image:radial-gradient(90%_80%_at_30%_40%,#000,transparent)]" />
        <div className="absolute -left-40 top-1/4 size-[40rem] rounded-full bg-[#0084ff]/25 blur-[150px] animate-aurora" />
        <div className="absolute -right-32 top-0 size-[34rem] rounded-full bg-brand-indigo/20 blur-[150px] animate-aurora [animation-delay:-8s]" />
      </div>

      {/* Content */}
      <div className="container-lc relative z-[2] py-24">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl">
          <motion.div variants={item} className="mb-8 flex items-center gap-2.5">
            <LogoMark className="size-9" uid="hero" animated />
            <span className="font-heading text-lg font-bold tracking-tight">
              Loop<span className="text-gradient">Craft</span>
            </span>
            <span className="ml-1 text-xs font-medium uppercase tracking-widest text-white/45">
              [TAGLINE — TO BE ADDED]
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-heading text-5xl font-light leading-[1.05] tracking-[-0.02em] sm:text-6xl xl:text-7xl"
          >
            Ship the software your{" "}
            <span className="font-semibold text-gradient">roadmap</span>
            <br className="hidden sm:block" /> keeps promising.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-xl text-lg leading-relaxed text-white/70"
          >
            We design and build custom frontend, backend, and mobile
            applications for teams in healthcare, fintech, logistics, e-commerce,
            and beyond — with senior engineers who own the outcome from first
            call to launch.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 rounded-md bg-[#0084ff] px-7 py-3.5 text-base font-medium text-white transition-all duration-200 hover:translate-x-0.5 hover:bg-[#0066cc]"
            >
              Start a project
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/services"
              className="px-4 py-3.5 text-base font-medium text-white/70 transition-colors hover:text-white"
            >
              Explore services
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.dl
            variants={item}
            className="mt-16 flex flex-wrap gap-x-14 gap-y-8 border-t border-white/10 pt-10"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-heading text-4xl font-light leading-none sm:text-5xl">
                  {s.value}
                </dt>
                <dd className="mt-2.5 text-sm text-white/60">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </div>
    </section>
  );
}

// Alias so the provided demo (`import { TuringLanding }`) keeps working.
export { HeroLanding as TuringLanding };
