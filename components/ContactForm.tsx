// components/ContactForm.tsx
// Enquiry form per Build Spec §6 (max 6 fields, honeypot) with failure states per Addendum §7
// and accessibility per Addendum §3. Posts to /api/contact (route + email delivery: Module 5).

"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import { track, ANALYTICS_EVENTS } from "@/lib/analytics";

const CONTACT_ENDPOINT = "/api/contact";
const DEFAULT_FALLBACK_EMAIL = "hello@tulippartners.co.ke";
const MAX_FAILURES_BEFORE_FALLBACK = 2;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SUCCESS_MESSAGE =
  "We have received your enquiry. Expect a reply within one business day.";
const OFFLINE_LABEL = "You are offline. Reconnect to submit";

const SECTOR_OPTIONS = [
  { value: "ngos-development", label: "NGOs and development" },
  { value: "smes", label: "SMEs" },
  { value: "other", label: "Other" },
];

interface FormValues {
  name: string;
  organisation: string;
  email: string;
  phone: string;
  sector: string;
  message: string;
  website: string; // honeypot: real users never fill this
}

type FieldKey = Exclude<keyof FormValues, "website">;
type FieldErrors = Partial<Record<FieldKey, string>>;

const EMPTY_VALUES: FormValues = {
  name: "",
  organisation: "",
  email: "",
  phone: "",
  sector: "",
  message: "",
  website: "",
};

const INPUT_CLASS =
  "min-h-[44px] w-full rounded-lg border border-neutral-500 bg-white px-4 py-2 text-body text-neutral-900 aria-[invalid=true]:border-error";

function subscribeOnline(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}
const getOnlineSnapshot = () => navigator.onLine;
const getOnlineServerSnapshot = () => true;

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};
  if (!values.name.trim()) errors.name = "Enter your name";
  if (!values.email.trim()) {
    errors.email = "Enter your email address";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Enter a valid email address";
  }
  if (!values.message.trim()) errors.message = "Enter a message";
  return errors;
}

interface ContactFormProps {
  fallbackEmail?: string;
}

