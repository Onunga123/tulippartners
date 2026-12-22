"use client";

import { useEffect } from "react";
import { track, ANALYTICS_EVENTS } from "@/lib/analytics";
import { hasAnalyticsConsent } from "@/lib/consent";

// Records scroll_50 once per page view, when the visitor has scrolled halfway
// down the page. It waits for analytics consent and never fires on a page that
// is too short to scroll.
export default function ScrollDepthTracker() {
  useEffect(() => {
    let fired = false;

    const check = () => {
      if (fired || !hasAnalyticsConsent()) return;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      if (window.scrollY / scrollable >= 0.5) {
        fired = true;
        window.removeEventListener("scroll", check);
        track(ANALYTICS_EVENTS.SCROLL_50);
      }
    };

    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  return null;
}
