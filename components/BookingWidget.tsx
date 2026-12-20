"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Cal, { getCalApi } from "@calcom/embed-react";
import { track, ANALYTICS_EVENTS } from "@/lib/analytics";
import sessionsData from "@/content/sessions.json";

type Session = { key: string; name: string; calSlug: string | null; aliases?: string[] };

const sessions: Session[] = sessionsData.sessions;

const NAMESPACE = "booking";
const LOAD_TIMEOUT_MS = 5000;
const DEFAULT_SESSION_KEY = "executive-briefing";
function iframeTitle(sessionName: string): string {
  return `Booking calendar \u2014 ${sessionName}`;
}

type BookingWidgetProps = {
  calBase: string;
  whatsappNumber?: string;
  phone?: string;
  email?: string;
  formAnchor?: string;
};

function findIframe(container: HTMLElement | null): HTMLIFrameElement | null {
  if (!container) return null;
  // Cal appends the iframe as a normal child of <cal-inline> (confirmed in the browser);
  // fall back to its shadow root in case that changes.
  return (
    container.querySelector("iframe") ??
    container.querySelector("cal-inline")?.shadowRoot?.querySelector("iframe") ??
    null
  );
}

export default function BookingWidget({
  calBase,
  whatsappNumber,
  phone,
  email,
  formAnchor = "#contact-form",
}: BookingWidgetProps) {
  const searchParams = useSearchParams();
  const requestedKey = searchParams.get("session");
  const requested = sessions.find(
    (s) =>
      s.key === requestedKey ||
      (requestedKey !== null && (s.aliases ?? []).includes(requestedKey)),
  );
  const fallbackSession =
    sessions.find((s) => s.key === DEFAULT_SESSION_KEY) ?? sessions[0];
  // Missing, invalid or "custom" (no Cal.com event) silently uses the default view.
  const active = requested && requested.calSlug ? requested : fallbackSession;
  const calLink = `${calBase}/${active.calSlug ?? DEFAULT_SESSION_KEY}`;

  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const containerRef = useRef<HTMLDivElement>(null);
  const preselectFired = useRef(false);

  const failed = status === "failed" || !calBase;

  useEffect(() => {
    if (!requested || preselectFired.current) return;
    preselectFired.current = true;
    track(ANALYTICS_EVENTS.SESSION_PRESELECT, { service_name: requested.key });
  }, [requested]);

  useEffect(() => {
    if (!calBase) return;

    let cancelled = false;
    let settled = false;

    const markReady = () => {
      if (cancelled || settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      findIframe(containerRef.current)?.setAttribute("title", iframeTitle(active.name));
      setStatus("ready");
    };

    const markFailed = () => {
      if (cancelled || settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      setStatus("failed");
      track(ANALYTICS_EVENTS.BOOKING_EMBED_ERROR, { service_name: active.key });
    };

    const timer = setTimeout(() => {
      // linkReady may have fired before our listener attached; an existing
      // iframe means the embed did load.
      if (findIframe(containerRef.current)) markReady();
      else markFailed();
    }, LOAD_TIMEOUT_MS);

    (async () => {
      try {
        const cal = await getCalApi({ namespace: NAMESPACE });
        if (cancelled) return;
        cal("on", { action: "linkReady", callback: markReady });
        cal("on", { action: "linkFailed", callback: markFailed });
        cal("on", {
          action: "bookingSuccessfulV2",
          callback: () => {
            if (cancelled) return;
            track(ANALYTICS_EVENTS.BOOKING_COMPLETED, { service_name: active.key });
          },
        });
      } catch {
        markFailed();
      }
    })();

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [calBase, active.key, active.name]);

  return (
    <section aria-labelledby="booking-heading" className="flex min-w-0 flex-col gap-4">
      <h2 id="booking-heading" className="text-h2 font-semibold text-neutral-900">
        Book the {active.name}
      </h2>

      {!failed && (
        <div ref={containerRef} className="min-h-[640px] w-full min-w-0">
          <Cal
            namespace={NAMESPACE}
            calLink={calLink}
            style={{ width: "100%", height: "100%", overflow: "auto" }}
            config={{ layout: "month_view" }}
          />
        </div>
      )}

      {/* Always in the DOM so screen-reader users are never stranded (Addendum 7). */}
      <div
        className={
          failed
            ? "flex min-w-0 flex-col gap-3 rounded-lg border border-neutral-300 bg-brand-50 p-6 text-body text-neutral-900"
            : "sr-only"
        }
      >
        <p className="font-semibold">
          Booking calendar unavailable. You can still reach us another way:
        </p>
        <ul className="flex flex-col gap-2">
          {whatsappNumber ? (
            <li>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                onClick={() =>
                  track(ANALYTICS_EVENTS.WHATSAPP_CLICK, {
                    cta_location: "booking_fallback",
                  })
                }
                tabIndex={failed ? undefined : -1} className="font-semibold text-brand-600 underline"
              >
                WhatsApp us
              </a>
            </li>
          ) : null}
          {phone ? (
            <li>
              <a href={`tel:${phone}`} tabIndex={failed ? undefined : -1} className="font-semibold text-brand-600 underline">
                Call {phone}
              </a>
            </li>
          ) : null}
          {email ? (
            <li>
              <a href={`mailto:${email}`} tabIndex={failed ? undefined : -1} className="font-semibold text-brand-600 underline">
                Email {email}
              </a>
            </li>
          ) : null}
          <li>
            <a href={formAnchor} tabIndex={failed ? undefined : -1} className="font-semibold text-brand-600 underline">
              Or send an enquiry using the form below
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
