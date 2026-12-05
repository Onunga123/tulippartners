// components/CTASection.tsx
// Reusable bottom-of-page CTA section per Build Spec §6 and PRD §7.
// One page = one primary CTA; secondary CTA is always a lighter-weight text link.

"use client";

import PrimaryCTA from "@/components/PrimaryCTA";
import { track, ANALYTICS_EVENTS } from "@/lib/analytics";

interface CTASectionProps {
  heading?: string;
  subheading?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondary?: { label: string; href: string } | null;
}

export default function CTASection({
  heading = "Book a free 90-minute executive briefing",
  subheading = "No pitch, no jargon. Walk away with a clear view of where AI genuinely pays off for your organisation.",
  primaryLabel = "Book a Free Briefing",
  primaryHref = "/contact",
  secondary = {
    label: "Try the 3-minute AI readiness assessment",
    href: "/ai-readiness-assessment",
  },
}: CTASectionProps) {
  const handleSecondaryClick = () => {
    track(ANALYTICS_EVENTS.CTA_CLICK, {
      cta_location: "cta_section_secondary",
      cta_label: secondary?.label,
    });
  };

  return (
    <section className="w-full bg-neutral-100">
      <div className="max-w-content mx-auto px-gutter py-section-sm text-center flex flex-col items-center gap-4">
        <h2 className="text-h2 font-semibold text-neutral-900">{heading}</h2>
        {subheading && (
          <p className="text-small text-neutral-600 max-w-prose">{subheading}</p>
        )}
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center mt-2">
          <PrimaryCTA
            label={primaryLabel}
            href={primaryHref}
            ctaLocation="cta_section"
          />
          {secondary && (
            <a
              href={secondary.href}
              onClick={handleSecondaryClick}
              className="text-small font-semibold text-brand-600 hover:text-brand-700"
            >
              {secondary.label}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
