/**
 * Curated, verified HD imagery (Unsplash CDN). All IDs return 200.
 * `unsplash()` builds a sized, auto-formatted URL for next/image.
 */
export function unsplash(id: string, w = 1400): string {
  return `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;
}

export const images = {
  // Hero / abstract tech
  heroDark: "photo-1620712943543-bcc4688e7485",
  heroNetwork: "photo-1451187580459-43490279c0fa",

  // Industries
  healthcare: "photo-1516549655169-df83a0774514",
  fintech: "photo-1642790551116-18e150f248e3",
  logistics: "photo-1586528116311-ad8dd3c8310d",
  ecommerce: "photo-1556742049-0cfed4f6a45d",
  saas: "photo-1551288049-bebda4e38f71",
  edtech: "photo-1503676260728-1c00da094a0b",
  proptech: "photo-1497366216548-37526070297c",
  insurtech: "photo-1454165804606-c3d57bc86b40",

  // Team / about
  team: "photo-1600880292203-757bb62b4baf",
  teamAlt: "photo-1522071820081-009f0129c71c",
} as const;
