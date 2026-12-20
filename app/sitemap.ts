// app/sitemap.ts
// Sitemap per Addendum section 9. Addresses come from the canonical helper so they
// match the page canonicals. Excluded: the readiness result route, API routes,
// the 404 page and draft content.
//
// The two legal pages are listed at the owner's request. They are still noindex drafts,
// so Search Console will report "submitted URL marked noindex" for them until the
// owner approves the pages and removes noindex. The sitemap is not submitted before
// the domain cutover.

import type { MetadataRoute } from "next";
import { getCaseStudies, getIndustries, getInsights } from "@/lib/content";
import { canonicalUrl } from "@/lib/seo";
import team from "@/content/team.json";

type Entry = MetadataRoute.Sitemap[number];
type Frequency = NonNullable<Entry["changeFrequency"]>;

function entry(
  path: string,
  changeFrequency: Frequency,
  priority: number,
  lastModified?: Date,
): Entry {
  return {
    url: canonicalUrl(path),
    changeFrequency,
    priority,
    ...(lastModified ? { lastModified } : {}),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const servicePaths = [
    "/services/ai-strategy",
    "/services/ai-training",
    "/services/ai-implementation",
    "/services/ai-governance",
  ];

  return [
    entry("/", "weekly", 1.0),
    entry("/services", "weekly", 0.9),
    ...servicePaths.map((p) => entry(p, "monthly", 0.9)),
    entry("/workshops", "weekly", 0.9),
    entry("/contact", "monthly", 0.8),
    entry("/ai-readiness-assessment", "monthly", 0.8),
    entry("/case-studies", "weekly", 0.8),
    ...getCaseStudies().map((c) =>
      entry(`/case-studies/${c.slug}`, "monthly", 0.8, new Date(c.publishedAt)),
    ),
    entry("/industries", "monthly", 0.8),
    ...getIndustries().map((i) => entry(`/industries/${i.slug}`, "monthly", 0.8)),
    entry("/insights", "weekly", 0.6),
    ...getInsights().map((p) =>
      entry(`/insights/${p.slug}`, "monthly", 0.7, new Date(p.publishedAt)),
    ),
    entry("/about", "monthly", 0.6),
    entry("/team", "monthly", 0.6),
    ...team.members.map((m) => entry(`/team/${m.slug}`, "monthly", 0.6)),
    entry("/legal/privacy-policy", "yearly", 0.2),
    entry("/legal/terms", "yearly", 0.2),
  ];
}
