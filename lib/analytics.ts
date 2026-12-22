// lib/analytics.ts
// Single tracking wrapper per Addendum §2 and PRD §7.
// All components must call track() instead of calling gtag/dataLayer directly.

import { hasAnalyticsConsent } from "@/lib/consent";

type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer: unknown[];
  }
}

/**
 * Fires a GA4/GTM event via the dataLayer.
 * Safe to call on the server or before GTM has loaded. It no-ops silently.
 */
export function track(eventName: string, params?: EventParams): void {
  if (typeof window === "undefined") return;
  // No analytics events are recorded until the visitor accepts analytics cookies.
  if (!hasAnalyticsConsent()) return;
  if (!window.dataLayer) {
    window.dataLayer = [];
  }
  window.dataLayer.push({
    event: eventName,
    ...params,
  });
}

// Defined event names per Addendum §2. Use these constants, not raw strings,
// to avoid typos causing silent tracking gaps.
export const ANALYTICS_EVENTS = {
  BOOKING_COMPLETED: "booking_completed",
  FORM_SUBMIT_SUCCESS: "form_submit_success",
  FORM_SUBMIT_ERROR: "form_submit_error",
  WHATSAPP_CLICK: "whatsapp_click",
  READINESS_STARTED: "readiness_started",
  READINESS_COMPLETED: "readiness_completed",
  READINESS_RESUMED: "readiness_resumed",
  SESSION_PRESELECT: "session_preselect",
  CTA_CLICK: "cta_click",
  SERVICE_CARD_CLICK: "service_card_click",
  SCROLL_50: "scroll_50",
  BOOKING_EMBED_ERROR: "booking_embed_error",
} as const;
