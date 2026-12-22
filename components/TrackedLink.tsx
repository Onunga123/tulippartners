"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { track, ANALYTICS_EVENTS } from "@/lib/analytics";

interface TrackedLinkProps {
  href: string;
  kind: "whatsapp" | "cta";
  ctaLocation: string;
  ctaLabel?: string;
  external?: boolean;
  className?: string;
  children: ReactNode;
}

// A link that records a click through the single track() wrapper.
// Used where the surrounding component is a server component, such as the footer.
export default function TrackedLink({
  href,
  kind,
  ctaLocation,
  ctaLabel,
  external = false,
  className,
  children,
}: TrackedLinkProps) {
  const handleClick = () => {
    if (kind === "whatsapp") {
      track(ANALYTICS_EVENTS.WHATSAPP_CLICK, { cta_location: ctaLocation });
    } else {
      track(ANALYTICS_EVENTS.CTA_CLICK, { cta_location: ctaLocation, cta_label: ctaLabel });
    }
  };

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}
