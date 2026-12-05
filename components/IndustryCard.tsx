// components/IndustryCard.tsx
// Sector card per Build Spec §4.13: sector name, one line, link to detail page.
// Used on /industries and home.

import Link from "next/link";

interface IndustryCardProps {
  name: string;
  description: string;
  href: string;
}

export default function IndustryCard({
  name,
  description,
  href,
}: IndustryCardProps) {
  return (
    <Link
      href={href}
      className="group flex min-h-[44px] flex-col gap-3 rounded-lg border border-neutral-300 bg-white p-6 shadow-card transition-colors duration-200 hover:border-brand-500"
    >
      <h3 className="min-w-0 text-h3 font-semibold text-neutral-900">{name}</h3>
      <p className="min-w-0 text-small text-neutral-600">{description}</p>
      <span className="mt-auto text-small font-semibold text-brand-600 group-hover:text-brand-700">
        Explore <span aria-hidden="true">&rarr;</span>
      </span>
    </Link>
  );
}
