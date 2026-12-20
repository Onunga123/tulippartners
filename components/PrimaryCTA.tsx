// components/PrimaryCTA.tsx
// Single reusable CTA button per Build Spec §6.
// Used on every page. The label, destination and location are passed as props for analytics.

"use client";

import Link from "next/link";
import { track, ANALYTICS_EVENTS } from "@/lib/analytics";

interface PrimaryCTAProps {
  label: string;
  href: string;
  ctaLocation: string; // e.g. "hero", "cta_section", "nav", "result_page"
  variant?: "primary" | "secondary" | "inverse";
}

export default function PrimaryCTA({
  label,
  href,
  ctaLocation,
  variant = "primary",
}: PrimaryCTAProps) {
  const handleClick = () => {
    track(ANALYTICS_EVENTS.CTA_CLICK, { cta_location: ctaLocation, cta_label: label });
  };

  const baseClasses =
    "inline-flex items-center justify-center rounded-lg px-6 py-3 text-body font-semibold transition-colors duration-200 min-h-[44px]";

  const variantClasses =
    variant === "primary"
      ? "bg-brand-500 text-white hover:bg-brand-600"
      : variant === "inverse"
        ? "bg-white text-brand-900 hover:bg-brand-100"
        : "bg-transparent text-brand-600 border border-brand-500 hover:bg-brand-50";

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={`${baseClasses} ${variantClasses}`}
    >
      {label}
    </Link>
  );
}
