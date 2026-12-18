"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { track, ANALYTICS_EVENTS } from "@/lib/analytics";
import {
  computeScore,
  getTier,
  getRecommendations,
  STRONG_NOTE,
} from "@/lib/readiness";

interface ReadinessResultProps {
  answers: number[];
}

const linkButton =
  "inline-flex items-center rounded-md px-5 py-2.5 text-small font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600";

export default function ReadinessResult({ answers }: ReadinessResultProps) {
  const score = computeScore(answers);
  const tier = getTier(score);
  const recommendations = getRecommendations(answers);
  const firedRef = useRef(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (firedRef.current) return;
    firedRef.current = true;
    track(ANALYTICS_EVENTS.READINESS_COMPLETED, {
      form_name: "ai_readiness_assessment",
      service_name: tier.label,
    });
  }, [tier.label]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-col gap-10">
      <section
        aria-labelledby="score-heading"
        className="rounded-lg bg-white p-8 shadow-card flex flex-col gap-4 max-w-form"
      >
        <h2 id="score-heading" className="text-eyebrow text-brand-700">
          Your AI readiness score
        </h2>
        <p
          aria-live="polite"
          className="text-display text-neutral-900"
        >
          <span className="sr-only">Your score is </span>
          {score}
          <span className="text-h3 text-neutral-600"> / 100</span>
        </p>
        <p className="text-h3 text-brand-700">{tier.label}</p>
        <p className="text-body text-neutral-600">{tier.summary}</p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={copyLink}
            className={`${linkButton} border border-neutral-300 bg-white text-neutral-900 hover:bg-neutral-100`}
          >
            Copy link to my result
          </button>
          <span role="status" className="text-small text-neutral-600">
            {copied ? "Link copied" : ""}
          </span>
        </div>
      </section>

      <section aria-labelledby="next-heading" className="flex flex-col gap-6">
        <h2 id="next-heading" className="text-h2 text-neutral-900">
          {recommendations.length > 0
            ? "Where to focus next"
            : "Your next step"}
        </h2>

        {recommendations.length > 0 ? (
          <ul className="grid gap-6 lg:grid-cols-3">
            {recommendations.map((rec) => (
              <li
                key={rec.key}
                className="rounded-lg bg-white p-6 shadow-card flex flex-col gap-3 min-w-0"
              >
                <p className="text-eyebrow text-brand-700">{rec.name}</p>
                <h3 className="text-h3 text-neutral-900">{rec.headline}</h3>
                <p className="text-body text-neutral-600 grow">{rec.reason}</p>
                <Link
                  href={rec.href}
                  className={`${linkButton} self-start bg-brand-600 text-white hover:bg-brand-700`}
                >
                  Explore {rec.name}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-lg bg-white p-6 shadow-card flex flex-col gap-4 max-w-form">
            <p className="text-body text-neutral-900">{STRONG_NOTE}</p>
            <Link
              href="/contact"
              className={`${linkButton} self-start bg-brand-600 text-white hover:bg-brand-700`}
            >
              Book a free briefing
            </Link>
          </div>
        )}
      </section>

      <p className="text-small text-neutral-600">
        Want to try different answers?{" "}
        <Link
          href="/ai-readiness-assessment"
          className="text-brand-700 underline underline-offset-2"
        >
          Retake the assessment
        </Link>
        .
      </p>
    </div>
  );
}
