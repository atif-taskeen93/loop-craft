/**
 * Global site configuration — single source of truth for name, URLs,
 * navigation, and contact details. Update these in one place.
 */
export const siteConfig = {
  name: "Loop Craft",
  // TODO: replace with the real production domain before launch.
  url: "https://loopcraft.dev",
  description:
    "Loop Craft builds custom frontend, backend, and mobile applications for companies in healthcare, fintech, e-commerce, and logistics.",
  contact: {
    // [ADD REAL CONTACT DETAILS] — placeholders below.
    email: "hello@loopcraft.dev",
    phone: "[ADD PHONE NUMBER]",
    location: "[ADD LOCATION]",
  },
  social: {
    // [ADD REAL SOCIAL LINKS]
    linkedin: "#",
    github: "#",
    x: "#",
  },
} as const;

export type NavItem = {
  label: string;
  href: string;
};

export const mainNav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
