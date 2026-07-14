import { Reveal } from "@/components/motion/reveal";

/**
 * Animated tech-stack marquee. These are the real technologies we build with
 * (honest — not fabricated client logos). Swap in real client logos later by
 * dropping SVGs into /public/logos and mapping them here.
 */
const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Vue",
  "React Native",
  "Flutter",
  "PostgreSQL",
  "GraphQL",
  "AWS",
  "Docker",
  "Kubernetes",
  "Terraform",
  "Tailwind CSS",
];

export function LogoCloud() {
  // Duplicate once for a seamless -50% loop.
  const items = [...stack, ...stack];

  return (
    <section className="border-y border-border bg-card/40 py-12">
      <div className="container-lc">
        <Reveal>
          <p className="text-center text-sm font-medium uppercase tracking-widest text-muted-foreground">
            The modern stack we design, build, and ship on
          </p>
        </Reveal>
      </div>

      <div className="marquee-mask relative mt-8 flex overflow-hidden">
        <div className="marquee-track flex shrink-0 items-center gap-4 pr-4">
          {items.map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
            >
              <span className="size-1.5 rounded-full bg-gradient-to-br from-brand-bright to-brand-indigo" />
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
