// components/CaseStudyCard.tsx
// Case study teaser per Build Spec §6: sector tag + outcome headline + 1 metric.
// Whole card is one link. No analytics event is defined for it in Addendum §2.

import Link from "next/link";

interface CaseStudyCardProps {
  sector: string;
  headline: string;
  metric: { value: string; label: string };
  href: string;
}

export default function CaseStudyCard({
  sector,
  headline,
  metric,
  href,
}: CaseStudyCardProps) {
  return (
    <Link
      href={href}
      className="group flex min-h-[44px] flex-col gap-4 rounded-lg border border-neutral-300 bg-white p-6 shadow-card transition-colors duration-200 hover:border-brand-500"
    >
      <span className="w-fit rounded-lg bg-brand-50 px-3 py-1 text-eyebrow uppercase text-brand-600">
        {sector}
      </span>
      <h3 className="min-w-0 text-h3 font-semibold text-neutral-900">
        {headline}
      </h3>
      <p className="flex min-w-0 flex-col gap-1">
        <span className="text-h2 font-semibold text-brand-600">
          {metric.value}
        </span>
        <span className="text-small text-neutral-600">{metric.label}</span>
      </p>
      <span className="mt-auto text-small font-semibold text-brand-600 group-hover:text-brand-700">
        Read the case study <span aria-hidden="true">&rarr;</span>
      </span>
    </Link>
  );
}
