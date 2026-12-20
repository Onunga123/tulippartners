// app/workshops/page.tsx
// Workshops per Build Spec 4.7: H1 + one-line framing -> 2 session cards (each with a
// published price signal and its own Book CTA) -> compact FAQ -> CTASection.
// Cards deep-link to /contact?session=<key>. Schema (sessions, FAQ, breadcrumbs) added in Module 10.
// Title and description approved in Module 9. Two cards, not the three in Build Spec 4.7:
// owner-approved deviation. Only sessions with listedOnWorkshops: true are shown.

import Hero from "@/components/Hero";
import SessionCard from "@/components/SessionCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQAccordion, { getFaqs } from "@/components/FAQAccordion";
import CTASection from "@/components/CTASection";
import { buildMetadata } from "@/lib/seo";
import { getPriceItem } from "@/lib/pricing";
import { absoluteUrl, breadcrumb, buildSchemaGraph, faqSchema, itemListNode, sessionServiceNode } from "@/lib/schema";
import sessionsData from "@/content/sessions.json";

export const metadata = buildMetadata({
  title: "AI Workshops for Organisations in Kenya | Tulip Partners",
  description:
    "Book a fixed-scope AI session: a free executive briefing or a one-day AI Opportunity Workshop for up to 15 people.",
  path: "/workshops",
  exactTitle: true,
});

// Only the two approved workshop offerings are shown (listedOnWorkshops in content/sessions.json).
// Custom enquiries go through the hero button (Request a Custom Session).
const BOOKABLE_SESSIONS = sessionsData.sessions.filter((s) => s.listedOnWorkshops);

const PATH = "/workshops";

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Workshops", path: PATH },
];

// Workshops graph per Addendum section 1: an ItemList of the listed sessions (each a Service
// with its price in KES), the FAQPage that mirrors the visible FAQ, and the breadcrumb.
const schema = buildSchemaGraph([
  itemListNode({
    name: "Tulip Partners AI workshops and sessions",
    path: PATH,
    items: BOOKABLE_SESSIONS.map((session) => ({
      type: "Service",
      id: `${absoluteUrl(PATH)}#${session.key}`,
      name: session.name,
      url: absoluteUrl(PATH),
    })),
  }),
  ...BOOKABLE_SESSIONS.map((session) =>
    sessionServiceNode({
      key: session.key,
      name: session.name,
      description: (session as { description?: string }).description ?? session.deliverable,
      path: PATH,
      serviceType: "AI workshop",
      price: getPriceItem(session.key).amount ?? 0,
    }),
  ),
  faqSchema(getFaqs("workshops")),
  breadcrumb(BREADCRUMBS),
]);

export default function WorkshopsPage() {
  return (
    <div className="bg-neutral-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="max-w-content mx-auto px-gutter pt-6">
        <Breadcrumbs items={BREADCRUMBS} withSchema={false} />
      </div>
      <Hero
        heading="AI workshops for organisations in Kenya"
        subheading="Explore practical AI sessions for your organisation, from a free executive briefing to a focused, one-day AI Opportunity Workshop."
        trustLine=""
        primaryLabel="Request a Custom Session"
        primaryHref="/contact?session=custom"
      />

      <section className="w-full">
        <div className="max-w-content mx-auto px-gutter py-section-sm">
          <div className="grid gap-6 md:grid-cols-2">
            {BOOKABLE_SESSIONS.map((session) => (
              <SessionCard key={session.key} session={session} />
            ))}
          </div>
        </div>
      </section>

      <FAQAccordion pageKey="workshops" />

      <CTASection />
    </div>
  );
}
