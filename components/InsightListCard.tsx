import Link from "next/link";

interface InsightListCardProps {
  title: string;
  description: string;
  pillar: string;
  publishedAt: string; // YYYY-MM-DD
  dateLabel: string; // already formatted, e.g. "5 January 2026"
  href: string;
}

/** Listing card for /insights: pillar, title, description, date. */
export default function InsightListCard({
  title,
  description,
  pillar,
  publishedAt,
  dateLabel,
  href,
}: InsightListCardProps) {
  return (
    <Link
      href={href}
      className="group flex min-h-[44px] flex-col gap-3 rounded-lg border border-neutral-300 bg-white p-6 shadow-card transition-colors duration-200 hover:border-brand-500"
    >
      <span className="w-fit rounded-lg bg-brand-50 px-3 py-1 text-eyebrow uppercase text-brand-600">
        {pillar}
      </span>
      <h2 className="min-w-0 text-h3 font-semibold text-neutral-900 group-hover:text-brand-700">
        {title}
      </h2>
      <p className="text-body text-neutral-600">{description}</p>
      <time dateTime={publishedAt} className="mt-auto text-small text-neutral-600">
        {dateLabel}
      </time>
    </Link>
  );
}
