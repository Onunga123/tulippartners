// lib/content.ts
// Content engine for case studies and insights (Module 8).
// Reads MDX files from content/case-studies and content/insights, validates every file
// (drafts included) and throws one clear error listing every problem, so the build fails.
// Empty or missing folders are valid and give empty lists.

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export const SERVICE_SLUGS = [
  "ai-strategy",
  "ai-training",
  "ai-implementation",
  "ai-governance",
] as const;
export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export const SERVICE_LINKS: Record<ServiceSlug, { name: string; href: string }> = {
  "ai-strategy": { name: "AI Strategy & Roadmapping", href: "/services/ai-strategy" },
  "ai-training": { name: "Corporate AI Training", href: "/services/ai-training" },
  "ai-implementation": { name: "AI Implementation", href: "/services/ai-implementation" },
  "ai-governance": { name: "AI Governance & Compliance", href: "/services/ai-governance" },
};

export const SECTORS = [
  "SME",
  "NGO",
  "Public Sector",
  "Financial Services",
  "Agriculture",
  "Education",
] as const;
export type Sector = (typeof SECTORS)[number];

export const PILLARS = ["Strategy", "Training", "Implementation", "Governance"] as const;
export type Pillar = (typeof PILLARS)[number];

export interface CaseResult {
  label: string;
  value: string;
}

export interface CaseStudy {
  title: string;
  slug: string;
  clientDescriptor: string;
  sector: Sector;
  services: ServiceSlug[];
  results: CaseResult[];
  summary: string;
  publishedAt: string;
  draft: boolean;
  body: string;
  readTime: string;
}

export interface InsightPost {
  title: string;
  slug: string;
  description: string;
  publishedAt: string;
  draft: boolean;
  pillar: Pillar;
  relatedService: ServiceSlug | null;
  relatedAssessment: boolean;
  body: string;
  readTime: string;
}

export const INDUSTRY_SLUGS = ["ngos-development", "smes"] as const;
export type IndustrySlug = (typeof INDUSTRY_SLUGS)[number];

export const INDUSTRY_AUDIENCES = ["ngo", "sme"] as const;
export type IndustryAudience = (typeof INDUSTRY_AUDIENCES)[number];

// Each sector page may only use its own audience, so one sector's prices can never appear on the other's page.
const INDUSTRY_AUDIENCE_BY_SLUG: Record<IndustrySlug, IndustryAudience> = {
  "ngos-development": "ngo",
  smes: "sme",
};

// "draft" copy is awaiting owner sign-off. Only the owner changes it to "approved".
const COPY_STATUSES = ["draft", "approved"] as const;

export interface Industry {
  slug: IndustrySlug;
  audience: IndustryAudience;
  name: string;
  cardDescription: string;
  metaTitle: string;
  metaDescription: string;
  heading: string;
  subheading: string;
  copyStatus: (typeof COPY_STATUSES)[number];
  body: string;
}

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const TITLE_MAX = 60;
const WORDS_PER_MINUTE = 200;

interface Problem {
  file: string;
  field: string;
  problem: string;
  expected: string;
}

interface RawEntry {
  file: string;
  data: Record<string, unknown>;
  body: string;
}

/* ---------- Reading files ---------- */

function readRaw(dir: "case-studies" | "insights" | "industries", problems: Problem[]): RawEntry[] {
  const folder = path.join(process.cwd(), "content", dir);
  if (!fs.existsSync(folder)) return [];
  const entries: RawEntry[] = [];
  for (const name of fs.readdirSync(folder).sort()) {
    if (!name.endsWith(".mdx")) continue;
    const file = `content/${dir}/${name}`;
    try {
      const parsed = matter(fs.readFileSync(path.join(folder, name), "utf8"));
      entries.push({
        file,
        data: parsed.data as Record<string, unknown>,
        body: parsed.content,
      });
    } catch (error) {
      const detail = error instanceof Error ? error.message.split("\n")[0] : "unknown error";
      problems.push({
        file,
        field: "(frontmatter)",
        problem: `could not be parsed (${detail})`,
        expected: "valid YAML between two --- lines at the top of the file",
      });
    }
  }
  return entries;
}

