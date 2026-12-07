// components/Hero.tsx
// Home hero per Build Spec §4.1: H1 + subhead + one PrimaryCTA + trust line.
// H1 wording per PRD Appendix A; the remainder of the positioning statement is the subhead.
// The registration number is added to the trust line once B8 is delivered.
// Service pages reuse this hero and pass trustLine="" to omit the trust line.

import PrimaryCTA from "@/components/PrimaryCTA";

interface HeroProps {
  heading?: string;
  subheading?: string;
  trustLine?: string;
  primaryLabel?: string;
  primaryHref?: string;
}

export default function Hero({
  heading = "We turn AI ambition into working systems",
  subheading = "Strategy, skills, implementation and governance for Kenyan organisations.",
  trustLine = "Advising SMEs, NGOs and public institutions",
  primaryLabel = "Book a Free Briefing",
  primaryHref = "/contact",
}: HeroProps) {
  return (
    <section className="w-full">
      <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col items-center gap-6 text-center">
        <h1 className="max-w-prose text-display font-semibold text-neutral-900">
          {heading}
        </h1>
        <p className="max-w-prose text-body text-neutral-600">{subheading}</p>
        <PrimaryCTA
          label={primaryLabel}
          href={primaryHref}
          ctaLocation="hero"
        />
        {trustLine && (
          <p className="text-small text-neutral-600">{trustLine}</p>
        )}
      </div>
    </section>
  );
}
