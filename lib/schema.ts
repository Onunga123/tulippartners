// lib/schema.ts
// JSON-LD schema builder per Addendum section 1 and PRD section 7.
// Single Organization node (@id: #org) referenced everywhere else, never duplicated.
// Only the root layout renders orgNode(). Other pages reference it with orgRef().

import team from "@/content/team.json";
import { canonicalOrigin } from "@/lib/seo";

const SITE_URL = canonicalOrigin();
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@tulippartners.co.ke";
const PHONE_DIGITS = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
const TELEPHONE = PHONE_DIGITS ? `+${PHONE_DIGITS}` : undefined;

// Approved public address. No coordinates and no registration number are published.
const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Brookside Drive",
  addressLocality: "Westlands",
  addressRegion: "Nairobi",
  addressCountry: "KE",
};

// Profiles of a co-founder, used until company profiles exist.
const OWNER_LINKEDIN = team.members.find((m) => m.slug === "christopher-onunga")?.linkedin;
const SAME_AS = ["https://x.com/OnungaC", ...(OWNER_LINKEDIN ? [OWNER_LINKEDIN] : [])];

/** Absolute canonical URL for a site path. The home page is the bare origin. */
export function absoluteUrl(path: string): string {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** WebSite node, emitted once by the root layout. No SearchAction: the site has no search. */
export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Tulip Partners Limited",
    url: SITE_URL,
    inLanguage: "en",
    publisher: { "@id": `${SITE_URL}/#org` },
  };
}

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
    logo: `${SITE_URL}/logo-512.png`,
    sameAs: SAME_AS,
    address: ADDRESS,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: CONTACT_EMAIL,
      ...(TELEPHONE ? { telephone: TELEPHONE } : {}),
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
      item: absoluteUrl(item.path),
    })),
  };
}

/** FAQPage schema. Reads from the same source as the visible FAQ text (single source of truth). */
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
 * Service schema for the four service pages (Addendum section 1): provider -> #org,
 * areaServed Kenya, serviceType, and hasOfferCatalog listing the deliverables.
 * The @id lets other pages (for example the home ItemList) reference this node.
 */
export function serviceNode(params: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  deliverables: string[];
}) {
  const url = absoluteUrl(params.path);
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
 * A bookable session on /workshops, described as a Service with a price in KES.
 * Sessions are booked by arrangement, so availability is MadeToOrder.
 */
export function sessionServiceNode(params: {
  key: string;
  name: string;
  description: string;
  path: string;
  serviceType: string;
  price: number;
}) {
  const url = absoluteUrl(params.path);
  return {
    "@type": "Service",
    "@id": `${url}#${params.key}`,
    name: params.name,
    description: params.description,
    url,
    serviceType: params.serviceType,
    provider: orgRef(),
    areaServed: "Kenya",
    offers: {
      "@type": "Offer",
      price: String(params.price),
      priceCurrency: "KES",
      availability: "https://schema.org/MadeToOrder",
      url,
    },
  };
}

/** WebPage, CollectionPage or ContactPage node, linked to the site and optionally to #org. */
export function pageNode(params: {
  type: "WebPage" | "CollectionPage" | "ContactPage";
  name: string;
  description: string;
  path: string;
  aboutOrg?: boolean;
  mainEntityId?: string;
}) {
  const url = absoluteUrl(params.path);
  return {
    "@type": params.type,
    "@id": `${url}#webpage`,
    name: params.name,
    description: params.description,
    url,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    ...(params.aboutOrg ? { about: orgRef() } : {}),
    ...(params.mainEntityId ? { mainEntity: { "@id": params.mainEntityId } } : {}),
  };
}

/** ItemList of existing nodes (services, people), each listed by @id with a name and URL. */
export function itemListNode(params: {
  name: string;
  path: string;
  items: { type: string; id: string; name: string; url: string }[];
}) {
  return {
    "@type": "ItemList",
    "@id": `${absoluteUrl(params.path)}#itemlist`,
    name: params.name,
    itemListElement: params.items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: { "@type": item.type, "@id": item.id, name: item.name, url: item.url },
    })),
  };
}

/**
 * The single LocalBusiness node for the site. It lives on /contact only.
 * No coordinates are published. Hours are all day, every day.
 */
export function localBusinessNode() {
  return {
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#localbusiness`,
    name: "Tulip Partners Limited",
    url: SITE_URL,
    image: `${SITE_URL}/logo-512.png`,
    parentOrganization: orgRef(),
    address: ADDRESS,
    areaServed: "Kenya",
    priceRange: "KES",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    ...(TELEPHONE ? { telephone: TELEPHONE } : {}),
  };
}

export function webApplicationNode(params: {
  name: string;
  description: string;
  path: string;
}) {
  const url = absoluteUrl(params.path);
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
  const url = absoluteUrl(params.path);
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
  const url = absoluteUrl(params.path);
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

/**
 * Wraps one or more schema nodes into a single JSON-LD graph.
 * Every page emits exactly one page graph using this, next to the layout graph.
 */
export function buildSchemaGraph(nodes: object[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