/* ---------- Field checks ---------- */

function missingOrEmpty(value: unknown): string {
  return value === undefined || value === null ? "is missing" : "is empty or the wrong type";
}

function text(entry: RawEntry, field: string, problems: Problem[], expected: string): string | null {
  const value = entry.data[field];
  if (typeof value === "string" && value.trim() !== "") return value.trim();
  problems.push({ file: entry.file, field, problem: missingOrEmpty(value), expected });
  return null;
}

function slugValue(entry: RawEntry, problems: Problem[]): string | null {
  const value = entry.data.slug;
  if (typeof value === "string" && SLUG_PATTERN.test(value)) return value;
  problems.push({
    file: entry.file,
    field: "slug",
    problem: value === undefined || value === null ? "is missing" : `has the value "${String(value)}"`,
    expected: "kebab-case: lowercase letters and numbers separated by single hyphens",
  });
  return null;
}

function oneOf<T extends string>(
  entry: RawEntry,
  field: string,
  allowed: readonly T[],
  problems: Problem[],
): T | null {
  const value = entry.data[field];
  if (typeof value === "string" && (allowed as readonly string[]).includes(value)) {
    return value as T;
  }
  problems.push({
    file: entry.file,
    field,
    problem: value === undefined || value === null ? "is missing" : `has the value "${String(value)}"`,
    expected: `one of: ${allowed.join(", ")}`,
  });
  return null;
}

function dateValue(entry: RawEntry, problems: Problem[]): string | null {
  const value = entry.data.publishedAt;
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const parsed = new Date(`${value}T00:00:00Z`);
    if (!Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value) {
      return value;
    }
  }
  problems.push({
    file: entry.file,
    field: "publishedAt",
    problem: value === undefined || value === null ? "is missing" : `has the value "${String(value)}"`,
    expected: "a real date written as YYYY-MM-DD",
  });
  return null;
}

function booleanValue(entry: RawEntry, field: string, problems: Problem[]): boolean | null {
  const value = entry.data[field];
  if (typeof value === "boolean") return value;
  problems.push({
    file: entry.file,
    field,
    problem: value === undefined || value === null ? "is missing" : `has the value "${String(value)}"`,
    expected: "true or false",
  });
  return null;
}

function serviceList(entry: RawEntry, problems: Problem[]): ServiceSlug[] | null {
  const value = entry.data.services;
  const expected = `a list with at least one of: ${SERVICE_SLUGS.join(", ")}`;
  if (!Array.isArray(value) || value.length === 0) {
    problems.push({
      file: entry.file,
      field: "services",
      problem: value === undefined || value === null ? "is missing" : "is empty or not a list",
      expected,
    });
    return null;
  }
  const bad = value.filter(
    (item) => typeof item !== "string" || !(SERVICE_SLUGS as readonly string[]).includes(item),
  );
  if (bad.length > 0) {
    problems.push({
      file: entry.file,
      field: "services",
      problem: `contains unknown value(s): ${bad.map(String).join(", ")}`,
      expected,
    });
    return null;
  }
  return value as ServiceSlug[];
}

