// components/ServiceCard.tsx
// Reusable service card per Build Spec §6: icon, outcome headline, one-line description, link.
// Used on home, /services, industry pages. Emits service_card_click (Addendum §2).

"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { track, ANALYTICS_EVENTS } from "@/lib/analytics";

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  serviceName: string;
  icon?: ReactNode;
}

export default function ServiceCard({
  title,
  description,
  href,
  serviceName,
  icon,
}: ServiceCardProps) {
  const handleClick = () => {
    track(ANALYTICS_EVENTS.SERVICE_CARD_CLICK, { service_name: serviceName });
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      className="group flex min-h-[44px] flex-col gap-3 rounded-lg border border-neutral-300 bg-white p-6 shadow-card transition-colors duration-200 hover:border-brand-500"
    >
      {icon && (
        <span
          aria-hidden="true"
          className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600"
        >
          {icon}
        </span>
      )}
      <div className="flex min-w-0 flex-col gap-2">
        <h3 className="text-h3 font-semibold text-neutral-900">{title}</h3>
        <p className="text-small text-neutral-600">{description}</p>
      </div>
      <span className="mt-auto text-small font-semibold text-brand-600 group-hover:text-brand-700">
        Learn more <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}