// components/SessionCard.tsx
// Bookable session card for /workshops (Build Spec 4.7): price signal, duration,
// who it's for, deliverable, and its own Book CTA deep-linking to /contact?session=<key>.
// Emits cta_click (Addendum 2).

"use client";

import Link from "next/link";
import { track, ANALYTICS_EVENTS } from "@/lib/analytics";

export interface SessionCardData {
  key: string;
  name: string;
  duration: string;
  description?: string;
  audience: string;
  deliverable: string;
  priceLabel: string | null;
  priceNote: string | null;
  scopingNote: string | null;
  ctaLabel: string;
}

interface SessionCardProps {
  session: SessionCardData;
}

export default function SessionCard({ session }: SessionCardProps) {
  const handleClick = () => {
    track(ANALYTICS_EVENTS.CTA_CLICK, {
      cta_location: "session_card",
      cta_label: session.ctaLabel,
      service_name: session.key,
    });
  };

  return (
    <article className="flex min-w-0 flex-col gap-4 rounded-lg border border-neutral-300 bg-white p-6 shadow-card">
      <h2 className="text-h3 font-semibold text-neutral-900">{session.name}</h2>

      {session.priceLabel && (
        <div className="flex min-w-0 flex-col gap-1">
          <p className="text-h2 font-semibold text-neutral-900">{session.priceLabel}</p>
          {session.priceNote && (
            <p className="text-small text-neutral-900">{session.priceNote}</p>
          )}
          {session.scopingNote && (
            <p className="text-small text-neutral-600">{session.scopingNote}</p>
          )}
        </div>
      )}

      <dl className="flex min-w-0 flex-col gap-3 text-small">
        <div className="flex min-w-0 flex-col gap-1">
          <dt className="font-semibold text-neutral-900">Duration</dt>
          <dd className="text-neutral-600">{session.duration}</dd>
        </div>
        {session.description ? (
          <div className="flex min-w-0 flex-col gap-1">
            <dt className="font-semibold text-neutral-900">Description</dt>
            <dd className="text-neutral-600">{session.description}</dd>
          </div>
        ) : (
          <>
            <div className="flex min-w-0 flex-col gap-1">
              <dt className="font-semibold text-neutral-900">Who it is for</dt>
              <dd className="text-neutral-600">{session.audience}</dd>
            </div>
            <div className="flex min-w-0 flex-col gap-1">
              <dt className="font-semibold text-neutral-900">What you get</dt>
              <dd className="text-neutral-600">{session.deliverable}</dd>
            </div>
          </>
        )}
      </dl>

      <Link
        href={`/contact?session=${session.key}`}
        onClick={handleClick}
        className="mt-auto inline-flex min-h-[44px] items-center justify-center rounded-lg bg-brand-500 px-6 py-3 text-body font-semibold text-white transition-colors duration-200 hover:bg-brand-600"
      >
        {session.ctaLabel}
      </Link>
    </article>
  );
}
