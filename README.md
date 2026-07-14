# Loop Craft — Company Website

Marketing site for Loop Craft, a custom software services company (frontend,
backend, and mobile applications for healthcare, fintech, e-commerce, and
logistics).

Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**,
**shadcn/ui** primitives, and **Framer Motion**.

## Getting started

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (default http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

## Design system — premium / cinematic

A navy foundation with a blue→cyan→indigo brand gradient, glassmorphism, real
HD imagery, and tasteful Framer Motion (aurora, parallax, marquee, stagger).
High-contrast, WCAG-AA, full dark mode.

- **Palette:** navy foundation + brand gradient (`--brand` `#0369A1`,
  `--brand-bright` cyan, `--brand-indigo`). Dark mode is near-black navy.
- **Type:** Sora (display headings) + Inter (body).
- **Tokens & utilities:** in [`app/globals.css`](app/globals.css) — brand
  tokens exposed as `bg-brand`, `text-brand`, `bg-brand-soft`, plus helpers
  `.glass`, `.text-gradient`, `.card-hover`, `.marquee-track`, `.btn-brand`.
- **Imagery:** real HD photos via [`lib/images.ts`](lib/images.ts) (Unsplash);
  `images.unsplash.com` is whitelisted in `next.config.ts`.

Review the palette and logo concepts at **`/brand`** while running.

> **Dev note:** after editing `globals.css`, if styles look half-applied,
> `rm -rf .next` and restart — a manual dev restart can serve a stale
> Tailwind stylesheet.

## Logo

Original SVG logo in [`components/brand/logo.tsx`](components/brand/logo.tsx),
with three interchangeable mark concepts:

- `loop` — continuous ribbon loop (iteration loop). **Current default.**
- `interlock` — two interlocking rounded squares (precision/craft).
- `monogram` — "LC" lettermark.

To switch the app-wide mark, change the `variant` on `<Logo />` /
`<LogoMark />` in the header, footer, and hero (or expose it via `site.ts`).
The favicon lives at [`app/icon.svg`](app/icon.svg) — update it to match your
chosen concept.

## Project structure

```
app/
  layout.tsx          # root layout: fonts, metadata/OG, theme provider, header/footer
  page.tsx            # Home page (composed from sections/)
  brand/page.tsx      # Logo & palette review page (noindex)
  sitemap.ts          # SEO sitemap
  robots.ts           # robots rules
  icon.svg            # favicon (brand mark)
  globals.css         # design tokens + base styles + utilities
components/
  brand/logo.tsx      # logo mark, wordmark, lockup
  layout/             # site-header, site-footer
  sections/           # hero, services, industries, why-us, process,
                      # logo-cloud, testimonials, cta-banner, section-heading
  motion/reveal.tsx   # Framer Motion scroll-reveal helpers (reduced-motion aware)
  theme-provider.tsx  # next-themes wrapper
  theme-toggle.tsx    # light/dark toggle
  ui/                 # shadcn/ui primitives
lib/
  site.ts             # name, url, contact, navigation (edit these first)
  content.ts          # services, industries, differentiators, process copy
  utils.ts            # cn() helper
```

Most copy is data-driven — edit [`lib/content.ts`](lib/content.ts) and
[`lib/site.ts`](lib/site.ts) rather than the JSX.

## Content placeholders to fill in

The site intentionally ships **no fabricated** clients, testimonials, metrics,
or taglines. Search the codebase for these markers and replace them:

- `[TAGLINE — TO BE ADDED]` — hero tagline (`components/sections/hero.tsx`)
- `[CLIENT LOGO]` — logo cloud (`components/sections/logo-cloud.tsx`); drop real
  SVGs into `public/logos/`
- `[TESTIMONIAL — TO BE ADDED]` / `[CLIENT NAME]` — testimonials
- `[ADD ...]` contact details — `lib/site.ts`

## Accessibility & SEO

- Semantic landmarks, skip-link, keyboard-navigable, visible focus rings.
- WCAG-AA color contrast in both themes; `prefers-reduced-motion` respected.
- Per-route metadata + Open Graph/Twitter tags, `sitemap.xml`, `robots.txt`.

## Notes on components

shadcn/ui is initialized with the **base-nova** style (Base UI primitives, not
Radix). Add more with `npx shadcn@latest add <component>`.

> **21st.dev:** the 21st.dev registry requires an authenticated API key to pull
> components (`/r/*` returns "Authentication required"), so its components could
> not be installed in this environment. The header, hero, services grid,
> testimonials, logo cloud, CTA banner, and footer are built as custom sections
> in the chosen design system and are drop-in replaceable. Provide a 21st.dev
> API key to swap in specific registry components.
