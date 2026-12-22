"use client";

import { OPEN_SETTINGS_EVENT } from "@/lib/consent";

// Footer link that reopens the cookie settings so a visitor can change or
// withdraw their choice. It renders nothing when analytics is not configured.
export default function CookieSettingsButton({ className }: { className?: string }) {
  if (!process.env.NEXT_PUBLIC_GTM_ID) return null;

  return (
    <>
      {" \u00b7 "}
      <button
        type="button"
        className={className}
        onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}
      >
        Cookie settings
      </button>
    </>
  );
}