export default function ContactForm({
  fallbackEmail = DEFAULT_FALLBACK_EMAIL,
}: ContactFormProps) {
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [submitError, setSubmitError] = useState(false);
  const [failureCount, setFailureCount] = useState(0);
  const [focusTick, setFocusTick] = useState(0);
  const summaryRef = useRef<HTMLDivElement>(null);

  const isOnline = useSyncExternalStore(
    subscribeOnline,
    getOnlineSnapshot,
    getOnlineServerSnapshot,
  );

  useEffect(() => {
    if (focusTick > 0) summaryRef.current?.focus();
  }, [focusTick]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name as FieldKey]) return prev;
      const next = { ...prev };
      delete next[name as FieldKey];
      return next;
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    const found = validate(values);
    setErrors(found);
    setSubmitError(false);
    if (Object.keys(found).length > 0) {
      setFocusTick((tick) => tick + 1);
      return;
    }

    // Honeypot filled: pretend success, send nothing, fire no events.
    if (values.website) {
      setStatus("success");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          organisation: values.organisation.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          sector: values.sector,
          message: values.message.trim(),
        }),
      });
      if (!response.ok) throw new Error("Request failed");
      track(ANALYTICS_EVENTS.FORM_SUBMIT_SUCCESS, { form_name: "contact" });
      setStatus("success");
    } catch {
      setFailureCount((count) => count + 1);
      setSubmitError(true);
      setStatus("idle");
      track(ANALYTICS_EVENTS.FORM_SUBMIT_ERROR, { form_name: "contact" });
      setFocusTick((tick) => tick + 1);
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="max-w-form rounded-lg bg-brand-50 p-6 text-body font-semibold text-neutral-900"
      >
        {SUCCESS_MESSAGE}
      </div>
    );
  }

  const errorKeys = Object.keys(errors) as FieldKey[];
  const hasSummary = errorKeys.length > 0 || submitError;
  const isSubmitting = status === "submitting";

  const buttonLabel = !isOnline
    ? OFFLINE_LABEL
    : isSubmitting
      ? "Sending..."
      : submitError
        ? "Try again"
        : "Send enquiry";

  const fieldProps = (key: FieldKey) => ({
    id: `contact-${key}`,
    name: key,
    value: values[key],
    onChange: handleChange,
    "aria-invalid": errors[key] ? (true as const) : undefined,
    "aria-describedby": errors[key] ? `contact-${key}-error` : undefined,
  });

  const fieldError = (key: FieldKey) =>
    errors[key] ? (
      <p
        id={`contact-${key}-error`}
        className="flex items-start gap-2 text-small text-error"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="mt-0.5 h-4 w-4 shrink-0"
        >
          <circle cx="10" cy="10" r="8" />
          <path d="M10 6v5M10 14v.01" />
        </svg>
        <span className="min-w-0">{errors[key]}</span>
      </p>
    ) : null;

  const labelClass = "text-small font-semibold text-neutral-900";

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex max-w-form flex-col gap-5"
    >
      {hasSummary && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          aria-labelledby="contact-error-summary-title"
          className="flex flex-col gap-2 rounded-lg border border-error p-4 text-small text-neutral-900"
        >
          {errorKeys.length > 0 ? (
            <>
              <p id="contact-error-summary-title" className="font-semibold">
                Please fix the following:
              </p>
              <ul className="flex flex-col gap-1">
                {errorKeys.map((key) => (
                  <li key={key}>
                    <a
                      href={`#contact-${key}`}
                      className="font-semibold text-error underline"
                    >
                      {errors[key]}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p id="contact-error-summary-title" className="font-semibold">
              We could not send your enquiry. Your details are still here, so
              please try again.
            </p>
          )}
          {submitError && failureCount >= MAX_FAILURES_BEFORE_FALLBACK && (
            <p>
              Prefer email? Write to{" "}
              <a
                href={`mailto:${fallbackEmail}`}
                className="font-semibold text-brand-600 underline"
              >
                {fallbackEmail}
              </a>. We reply within one business day.
            </p>
          )}
        </div>
      )}

      <p className="text-small text-neutral-600">Fields marked * are required.</p>

      <div className="flex flex-col gap-1">
        <label htmlFor="contact-name" className={labelClass}>
          Name <span aria-hidden="true">*</span>
        </label>
        <input
          type="text"
          autoComplete="name"
          aria-required="true"
          className={INPUT_CLASS}
          {...fieldProps("name")}
        />
        {fieldError("name")}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="contact-organisation" className={labelClass}>
          Organisation
        </label>
        <input
          type="text"
          autoComplete="organization"
          className={INPUT_CLASS}
          {...fieldProps("organisation")}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="contact-email" className={labelClass}>
          Email <span aria-hidden="true">*</span>
        </label>
        <input
          type="email"
          autoComplete="email"
          aria-required="true"
          className={INPUT_CLASS}
          {...fieldProps("email")}
        />
        {fieldError("email")}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="contact-phone" className={labelClass}>
          Phone
        </label>
        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          className={INPUT_CLASS}
          {...fieldProps("phone")}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="contact-sector" className={labelClass}>
          Sector
        </label>
        <select className={INPUT_CLASS} {...fieldProps("sector")}>
          <option value="">Select your sector</option>
          {SECTOR_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="contact-message" className={labelClass}>
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          rows={5}
          aria-required="true"
          className={INPUT_CLASS}
          {...fieldProps("message")}
        />
        {fieldError("message")}
      </div>

      <div
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px" }}
      >
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>

      <button
        type="submit"
        disabled={!isOnline || isSubmitting}
        className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-brand-500 px-6 py-3 text-body font-semibold text-white transition-colors duration-200 hover:bg-brand-600 disabled:opacity-70"
      >
        {buttonLabel}
      </button>

      <p className="text-small text-neutral-600">
        We use your details only to reply to your enquiry. Read how we handle
        them in our{" "}
        <Link
          href="/legal/privacy-policy"
          className="font-semibold text-brand-600 underline"
        >
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
