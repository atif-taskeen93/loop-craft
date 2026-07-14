import type { LucideIcon } from "lucide-react";
import {
  Layout,
  Server,
  Smartphone,
  Cloud,
  PenTool,
  TestTube,
  HeartPulse,
  Landmark,
  Truck,
  ShoppingBag,
  Rocket as RocketIcon,
  GraduationCap,
  Building2,
  Umbrella,
  UserCheck,
  ShieldCheck,
  Eye,
  Code2,
  Search,
  Rocket,
  LifeBuoy,
} from "lucide-react";
import { images } from "@/lib/images";

/* ------------------------------------------------------------------ *
 * SERVICES
 * Specific, outcome-oriented descriptions — no "we deliver excellence".
 * ------------------------------------------------------------------ */
export type Service = {
  slug: string;
  title: string;
  icon: LucideIcon;
  tagline: string;
  description: string;
  capabilities: string[];
  stack: string[];
};

export const services: Service[] = [
  {
    slug: "frontend",
    title: "Frontend Development",
    icon: Layout,
    tagline: "Interfaces that load fast and feel effortless.",
    description:
      "We build web frontends that stay fast as they grow — measured against Core Web Vitals, not vibes. Accessible by default (WCAG 2.2 AA), typed end to end, and structured so your team can keep shipping after we hand off.",
    capabilities: [
      "Design-system and component-library builds",
      "Performance budgets, Core Web Vitals & bundle optimization",
      "WCAG 2.2 AA accessibility and keyboard support",
      "SSR / SSG / streaming with modern React frameworks",
    ],
    stack: ["React", "Next.js", "Vue", "TypeScript", "Tailwind CSS"],
  },
  {
    slug: "backend",
    title: "Backend Development",
    icon: Server,
    tagline: "APIs and data layers that hold up under load.",
    description:
      "We design APIs and services that stay predictable as traffic and data grow. Clear contracts, sensible data models, observability from day one, and infrastructure you can reason about — so scaling is a config change, not a rewrite.",
    capabilities: [
      "REST & GraphQL API design with versioning",
      "Relational and NoSQL data modeling & migrations",
      "Cloud infrastructure, containers & CI/CD pipelines",
      "Caching, queues & horizontal scaling strategies",
    ],
    stack: ["Node.js", "Python", "PostgreSQL", "Redis", "AWS", "Docker"],
  },
  {
    slug: "mobile",
    title: "Mobile App Development",
    icon: Smartphone,
    tagline: "One codebase, native-quality on both platforms.",
    description:
      "We ship iOS and Android apps that feel native — smooth navigation, offline support, and push notifications — from a single maintainable codebase. We handle the parts teams underestimate: store review, release pipelines, and crash monitoring.",
    capabilities: [
      "Cross-platform apps with React Native & Flutter",
      "Native modules when performance demands it",
      "Offline-first sync and secure local storage",
      "App Store / Play Store submission & release automation",
    ],
    stack: ["React Native", "Flutter", "Swift", "Kotlin", "Expo"],
  },
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    icon: Cloud,
    tagline: "Ship confidently, recover quickly.",
    description:
      "We set up the pipelines, infrastructure-as-code, and monitoring that let your team deploy multiple times a day without holding their breath. Reproducible environments, automated rollbacks, and cost visibility built in.",
    capabilities: [
      "Infrastructure-as-code (Terraform) & environment parity",
      "CI/CD pipelines with automated testing & rollbacks",
      "Observability: logging, metrics, tracing & alerting",
      "Cloud cost review and right-sizing",
    ],
    stack: ["AWS", "GCP", "Terraform", "Kubernetes", "GitHub Actions"],
  },
  {
    slug: "product-design",
    title: "UI/UX Product Design",
    icon: PenTool,
    tagline: "Design that engineers can actually build.",
    description:
      "Our designers work in the same room as our engineers, so what you approve is what you ship. We map the real user flows, prototype the risky parts early, and deliver a design system — not just static screens.",
    capabilities: [
      "User flows, wireframes & interactive prototypes",
      "Design systems and reusable component libraries",
      "Usability testing and accessibility reviews",
      "Design-to-code handoff engineers don't fight",
    ],
    stack: ["Figma", "Design tokens", "Storybook"],
  },
  {
    slug: "qa-testing",
    title: "QA & Test Automation",
    icon: TestTube,
    tagline: "Confidence that survives the next release.",
    description:
      "We build the automated test coverage that lets you refactor and release without fear — unit, integration, and end-to-end — plus the manual testing judgment that catches what scripts miss.",
    capabilities: [
      "Automated unit, integration & E2E test suites",
      "CI-gated regression and visual testing",
      "Manual exploratory & accessibility testing",
      "Test strategy for legacy and greenfield codebases",
    ],
    stack: ["Playwright", "Vitest", "Jest", "Cypress"],
  },
];

