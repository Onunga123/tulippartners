// components/CTASection.tsx
// Reusable bottom-of-page CTA section per Build Spec §6 and PRD §7.
// One page = one primary CTA; secondary CTA is always a lighter-weight text link.
// Optional WhatsApp link (showWhatsApp) per Build Spec §4.1 / §6; off by default.

"use client";

import PrimaryCTA from "@/components/PrimaryCTA";
import { track, ANALYTICS_EVENTS } from "@/lib/analytics";

interface CTASectionProps {
  heading?: string;
  subheading?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondary?: { label: string; href: string } | null;
  showWhatsApp?: boolean;
}

export default function CTASection({
  heading = "Book a free 90-minute executive briefing",
  subheading = "No sales pitch and no jargon. You will leave with a clear view of where AI genuinely pays off for your organisation.",
  primaryLabel = "Book a Free Briefing",
  primaryHref = "/contact",
  secondary = {
    label: "Try the 3-minute AI readiness assessment",
    href: "/ai-readiness-assessment",
  },
  showWhatsApp = false,
}: CTASectionProps) {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

  const handleSecondaryClick = () => {
    track(ANALYTICS_EVENTS.CTA_CLICK, {
      cta_location: "cta_section_secondary",
      cta_label: secondary?.label,
    });
  };

  const handleWhatsAppClick = () => {
    track(ANALYTICS_EVENTS.WHATSAPP_CLICK, { cta_location: "cta_section" });
  };

  return (
    <section className="on-dark w-full bg-brand-600">
      <div className="max-w-content mx-auto px-gutter py-section-sm text-center flex flex-col items-center gap-4">
        <h2 className="text-h2 font-semibold text-white">{heading}</h2>
        {subheading && (
          <p className="text-small text-brand-100 max-w-prose">{subheading}</p>
        )}
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center mt-2">
          <PrimaryCTA
            label={primaryLabel}
            href={primaryHref}
            ctaLocation="cta_section" variant="inverse"
          />
          {secondary && (
            <a
              href={secondary.href}
              onClick={handleSecondaryClick}
              className="inline-flex min-h-[44px] items-center text-small font-semibold text-white underline hover:text-brand-100"
            >
              {secondary.label}
            </a>
          )}
        </div>
        {showWhatsApp && whatsappNumber && (
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppClick}
            className="inline-flex min-h-[44px] items-center text-small font-semibold text-white underline hover:text-brand-100"
          >
            Or message us on WhatsApp: +{whatsappNumber}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </div>
    </section>
  );
}
