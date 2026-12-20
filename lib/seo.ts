// lib/seo.ts
// Metadata helper per PRD §7 (new implementation details, item 1).
// Enforces consistent title pattern and OG/Twitter card generation across all pages.

import type { Metadata } from "next";

const SITE_NAME = "Tulip Partners";
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-default.png`;
const PRODUCTION_ORIGIN = "https://tulippartners.co.ke";

/**
 * Origin used for canonical URLs. Keeps the configured production domain when
 * NEXT_PUBLIC_SITE_URL is already that domain, and never falls back to
 * localhost or a Vercel preview host.
 */
export function canonicalOrigin(): string {
  try {
    const url = new URL(SITE_URL);
    if (url.hostname === "tulippartners.co.ke" || url.hostname === "www.tulippartners.co.ke") {
      return url.origin;
    }
  } catch {
    // An unparseable site URL still needs a production canonical origin.
  }
  return PRODUCTION_ORIGIN;
}

/** Absolute canonical URL for a site path. The homepage is the bare origin. */
export function canonicalUrl(path: string): string {
  const origin = canonicalOrigin();
  if (!path || path === "/") return origin;
  return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
}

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
  const url = canonicalUrl(path);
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
