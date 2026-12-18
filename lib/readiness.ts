import data from "@/content/readiness.json";

export type AreaKey =
  | "ai-strategy"
  | "ai-training"
  | "ai-implementation"
  | "ai-governance";

export interface ReadinessOption {
  label: string;
  points: number;
}

export interface ReadinessQuestion {
  id: string;
  area: AreaKey;
  legend: string;
  options: ReadinessOption[];
}

export interface ReadinessArea {
  name: string;
  href: string;
  headline: string;
  reason: string;
}

export interface ReadinessTier {
  min: number;
  max: number;
  label: string;
  summary: string;
}

export interface Recommendation extends ReadinessArea {
  key: AreaKey;
  percent: number;
}

export const QUESTIONS = data.questions as ReadinessQuestion[];
export const AREAS = data.areas as Record<AreaKey, ReadinessArea>;
export const TIERS = data.tiers as ReadinessTier[];
export const STRONG_NOTE = data.strongNote as string;

export const QUESTION_COUNT = QUESTIONS.length;
export const MAX_POINTS = 3;
export const STRONG_THRESHOLD = 67;
export const MAX_RECOMMENDATIONS = 3;

/** Fixed tie-break order when two areas score the same. */
const AREA_ORDER: AreaKey[] = [
  "ai-strategy",
  "ai-training",
  "ai-implementation",
  "ai-governance",
];

/** One slot per question. null means not answered yet. */
export type Answers = (number | null)[];

export function emptyAnswers(): Answers {
  return QUESTIONS.map(() => null);
}

/** Total score scaled to 0-100, rounded. Expects six answers of 0-3. */
export function computeScore(answers: number[]): number {
  const total = answers.reduce((sum, n) => sum + n, 0);
  const max = QUESTION_COUNT * MAX_POINTS;
  return Math.round((total / max) * 100);
}

export function getTier(score: number): ReadinessTier {
  return (
    TIERS.find((t) => score >= t.min && score <= t.max) ?? TIERS[TIERS.length - 1]
  );
}

/**
 * Areas scoring below the strong threshold, weakest first,
 * capped at three. Empty when every area is strong.
 */
export function getRecommendations(answers: number[]): Recommendation[] {
  const rows = AREA_ORDER.map((key) => {
    const indexes = QUESTIONS.map((q, i) => (q.area === key ? i : -1)).filter(
      (i) => i >= 0,
    );
    const total = indexes.reduce((sum, i) => sum + answers[i], 0);
    const max = indexes.length * MAX_POINTS;
    const percent = max === 0 ? 100 : Math.round((total / max) * 100);
    return { key, percent, ...AREAS[key] };
  });

  return rows
    .filter((r) => r.percent < STRONG_THRESHOLD)
    .sort(
      (a, b) =>
        a.percent - b.percent ||
        AREA_ORDER.indexOf(a.key) - AREA_ORDER.indexOf(b.key),
    )
    .slice(0, MAX_RECOMMENDATIONS);
}

/** Six answers to a string such as "201332". */
export function encodeAnswers(answers: number[]): string {
  return answers.join("");
}

/**
 * Strict parse of the ?a= value. Exactly six digits, each 0-3.
 * Anything else returns null so the page can prompt a fresh start.
 */
export function decodeAnswers(value: string | null | undefined): number[] | null {
  if (typeof value !== "string") return null;
  if (!new RegExp(`^[0-${MAX_POINTS}]{${QUESTION_COUNT}}$`).test(value)) {
    return null;
  }
  return value.split("").map(Number);
}

/* ---------- Saved progress (browser only) ---------- */

export const STORAGE_KEY = "tulip-readiness-v1";
export const EXPIRY_MS = 7 * 24 * 60 * 60 * 1000;

interface SavedProgress {
  answers: Answers;
  savedAt: number;
}

function isValidAnswers(value: unknown): value is Answers {
  return (
    Array.isArray(value) &&
    value.length === QUESTION_COUNT &&
    value.every(
      (v) =>
        v === null ||
        (typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= MAX_POINTS),
    )
  );
}

export function clearProgress(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage unavailable: nothing to clear */
  }
}

/** Returns saved answers, or null if none, expired or malformed. */
export function loadProgress(): Answers | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    if (
      typeof parsed.savedAt !== "number" ||
      Date.now() - parsed.savedAt > EXPIRY_MS ||
      !isValidAnswers(parsed.answers)
    ) {
      clearProgress();
      return null;
    }
    return parsed.answers;
  } catch {
    return null;
  }
}

export function saveProgress(answers: Answers): void {
  try {
    const payload: SavedProgress = { answers, savedAt: Date.now() };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    /* storage unavailable or full: the assessment still works */
  }
}
