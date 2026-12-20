// app/robots.ts
// robots.txt per Addendum section 9. Crawling is allowed. API routes and the
// readiness result route are blocked. The sitemap line always uses the
// canonical production origin.

import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/ai-readiness-assessment/result"],
      },
    ],
    sitemap: canonicalUrl("/sitemap.xml"),
  };
}
