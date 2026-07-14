import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock, MessageSquare } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { ContactForm } from "@/components/sections/contact-form";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell Loop Craft about your project. We'll come back with a clear plan, honest trade-offs, and a realistic timeline.",
};

const details = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: siteConfig.contact.phone,
  },
  {
    icon: MapPin,
    label: "Location",
    value: siteConfig.contact.location,
  },
  {
    icon: Clock,
    label: "Response time",
    value: "Within one business day",
  },
];

const expectations = [
  "A real engineer reads your message — not a bot or an SDR.",
  "We reply with clarifying questions and honest next steps.",
  "If we're not the right fit, we'll tell you (and often point you somewhere better).",
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what you're building"
        description="Share as much or as little as you have. We'll come back with a clear plan, honest trade-offs, and a realistic timeline — no obligation."
      />

      <div className="container-lc py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
          {/* Left: details */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-xl font-semibold text-foreground">
              What happens next
            </h2>
            <ul className="mt-5 space-y-4">
              {expectations.map((text) => (
                <li key={text} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-soft-foreground">
                    <MessageSquare className="size-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-relaxed text-muted-foreground">
                    {text}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {details.map((d) => {
                const Icon = d.icon;
                return (
                  <div key={d.label} className="flex items-center gap-3">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-card text-brand">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs text-muted-foreground">
                        {d.label}
                      </dt>
                      <dd className="text-sm font-medium text-foreground">
                        {d.href ? (
                          <a href={d.href} className="hover:text-brand">
                            {d.value}
                          </a>
                        ) : (
                          d.value
                        )}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </div>
    </>
  );
}
