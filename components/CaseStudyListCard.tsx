import Link from "next/link";
import type { CaseResult } from "@/lib/content";

interface CaseStudyListCardProps {
  title: string;
  clientDescriptor: string;
  sector: string;
  results: CaseResult[];
  href: string;
}

const MAX_METRICS = 3;

/** Listing card for /case-studies: sector, outcome headline, client, headline results. */
export default function CaseStudyListCard({
  title,
  clientDescriptor,
  sector,
  results,
  href,
}: CaseStudyListCardProps) {
  const headlineResults = results.slice(0, MAX_METRICS);

  return (
    <Link
      href={href}
      className="group flex min-h-[44px] flex-col gap-4 rounded-lg border border-neutral-300 bg-white p-6 shadow-card transition-colors duration-200 hover:border-brand-500"
    >
      <span className="w-fit rounded-lg bg-brand-50 px-3 py-1 text-eyebrow uppercase text-brand-600">
        {sector}
      </span>
      <h2 className="min-w-0 text-h3 font-semibold text-neutral-900">{title}</h2>
      <p className="text-small text-neutral-600">{clientDescriptor}</p>
      <dl className="grid gap-4 sm:grid-cols-2">
        {headlineResults.map((result) => (
          <div key={result.label} className="flex min-w-0 flex-col-reverse gap-1">
            <dt className="text-small text-neutral-600">{result.label}</dt>
            <dd className="text-h2 font-semibold text-brand-600">{result.value}</dd>
          </div>
        ))}
      </dl>
      <span className="mt-auto text-small font-semibold text-brand-600 group-hover:text-brand-700">
        Read the case study <span aria-hidden="true">{"\u2192"}</span>
      </span>
    </Link>
  );
}