/* ------------------------------------------------------------------ *
 * INDUSTRIES
 * Credible, problem-first paragraphs — not buzzword soup.
 * ------------------------------------------------------------------ */
export type Industry = {
  slug: string;
  name: string;
  icon: LucideIcon;
  summary: string;
  description: string;
  focusAreas: string[];
  image: string;
};

export const industries: Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare",
    icon: HeartPulse,
    summary: "Patient-facing tools and integrations that respect PHI.",
    description:
      "Healthcare software fails when it ignores the messy reality of clinical workflows and regulation. We build patient portals, telemedicine, and scheduling tools with HIPAA-aware architecture — access controls, audit trails, and encryption handled from the start — and we integrate with the EHR and HL7/FHIR systems you already run instead of asking you to rip them out.",
    focusAreas: [
      "Patient portals & telemedicine",
      "EHR / HL7 / FHIR integrations",
      "HIPAA-aware architecture & audit logging",
      "Appointment scheduling & intake",
    ],
    image: images.healthcare,
  },
  {
    slug: "fintech",
    name: "Fintech",
    icon: Landmark,
    summary: "Money-movement software where correctness is non-negotiable.",
    description:
      "In fintech, a rounding error or a security gap isn't a bug — it's a liability. We build payment flows, dashboards, and back-office tools with idempotent transactions, strong audit trails, and defense-in-depth security. We design with compliance requirements (PCI DSS, SOC 2, KYC/AML) in mind so audits find controls already in place.",
    focusAreas: [
      "Payments, ledgers & reconciliation",
      "Analytics & reporting dashboards",
      "PCI DSS / SOC 2-aware security",
      "KYC / AML and fraud-signal integration",
    ],
    image: images.fintech,
  },
  {
    slug: "logistics",
    name: "Logistics",
    icon: Truck,
    summary: "Real-time visibility across fleets and shipments.",
    description:
      "Logistics teams drown in data that arrives too late to act on. We build real-time tracking, fleet management, and operations dashboards that turn GPS pings and scans into decisions — route changes, ETA updates, exception alerts. Built to handle high-volume event streams and stay usable on a warehouse tablet or a driver's phone.",
    focusAreas: [
      "Real-time shipment & asset tracking",
      "Fleet management & route optimization",
      "Operations & dispatch dashboards",
      "High-volume event & telemetry pipelines",
    ],
    image: images.logistics,
  },
  {
    slug: "ecommerce",
    name: "E-commerce & Retail",
    icon: ShoppingBag,
    summary: "Storefronts that convert and survive peak traffic.",
    description:
      "E-commerce lives and dies on page speed and checkout reliability. We build fast storefronts, frictionless checkout, and inventory systems that stay accurate across channels — and don't fall over on your biggest sales day. Headless platform or custom marketplace, we optimize the path from landing to paid.",
    focusAreas: [
      "Headless & custom storefronts",
      "Checkout, payments & subscriptions",
      "Inventory, catalog & order management",
      "Multi-vendor marketplaces",
    ],
    image: images.ecommerce,
  },
  {
    slug: "saas",
    name: "SaaS & Startups",
    icon: RocketIcon,
    summary: "MVP to scale, without rebuilding halfway.",
    description:
      "Startups don't fail from too little code — they fail from the wrong code shipped too slowly. We help founders get a credible MVP in front of users fast, then evolve it into a multi-tenant SaaS with billing, roles, analytics, and the architecture to scale when traction comes.",
    focusAreas: [
      "MVP & product-market-fit builds",
      "Multi-tenant architecture & billing",
      "Usage analytics & admin tooling",
      "Scalable cloud infrastructure",
    ],
    image: images.saas,
  },
  {
    slug: "edtech",
    name: "Education (EdTech)",
    icon: GraduationCap,
    summary: "Learning platforms that hold up at exam-day scale.",
    description:
      "EdTech has to stay fast and reliable when thousands of learners log in at once, and accessible for every one of them. We build learning platforms, assessment tools, and student portals with content delivery, progress tracking, and accessibility baked in — not bolted on before an audit.",
    focusAreas: [
      "Learning management & course delivery",
      "Assessments, grading & proctoring",
      "Student & cohort dashboards",
      "WCAG accessibility compliance",
    ],
    image: images.edtech,
  },
  {
    slug: "proptech",
    name: "Real Estate (PropTech)",
    icon: Building2,
    summary: "Listings, tenants, and portfolios in one place.",
    description:
      "Property teams juggle listings, leases, tenants, and portfolios across spreadsheets and disconnected tools. We build property management platforms, listing portals, and tenant apps that unify the workflow — with maps, documents, payments, and reporting that owners and renters both actually use.",
    focusAreas: [
      "Listing portals & property search",
      "Tenant & lease management apps",
      "Payments, documents & e-signing",
      "Portfolio analytics & reporting",
    ],
    image: images.proptech,
  },
  {
    slug: "insurtech",
    name: "Insurance (InsurTech)",
    icon: Umbrella,
    summary: "Quote-to-claim flows that reduce manual work.",
    description:
      "Insurance runs on forms, rules, and audit trails. We build quoting engines, policy-admin tools, and claims portals that turn slow manual processes into guided digital flows — with the rules engines, integrations, and compliance-grade record-keeping the business and its regulators expect.",
    focusAreas: [
      "Quoting & underwriting engines",
      "Policy administration portals",
      "Claims intake & processing",
      "Rules engines & compliance logging",
    ],
    image: images.insurtech,
  },
];

