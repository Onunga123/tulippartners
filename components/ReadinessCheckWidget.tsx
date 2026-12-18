"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { track, ANALYTICS_EVENTS } from "@/lib/analytics";
import {
  QUESTIONS,
  QUESTION_COUNT,
  emptyAnswers,
  encodeAnswers,
  loadProgress,
  saveProgress,
  clearProgress,
  type Answers,
} from "@/lib/readiness";

const RESULT_PATH = "/ai-readiness-assessment/result";

function answeredCount(answers: Answers): number {
  return answers.filter((a) => a !== null).length;
}

export default function ReadinessCheckWidget() {
  const router = useRouter();
  const [answers, setAnswers] = useState<Answers>(emptyAnswers);
  const [step, setStep] = useState(0);
  const [saved, setSaved] = useState<Answers | null>(null);
  const [touched, setTouched] = useState(false);
  const startedRef = useRef(false);
  const headingRef = useRef<HTMLLegendElement>(null);
  const movedRef = useRef(false);

  // On first load, look for saved progress (browser only).
  useEffect(() => {
    let cancelled = false;
    const found = loadProgress();
    if (found && answeredCount(found) > 0) {
      Promise.resolve().then(() => {
        if (!cancelled) setSaved(found);
      });
    }
    return () => {
      cancelled = true;
    };
  }, []);

  // Move focus to the new question after Next, Back or Resume.
  useEffect(() => {
    if (movedRef.current) headingRef.current?.focus();
  }, [step]);

  const question = QUESTIONS[step];
  const current = answers[step];
  const isLast = step === QUESTION_COUNT - 1;
  const count = answeredCount(answers);

  function choose(points: number) {
    const next = answers.slice();
    next[step] = points;
    setAnswers(next);
    setTouched(true);
    setSaved(null);
    saveProgress(next);
    if (!startedRef.current) {
      startedRef.current = true;
      track(ANALYTICS_EVENTS.READINESS_STARTED);
    }
  }

  function go(to: number) {
    movedRef.current = true;
    setStep(to);
  }

  function next() {
    if (current === null) return;
    if (!isLast) {
      go(step + 1);
      return;
    }
    const final = answers as number[];
    clearProgress();
    router.push(`${RESULT_PATH}?a=${encodeAnswers(final)}`);
  }

  function resume() {
    if (!saved) return;
    const firstOpen = saved.findIndex((a) => a === null);
    startedRef.current = true;
    setAnswers(saved);
    setTouched(true);
    setSaved(null);
    movedRef.current = true;
    setStep(firstOpen === -1 ? QUESTION_COUNT - 1 : firstOpen);
    track(ANALYTICS_EVENTS.READINESS_RESUMED);
  }

  function discard() {
    clearProgress();
    setSaved(null);
  }

  return (
    <div className="flex flex-col gap-6">
      {saved && !touched && (
        <div
          role="region"
          aria-label="Saved assessment"
          className="rounded-lg border border-brand-100 bg-brand-50 p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-body text-neutral-900 min-w-0">
            Resume your assessment ({answeredCount(saved)} of {QUESTION_COUNT}{" "}
            answered)
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={resume}
              className="rounded-md bg-brand-600 px-4 py-2 text-small font-semibold text-white hover:bg-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              Resume
            </button>
            <button
              type="button"
              onClick={discard}
              className="rounded-md border border-neutral-300 bg-white px-4 py-2 text-small font-semibold text-neutral-900 hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              Discard
            </button>
          </div>
        </div>
      )}

      <div className="rounded-lg bg-white p-6 shadow-card flex flex-col gap-6 max-w-form">
        <div className="flex flex-col gap-2">
          <p className="text-small text-neutral-600" aria-live="polite">
            Question {step + 1} of {QUESTION_COUNT}
          </p>
          <div
            role="progressbar"
            aria-label="Assessment progress"
            aria-valuemin={0}
            aria-valuemax={QUESTION_COUNT}
            aria-valuenow={count}
            aria-valuetext={`${count} of ${QUESTION_COUNT} questions answered`}
            className="h-2 w-full overflow-hidden rounded-full bg-neutral-100"
          >
            <div
              className="h-full bg-brand-600 transition-all"
              style={{ width: `${(count / QUESTION_COUNT) * 100}%` }}
            />
          </div>
        </div>

        <fieldset key={question.id} className="flex flex-col gap-4 min-w-0">
          <legend
            ref={headingRef}
            tabIndex={-1}
            className="text-h3 text-neutral-900 mb-4 outline-none"
          >
            {question.legend}
          </legend>
          {question.options.map((option, i) => {
            const id = `${question.id}-${i}`;
            return (
              <label
                key={id}
                htmlFor={id}
                className="flex items-start gap-3 rounded-md border border-neutral-300 p-4 text-body text-neutral-900 cursor-pointer hover:bg-neutral-50 has-[:checked]:border-brand-600 has-[:checked]:bg-brand-50"
              >
                <input
                  id={id}
                  type="radio"
                  name={question.id}
                  value={option.points}
                  checked={current === option.points}
                  onChange={() => choose(option.points)}
                  className="mt-1 h-4 w-4 shrink-0 accent-brand-600"
                />
                <span className="min-w-0">{option.label}</span>
              </label>
            );
          })}
        </fieldset>

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => go(step - 1)}
            disabled={step === 0}
            className="rounded-md border border-neutral-300 bg-white px-5 py-2.5 text-small font-semibold text-neutral-900 hover:bg-neutral-100 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            Back
          </button>
          <button
            type="button"
            onClick={next}
            disabled={current === null}
            className="rounded-md bg-brand-600 px-5 py-2.5 text-small font-semibold text-white hover:bg-brand-700 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            {isLast ? "See my score" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
