// lib/consent.ts
// Cookie consent for Google Tag Manager and Google Analytics (Basic Consent Mode).
// Nothing from Google loads until the visitor accepts analytics cookies.
// The choice is saved in the visitor's browser for 12 months.

export type ConsentChoice = "granted" | "denied";

const STORAGE_KEY = "tp_cookie_consent";
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

export const CONSENT_CHANGED_EVENT = "tp:consent-changed";
export const OPEN_SETTINGS_EVENT = "tp:open-cookie-settings";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// Used only when the browser blocks storage, so the choice still holds for this visit.
let memoryChoice: ConsentChoice | null = null;
let defaultSent = false;
let gtmRequested = false;

/** The saved choice, or null if the visitor has not chosen yet (or it has expired). */
export function readConsent(): ConsentChoice | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw) as { analytics?: string; ts?: number };
      const fresh = typeof data.ts === "number" && Date.now() - data.ts < MAX_AGE_MS;
      if (fresh && (data.analytics === "granted" || data.analytics === "denied")) {
        return data.analytics;
      }
    }
  } catch {
    // Storage blocked or unreadable: fall back to the in-memory choice.
  }
  return memoryChoice;
}

export function saveConsent(choice: ConsentChoice): void {
  memoryChoice = choice;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ analytics: choice, ts: Date.now() }),
    );
  } catch {
    // Storage blocked: the in-memory choice above still applies to this visit.
  }
  window.dispatchEvent(new Event(CONSENT_CHANGED_EVENT));
}

export function subscribeConsent(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(CONSENT_CHANGED_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CONSENT_CHANGED_EVENT, onChange);
  };
}

export function hasAnalyticsConsent(): boolean {
  return typeof window !== "undefined" && readConsent() === "granted";
}

function ensureGtag(): (...args: unknown[]) => void {
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function () {
      // GTM only understands the arguments object, not an array.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments);
    } as unknown as (...args: unknown[]) => void;
  }
  return window.gtag;
}

function loadGtm(gtmId: string): void {
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
  document.head.appendChild(script);
}

// Switches Google Analytics collection off or on for every GA4 property that
// the container has loaded. Used when a visitor withdraws consent mid-visit.
function setAnalyticsDisabled(disabled: boolean): void {
  const ids = new Set<string>();
  const loaded = (window as unknown as { google_tag_manager?: Record<string, unknown> })
    .google_tag_manager;
  if (loaded) {
    Object.keys(loaded)
      .filter((key) => key.startsWith("G-"))
      .forEach((key) => ids.add(key));
  }
  const configured = process.env.NEXT_PUBLIC_GA_ID;
  if (configured) ids.add(configured);
  ids.forEach((id) => {
    (window as unknown as Record<string, unknown>)[`ga-disable-${id}`] = disabled;
  });
}

function clearGoogleCookies(): void {
  const names = document.cookie
    .split(";")
    .map((part) => part.split("=")[0].trim())
    .filter((name) => /^(_ga|_gid|_gat|_gcl_)/.test(name));
  if (names.length === 0) return;

  const host = window.location.hostname;
  const parts = host.split(".");
  const domains: (string | null)[] = [null];
  for (let i = 0; i < parts.length; i++) {
    const candidate = parts.slice(i).join(".");
    if (candidate.includes(".") || parts.length === 1) domains.push(candidate);
  }

  for (const name of names) {
    for (const domain of domains) {
      const scope = domain ? `;domain=${domain}` : "";
      document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/${scope}`;
    }
  }
}

/**
 * Applies the visitor's choice to Google. Call it whenever the choice is known.
 * Accept: sets consent to granted, then loads the existing GTM container once.
 * Reject or withdraw: stops analytics, clears the Google cookies and keeps GTM off.
 */
export function applyConsent(choice: ConsentChoice, gtmId: string | undefined): void {
  if (typeof window === "undefined") return;
  const gtag = ensureGtag();

  if (!defaultSent) {
    defaultSent = true;
    gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
    });
  }

  if (choice === "granted") {
    gtag("consent", "update", { analytics_storage: "granted" });
    setAnalyticsDisabled(false);
    if (gtmId && !gtmRequested) {
      gtmRequested = true;
      loadGtm(gtmId);
    }
    return;
  }

  if (gtmRequested) {
    gtag("consent", "update", { analytics_storage: "denied" });
    setAnalyticsDisabled(true);
  }
  clearGoogleCookies();
}