function resultList(entry: RawEntry, problems: Problem[]): CaseResult[] | null {
  const value = entry.data.results;
  if (!Array.isArray(value) || value.length === 0) {
    problems.push({
      file: entry.file,
      field: "results",
      problem: value === undefined || value === null ? "is missing" : "has no entries",
      expected:
        "at least one entry, each with a label and a quantified value (for example label: Reporting time cut, value: 70%)",
    });
    return null;
  }
  const results: CaseResult[] = [];
  let valid = true;
  value.forEach((item, i) => {
    const record =
      item && typeof item === "object" && !Array.isArray(item)
        ? (item as Record<string, unknown>)
        : null;
    if (!record) {
      valid = false;
      problems.push({
        file: entry.file,
        field: `results[${i}]`,
        problem: "is not an entry with a label and a value",
        expected: "an entry written as label: ... and value: ...",
      });
      return;
    }
    const label = typeof record.label === "string" ? record.label.trim() : "";
    const raw = record.value;
    const resultValue =
      typeof raw === "string" ? raw.trim() : typeof raw === "number" ? String(raw) : "";
    if (!label) {
      valid = false;
      problems.push({
        file: entry.file,
        field: `results[${i}].label`,
        problem: "is missing or empty",
        expected: "a short description of the measured result",
      });
    }
    if (!resultValue) {
      valid = false;
      problems.push({
        file: entry.file,
        field: `results[${i}].value`,
        problem: "is missing or empty",
        expected: "a quantified value such as 70% or 3x",
      });
    } else if (!/\d/.test(resultValue)) {
      valid = false;
      problems.push({
        file: entry.file,
        field: `results[${i}].value`,
        problem: `is "${resultValue}", which contains no number`,
        expected: "a quantified value containing a number, such as 70% or 3x",
      });
    }
    if (label && resultValue) results.push({ label, value: resultValue });
  });
  return valid ? results : null;
}

