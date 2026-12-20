// lib/schema.ts
// JSON-LD schema builder per Addendum §1 and PRD §7 (new implementation details, item 2).
// Single Organization node (@id: #org) referenced everywhere else — never duplicated.

import { canonicalOrigin } from "@/lib/seo";

const SITE_URL = canonicalOrigin();

/**
 * The single Organization node for the entire site.
 * Only the root layout should render this directly; every other page
 * references it via orgRef() instead of duplicating it.
 */
export function orgNode() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#org`,
    name: "Tulip Partners Limited",
    legalName: "Tulip Partners Limited",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.svg`,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@tulippartners.co.ke",
    },
  };
}

/** Reference to the single Organization node, for use on non-root pages. */
export function orgRef() {
  return { "@id": `${SITE_URL}/#org` };
}

/** BreadcrumbList schema for any page with a defined path hierarchy. */
export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

/** FAQPage schema — reads from the same source as visible FAQ text (single source of truth). */
export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Service schema for the four service pages (Addendum §1): provider -> #org,
 * areaServed Kenya, serviceType, and hasOfferCatalog listing the deliverables.
 * The @id lets other pages (e.g. the home ItemList) reference this node.
 */
export function serviceNode(params: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  deliverables: string[];
}) {
  const url = `${SITE_URL}${params.path}`;
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: params.name,
    description: params.description,
    url,
    serviceType: params.serviceType,
    provider: orgRef(),
    areaServed: "Kenya",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${params.name} deliverables`,
      itemListElement: params.deliverables.map((deliverable) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: deliverable },
      })),
    },
  };
}

/**
 * Wraps one or more schema nodes into a single JSON-LD graph array.
 * Every page should emit exactly one <script type="application/ld+json"> using this.
 */
export function webApplicationNode(params: {
  name: string;
  description: string;
  path: string;
}) {
  const url = `${SITE_URL}${params.path}`;
  return {
    "@type": "WebApplication",
    "@id": `${url}#webapp`,
    name: params.name,
    description: params.description,
    url,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    inLanguage: "en",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "KES",
    },
    provider: orgRef(),
  };
}
export function personNode(params: {
  slug: string;
  name: string;
  jobTitle: string;
  description: string;
  linkedin: string;
  photo?: string | null;
}) {
  const url = `${SITE_URL}/team#${params.slug}`;
  return {
    "@type": "Person",
    "@id": url,
    name: params.name,
    jobTitle: params.jobTitle,
    description: params.description,
    url,
    sameAs: [params.linkedin],
    worksFor: orgRef(),
    ...(params.photo ? { image: `${SITE_URL}${params.photo}` } : {}),
  };
}

export function aboutPageNode(params: {
  name: string;
  description: string;
  path: string;
}) {
  const url = `${SITE_URL}${params.path}`;
  return {
    "@type": "AboutPage",
    "@id": `${url}#aboutpage`,
    name: params.name,
    description: params.description,
    url,
    about: orgRef(),
  };
}
export function articleNode(params: {
  type: "Article" | "BlogPosting";
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  image?: string;
}) {
  const url = `${SITE_URL}${params.path}`;
  return {
    "@type": params.type,
    "@id": `${url}#article`,
    headline: params.headline,
    description: params.description,
    url,
    mainEntityOfPage: url,
    datePublished: params.datePublished,
    dateModified: params.datePublished,
    author: orgRef(),
    publisher: orgRef(),
    ...(params.image ? { image: [params.image] } : {}),
  };
}
export function buildSchemaGraph(nodes: object[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
