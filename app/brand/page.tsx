import type { Metadata } from "next";
import { LogoMark, Wordmark, Logo, type LogoVariant } from "@/components/brand/logo";

export const metadata: Metadata = {
  title: "Brand & Logo Concepts",
  description: "Loop Craft logo concept directions and color palette.",
  robots: { index: false, follow: false },
};

const concepts: {
  variant: LogoVariant;
  name: string;
  idea: string;
}[] = [
  {
    variant: "loop",
    name: "Concept A — Continuous Loop",
    idea: "A ribbon that loops back on itself — the build → measure → learn iteration loop. Reads as motion and craft. Recommended: distinctive and on-theme.",
  },
  {
    variant: "interlock",
    name: "Concept B — Interlock",
    idea: "Two interlocking rounded squares — precision, systems fitting together, engineering rigor. Very crisp at favicon size.",
  },
  {
    variant: "monogram",
    name: "Concept C — LC Monogram",
    idea: "A clean 'LC' lettermark in a tile. The safest, most literal direction; great when the wordmark isn't visible (app icon, avatar).",
  },
];

const palette = [
  { name: "Navy (Primary)", value: "#0F172A", token: "--primary" },
  { name: "Brand Blue (CTA)", value: "#0369A1", token: "--brand" },
  { name: "Bright Blue (Accent)", value: "#0EA5E9", token: "--brand-bright" },
  { name: "Strong Blue (Hover)", value: "#075985", token: "--brand-strong" },
  { name: "Soft Blue (Chips)", value: "#E0F2FE", token: "--brand-soft" },
  { name: "Background", value: "#F8FAFC", token: "--background" },
  { name: "Slate 600 (Muted)", value: "#475569", token: "--muted-foreground" },
  { name: "Border", value: "#E2E8F0", token: "--border" },
];

export default function BrandPage() {
  return (
    <div className="container-lc py-16 sm:py-20">
      <header className="max-w-2xl">
        <span className="eyebrow">Brand review</span>
        <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight">
          Logo concepts
        </h1>
        <p className="mt-4 text-muted-foreground">
          Three original directions for the Loop Craft mark. Each is a clean,
          editable SVG component and works from favicon size up to the hero.
          Pick one and I&apos;ll set it as the app-wide default.
        </p>
      </header>

      {/* Concepts */}
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {concepts.map((c) => (
          <div
            key={c.variant}
            className="flex flex-col rounded-2xl border border-border bg-card p-6"
          >
            <h2 className="font-heading text-lg font-semibold">{c.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {c.idea}
            </p>

            {/* Light preview */}
            <div className="mt-6 flex items-center justify-center gap-4 rounded-xl border border-border bg-background p-8">
              <LogoMark variant={c.variant} className="size-16" uid={`light-${c.variant}`} />
              <Logo variant={c.variant} uid={`lightlockup-${c.variant}`} />
            </div>

            {/* Dark preview (force .dark tokens) */}
            <div className="dark mt-3 flex items-center justify-center gap-4 rounded-xl border border-border bg-background p-8">
              <LogoMark variant={c.variant} className="size-16" uid={`dark-${c.variant}`} />
              <Logo variant={c.variant} uid={`darklockup-${c.variant}`} />
            </div>

            {/* Favicon-scale row */}
            <div className="mt-3 flex items-center gap-3 rounded-xl border border-border bg-background p-4">
              <LogoMark variant={c.variant} className="size-4" uid={`fav16-${c.variant}`} />
              <LogoMark variant={c.variant} className="size-6" uid={`fav24-${c.variant}`} />
              <LogoMark variant={c.variant} className="size-8" uid={`fav32-${c.variant}`} />
              <span className="ml-2 text-xs text-muted-foreground">
                16 / 24 / 32 px
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Wordmark-only direction */}
      <div className="mt-6 rounded-2xl border border-border bg-card p-8">
        <h2 className="font-heading text-lg font-semibold">
          Wordmark-only option
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Any concept can also run as a text-only wordmark (Poppins), useful in
          dense headers or email signatures.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-8">
          <Wordmark className="text-2xl" />
          <Wordmark className="text-3xl" />
          <Wordmark className="text-4xl" />
        </div>
      </div>

      {/* Palette */}
      <div className="mt-6 rounded-2xl border border-border bg-card p-8">
        <h2 className="font-heading text-lg font-semibold">
          Color palette — &ldquo;Trust &amp; Authority&rdquo;
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Professional navy anchored by a confident blue CTA. High-contrast,
          WCAG-AA throughout, with a full dark-mode variant.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {palette.map((p) => (
            <div key={p.token} className="rounded-xl border border-border">
              <div
                className="h-16 rounded-t-xl"
                style={{ backgroundColor: p.value }}
              />
              <div className="p-3">
                <p className="text-xs font-semibold text-foreground">{p.name}</p>
                <p className="font-mono text-xs text-muted-foreground">
                  {p.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
