import type { MetadataRoute } from "next";
import { getCaseStudies, getIndustries, getInsights } from "@/lib/content";
import team from "@/content/team.json";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

type Entry = MetadataRoute.Sitemap[number];
type Frequency = NonNullable<Entry["changeFrequency"]>;

function entry(
  path: string,
  changeFrequency: Frequency,
  priority: number,
  lastModified?: Date,
): Entry {
  return {
    url: `${SITE_URL}${path}`,
    changeFrequency,
    priority,
    ...(lastModified ? { lastModified } : {}),
  };
}

// Legal pages are left out while they are noindex drafts. When signed off, add:
//   entry("/legal/privacy-policy", "yearly", 0.3) and entry("/legal/terms", "yearly", 0.3)
// The readiness result route (/ai-readiness-assessment/result) is never listed.
export default function sitemap(): MetadataRoute.Sitemap {
  const corePaths = [
    "/services",
    "/services/ai-strategy",
    "/services/ai-training",
    "/services/ai-implementation",
    "/services/ai-governance",
    "/industries",
    "/about",
    "/team",
    "/workshops",
    "/contact",
    "/ai-readiness-assessment",
  ];

  return [
    entry("/", "weekly", 1.0),
    ...corePaths.map((p) => entry(p, "monthly", 0.8)),
    entry("/case-studies", "weekly", 0.8),
    entry("/insights", "weekly", 0.8),
    ...getIndustries().map((i) => entry(`/industries/${i.slug}`, "monthly", 0.8)),
    ...team.members.map((m) => entry(`/team/${m.slug}`, "monthly", 0.6)),
    ...getCaseStudies().map((c) =>
      entry(`/case-studies/${c.slug}`, "monthly", 0.7, new Date(c.publishedAt)),
    ),
    ...getInsights().map((p) =>
      entry(`/insights/${p.slug}`, "monthly", 0.7, new Date(p.publishedAt)),
    ),
  ];
}
