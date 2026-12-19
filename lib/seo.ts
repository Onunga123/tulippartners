// lib/seo.ts
// Metadata helper per PRD §7 (new implementation details, item 1).
// Enforces consistent title pattern and OG/Twitter card generation across all pages.

import type { Metadata } from "next";

const SITE_NAME = "Tulip Partners";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-default.png`;

interface BuildMetadataParams {
  title: string;
  description: string;
  path: string;
  image?: string;
  /** Use the title exactly as given, without the site name suffix. */
  exactTitle?: boolean;
  /** Ask search engines not to index or follow this page. */
  noindex?: boolean;
}

/**
 * Builds a Next.js Metadata object with canonical URL, OG, and Twitter card data.
 * Title pattern: "[Page keyword] | Tulip Partners" — pass just the keyword part,
 * this function appends the suffix.
 */
export function buildMetadata({
  title,
  description,
  path,
  image,
  exactTitle = false,
  noindex = false,
}: BuildMetadataParams): Metadata {
  const fullTitle = exactTitle ? title : `${title} | ${SITE_NAME}`;
  const url = `${SITE_URL}${path}`;
  const ogImage = image || DEFAULT_OG_IMAGE;

  return {
    title: fullTitle,
    description,
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      images: [{ url: ogImage }],
      locale: "en_KE",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}