/* ------------------------------------------------------------------ *
 * DIFFERENTIATORS
 * NOTE: these are positioning claims — review/edit to match reality.
 * ------------------------------------------------------------------ */
export type Differentiator = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const differentiators: Differentiator[] = [
  {
    title: "Senior engineers who own the outcome",
    description:
      "You work directly with senior engineers who take responsibility for architecture and delivery — not a rotating cast handed off to juniors after the sales call.",
    icon: UserCheck,
  },
  {
    title: "Built for regulated, high-stakes domains",
    description:
      "Security and compliance aren't an afterthought. We've built for healthcare and fintech, so audit trails, access control, and data protection are part of the design from day one.",
    icon: ShieldCheck,
  },
  {
    title: "Transparent delivery, no black box",
    description:
      "Weekly demos, a shared roadmap, and direct access to the people writing the code. You always know what's shipping this week and what's next.",
    icon: Eye,
  },
  {
    title: "Code you own and can maintain",
    description:
      "Clean, documented, and tested code with a full handover. No proprietary lock-in — your team can pick it up the day we finish.",
    icon: Code2,
  },
];

/* ------------------------------------------------------------------ *
 * PROCESS
 * ------------------------------------------------------------------ */
export type ProcessStep = {
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We dig into your goals, users, and constraints — then scope the work into a plan with clear milestones and honest trade-offs.",
    icon: Search,
  },
  {
    step: "02",
    title: "Design",
    description:
      "We map the real user flows and prototype the risky parts early, so decisions are made on working screens, not assumptions.",
    icon: PenTool,
  },
  {
    step: "03",
    title: "Build",
    description:
      "We ship in short iterations with weekly demos. You see working software throughout — not a big reveal at the end.",
    icon: Code2,
  },
  {
    step: "04",
    title: "Launch",
    description:
      "We handle release pipelines, monitoring, and the go-live checklist so your launch is a calm event, not a fire drill.",
    icon: Rocket,
  },
  {
    step: "05",
    title: "Support",
    description:
      "We stay on for the parts that matter after launch — monitoring, iteration, and a clean handover to your team when you're ready.",
    icon: LifeBuoy,
  },
];

/* ------------------------------------------------------------------ *
 * CONTACT FORM — budget ranges
 * ------------------------------------------------------------------ */
export const budgetRanges: string[] = [
  "Under $25k",
  "$25k – $50k",
  "$50k – $100k",
  "$100k – $250k",
  "$250k+",
  "Not sure yet",
];
