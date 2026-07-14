import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

type CtaBannerProps = {
  title?: string;
  description?: string;
};

export function CtaBanner({
  title = "Have a project in mind? Let's scope it.",
  description = "Tell us what you're building. We'll come back with a clear plan, honest trade-offs, and a realistic timeline — no obligation.",
}: CtaBannerProps) {
  return (
    <section className="container-lc py-20 sm:py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-brand/25 bg-[#0b1120] px-6 py-14 text-center shadow-xl sm:px-16 sm:py-20">
          {/* decorative brand glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_0%,color-mix(in_oklab,var(--brand-bright)_35%,transparent),transparent_70%)] opacity-70"
          />
          <div className="relative mx-auto flex max-w-2xl flex-col items-center">
            <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {description}
            </p>
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
              <Link href="/contact" className="btn-brand h-12 px-6 text-base">
                Book a call
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/work"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-white/20 bg-white/5 px-6 text-base font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                See our work
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
