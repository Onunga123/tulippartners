"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  OPEN_SETTINGS_EVENT,
  applyConsent,
  readConsent,
  saveConsent,
  subscribeConsent,
} from "@/lib/consent";

type Snapshot = "granted" | "denied" | "none" | "unknown";

const getSnapshot = (): Snapshot => readConsent() ?? "none";
const getServerSnapshot = (): Snapshot => "unknown";

const buttonClass =
  "inline-flex min-h-[44px] items-center justify-center rounded-lg border border-brand-600 px-5 text-small font-semibold";
const filledClass = `${buttonClass} bg-brand-600 text-white hover:bg-brand-700`;
const outlineClass = `${buttonClass} bg-white text-brand-700 hover:bg-brand-50`;

export default function CookieConsent({ gtmId }: { gtmId?: string }) {
  const choice = useSyncExternalStore(subscribeConsent, getSnapshot, getServerSnapshot);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [analyticsOn, setAnalyticsOn] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Apply the saved or newly chosen setting to Google.
  useEffect(() => {
    if (choice === "granted" || choice === "denied") applyConsent(choice, gtmId);
  }, [choice, gtmId]);

  // The footer link asks this component to open the settings.
  useEffect(() => {
    const open = () => {
      setAnalyticsOn(readConsent() === "granted");
      setSettingsOpen(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (settingsOpen && !dialog.open) dialog.showModal();
    if (!settingsOpen && dialog.open) dialog.close();
  }, [settingsOpen]);

  if (!gtmId) return null;

  const accept = () => {
    saveConsent("granted");
    setSettingsOpen(false);
  };
  const reject = () => {
    saveConsent("denied");
    setSettingsOpen(false);
  };
  const saveChoices = () => {
    saveConsent(analyticsOn ? "granted" : "denied");
    setSettingsOpen(false);
  };
  const openSettings = () => {
    setAnalyticsOn(false);
    setSettingsOpen(true);
  };

  return (
    <>
      {choice === "none" && (
        <div
          role="region"
          aria-label="Cookie consent"
          className="fixed inset-x-0 bottom-0 z-[60] border-t border-neutral-300 bg-white p-4 shadow-card"
          style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom, 0px))" }}
        >
          <div className="mx-auto flex max-w-content flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="max-w-prose text-small text-neutral-900">
              We use analytics cookies to see how the site is used. They stay off
              unless you accept. You can change your choice at any time with Cookie
              settings in the footer. Read our{" "}
              <Link
                href="/legal/privacy-policy"
                className="font-semibold text-brand-700 underline underline-offset-2"
              >
                Privacy Policy
              </Link>
              .
            </p>
            <div className="grid grid-cols-2 gap-2 md:flex md:shrink-0">
              <button type="button" onClick={accept} className={filledClass}>
                Accept
              </button>
              <button type="button" onClick={reject} className={filledClass}>
                Reject
              </button>
              <button
                type="button"
                onClick={openSettings}
                className={`${outlineClass} col-span-2`}
              >
                Cookie settings
              </button>
            </div>
          </div>
        </div>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby="cookie-settings-title"
        onClose={() => setSettingsOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSettingsOpen(false);
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-lg bg-white p-6 text-neutral-900 shadow-card backdrop:bg-black/50"
      >
        <div className="flex flex-col gap-5">
          <h2 id="cookie-settings-title" className="text-h3 font-semibold">
            Cookie settings
          </h2>
          <p className="text-body text-neutral-600">
            Choose which cookies we may use. We save your choice in your browser for
            12 months.
          </p>

          <div className="flex flex-col gap-1">
            <p className="text-body font-semibold">Necessary</p>
            <p className="text-small text-neutral-600">
              We store your cookie choice, and your readiness answers if you take the
              assessment, in your browser. The site needs these to work, so they are
              always on.
            </p>
          </div>

          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={analyticsOn}
              onChange={(event) => setAnalyticsOn(event.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 accent-brand-600"
            />
            <span className="flex flex-col gap-1">
              <span className="text-body font-semibold">Analytics cookies</span>
              <span className="text-small text-neutral-600">
                Google Tag Manager and Google Analytics show us which pages are
                visited and which buttons are clicked. They stay off unless you
                switch this on.
              </span>
            </span>
          </label>

          <p className="text-small text-neutral-600">
            The booking calendar from Cal.com may set its own cookies when it loads.
            This choice does not control them.
          </p>

          <div className="flex flex-col gap-2 sm:flex-row">
            <button type="button" onClick={saveChoices} className={filledClass}>
              Save choices
            </button>
            <button
              type="button"
              onClick={() => setSettingsOpen(false)}
              className={outlineClass}
            >
              Cancel
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