function readTimeFor(body: string): string {
  const words = body.split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))} min read`;
}

/* ---------- Building each type ---------- */

function toCaseStudy(entry: RawEntry, problems: Problem[]): CaseStudy | null {
  const title = text(entry, "title", problems, "an outcome headline");
  const slug = slugValue(entry, problems);
  const clientDescriptor = text(
    entry,
    "clientDescriptor",
    problems,
    'an anonymised client description, for example "a Nairobi-based agribusiness"',
  );
  const sector = oneOf(entry, "sector", SECTORS, problems);
  const services = serviceList(entry, problems);
  const results = resultList(entry, problems);
  const summary = text(
    entry,
    "summary",
    problems,
    "one sentence stating the outcome with its metric (used as the meta description)",
  );
  const publishedAt = dateValue(entry, problems);
  const draft = booleanValue(entry, "draft", problems);

  if (
    title === null ||
    slug === null ||
    clientDescriptor === null ||
    sector === null ||
    services === null ||
    results === null ||
    summary === null ||
    publishedAt === null ||
    draft === null
  ) {
    return null;
  }
  return {
    title,
    slug,
    clientDescriptor,
    sector,
    services,
    results,
    summary,
    publishedAt,
    draft,
    body: entry.body,
    readTime: readTimeFor(entry.body),
  };
}

function toInsight(entry: RawEntry, problems: Problem[]): InsightPost | null {
  const title = text(entry, "title", problems, `a post title of ${TITLE_MAX} characters or fewer`);
  if (title !== null && title.length > TITLE_MAX) {
    problems.push({
      file: entry.file,
      field: "title",
      problem: `is ${title.length} characters long`,
      expected: `${TITLE_MAX} characters or fewer`,
    });
  }
  const slug = slugValue(entry, problems);
  const description = text(entry, "description", problems, "a meta description for the post");
  const publishedAt = dateValue(entry, problems);
  const draft = booleanValue(entry, "draft", problems);
  const pillar = oneOf(entry, "pillar", PILLARS, problems);

  // Links rule: exactly one of relatedService or relatedAssessment: true.
  const serviceRaw = entry.data.relatedService;
  const assessmentRaw = entry.data.relatedAssessment;
  let relatedService: ServiceSlug | null = null;
  let relatedAssessment = false;
  let linkOk = true;

  if (serviceRaw !== undefined && serviceRaw !== null) {
    if (typeof serviceRaw === "string" && (SERVICE_SLUGS as readonly string[]).includes(serviceRaw)) {
      relatedService = serviceRaw as ServiceSlug;
    } else {
      linkOk = false;
      problems.push({
        file: entry.file,
        field: "relatedService",
        problem: `has the value "${String(serviceRaw)}"`,
        expected: `one of: ${SERVICE_SLUGS.join(", ")}`,
      });
    }
  }
  if (assessmentRaw !== undefined && assessmentRaw !== null) {
    if (typeof assessmentRaw === "boolean") {
      relatedAssessment = assessmentRaw;
    } else {
      linkOk = false;
      problems.push({
        file: entry.file,
        field: "relatedAssessment",
        problem: `has the value "${String(assessmentRaw)}"`,
        expected: "true or false",
      });
    }
  }
  if (linkOk && relatedService === null && !relatedAssessment) {
    linkOk = false;
    problems.push({
      file: entry.file,
      field: "relatedService / relatedAssessment",
      problem: "neither is present, so the post has no service or assessment link",
      expected: `relatedService set to one of ${SERVICE_SLUGS.join(", ")}, OR relatedAssessment: true`,
    });
  }
  if (linkOk && relatedService !== null && relatedAssessment) {
    linkOk = false;
    problems.push({
      file: entry.file,
      field: "relatedService / relatedAssessment",
      problem: "both are set, so the post cannot tell which link to show",
      expected: "only one of them: relatedService OR relatedAssessment: true",
    });
  }

  if (
    title === null ||
    title.length > TITLE_MAX ||
    slug === null ||
    description === null ||
    publishedAt === null ||
    draft === null ||
    pillar === null ||
    !linkOk
  ) {
    return null;
  }
  return {
    title,
    slug,
    description,
    publishedAt,
    draft,
    pillar,
    relatedService,
    relatedAssessment,
    body: entry.body,
    readTime: readTimeFor(entry.body),
  };
}

function toIndustry(entry: RawEntry, problems: Problem[]): Industry | null {
  const slug = oneOf(entry, "slug", INDUSTRY_SLUGS, problems);
  const audience = oneOf(entry, "audience", INDUSTRY_AUDIENCES, problems);
  const name = text(entry, "name", problems, "the sector name shown on its card");
  const cardDescription = text(
    entry,
    "cardDescription",
    problems,
    "one or two sentences shown on the sector card",
  );
  const metaTitle = text(
    entry,
    "metaTitle",
    problems,
    "the exact approved page title, including the | Tulip Partners suffix",
  );
  const metaDescription = text(entry, "metaDescription", problems, "the exact approved meta description");
  const heading = text(entry, "heading", problems, "the page H1");
  const subheading = text(entry, "subheading", problems, "the line shown under the H1");
  const copyStatus = oneOf(entry, "copyStatus", COPY_STATUSES, problems);

  if (
    slug === null ||
    audience === null ||
    name === null ||
    cardDescription === null ||
    metaTitle === null ||
    metaDescription === null ||
    heading === null ||
    subheading === null ||
    copyStatus === null
  ) {
    return null;
  }
  if (audience !== INDUSTRY_AUDIENCE_BY_SLUG[slug]) {
    problems.push({
      file: entry.file,
      field: "audience",
      problem: `is "${audience}", which does not match the slug "${slug}"`,
      expected: INDUSTRY_AUDIENCE_BY_SLUG[slug],
    });
    return null;
  }
  return {
    slug,
    audience,
    name,
    cardDescription,
    metaTitle,
    metaDescription,
    heading,
    subheading,
    copyStatus,
    body: entry.body,
  };
}

function uniqueSlugs<T extends { slug: string }>(
  items: { item: T; file: string }[],
  problems: Problem[],
): T[] {
  const seen = new Map<string, string>();
  const kept: T[] = [];
  for (const { item, file } of items) {
    const first = seen.get(item.slug);
    if (first) {
      problems.push({
        file,
        field: "slug",
        problem: `"${item.slug}" is already used by ${first}`,
        expected: "a slug that is unique within its folder",
      });
    } else {
      seen.set(item.slug, file);
      kept.push(item);
    }
  }
  return kept;
}

function formatProblems(problems: Problem[]): string {
  const lines = problems.map(
    (p) => `  - ${p.file} | field "${p.field}" ${p.problem}. Expected: ${p.expected}.`,
  );
  return [
    `Content validation failed with ${problems.length} error(s). Fix the files below and run the build again.`,
    ...lines,
  ].join("\n");
}

/* ---------- Loading ---------- */

interface Collections {
  industries: Industry[];
  caseStudies: CaseStudy[];
  insights: InsightPost[];
}

let cached: Collections | null = null;

function load(): Collections {
  if (cached) return cached;
  const problems: Problem[] = [];

  const caseEntries = readRaw("case-studies", problems);
  const caseItems: { item: CaseStudy; file: string }[] = [];
  for (const entry of caseEntries) {
    const item = toCaseStudy(entry, problems);
    if (item) caseItems.push({ item, file: entry.file });
  }
  const caseStudies = uniqueSlugs(caseItems, problems);

  const insightEntries = readRaw("insights", problems);
  const insightItems: { item: InsightPost; file: string }[] = [];
  for (const entry of insightEntries) {
    const item = toInsight(entry, problems);
    if (item) insightItems.push({ item, file: entry.file });
  }
  const insights = uniqueSlugs(insightItems, problems);

  const industryEntries = readRaw("industries", problems);
  const industryItems: { item: Industry; file: string }[] = [];
  for (const entry of industryEntries) {
    const item = toIndustry(entry, problems);
    if (item) industryItems.push({ item, file: entry.file });
  }
  const industries = uniqueSlugs(industryItems, problems);
  for (const required of INDUSTRY_SLUGS) {
    if (!industryEntries.some((e) => e.data.slug === required)) {
      problems.push({
        file: "content/industries",
        field: "slug",
        problem: `has no file for "${required}"`,
        expected: `an MDX file whose slug is "${required}"`,
      });
    }
  }
  industries.sort((a, b) => INDUSTRY_SLUGS.indexOf(a.slug) - INDUSTRY_SLUGS.indexOf(b.slug));
  if (problems.length > 0) throw new Error(formatProblems(problems));

  const newestFirst = <T extends { publishedAt: string; title: string }>(a: T, b: T) =>
    b.publishedAt.localeCompare(a.publishedAt) || a.title.localeCompare(b.title);
  caseStudies.sort(newestFirst);
  insights.sort(newestFirst);

  const draftIndustries = industries.filter((i) => i.copyStatus === "draft");
  if (draftIndustries.length > 0 && process.env.NODE_ENV === "production") {
    console.warn(
      `Content notice: ${draftIndustries.length} industry page(s) still carry DRAFT copy awaiting sign-off: ${draftIndustries.map((i) => i.slug).join(", ")}`,
    );
  }

  const result = { caseStudies, insights, industries };
  if (process.env.NODE_ENV === "production") cached = result;
  return result;
}

/* ---------- Public API ---------- */

/** Every case study, drafts included. Validates both collections. */
export function getAllCaseStudies(): CaseStudy[] {
  return load().caseStudies;
}

/** Published case studies only, newest first. */
export function getCaseStudies(): CaseStudy[] {
  return load().caseStudies.filter((c) => !c.draft);
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return getCaseStudies().find((c) => c.slug === slug);
}

/** Every insight post, drafts included. Validates both collections. */
export function getAllInsights(): InsightPost[] {
  return load().insights;
}

/** Published posts only, newest first. */
export function getInsights(): InsightPost[] {
  return load().insights.filter((p) => !p.draft);
}

export function getInsightBySlug(slug: string): InsightPost | undefined {
  return getInsights().find((p) => p.slug === slug);
}

/** Other published posts in the same pillar. */
export function getRelatedInsights(post: InsightPost, limit = 3): InsightPost[] {
  return getInsights()
    .filter((p) => p.pillar === post.pillar && p.slug !== post.slug)
    .slice(0, limit);
}

/** Both sector pages, in a fixed order. */
export function getIndustries(): Industry[] {
  return load().industries;
}

export function getIndustryBySlug(slug: string): Industry | undefined {
  return getIndustries().find((i) => i.slug === slug);
}

/** Sector pages whose copy is still a draft awaiting sign-off. For release checks only. */
export function getDraftIndustries(): Industry[] {
  return getIndustries().filter((i) => i.copyStatus === "draft");
}

/** "5 January 2026" from a YYYY-MM-DD string. */
export function formatDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
