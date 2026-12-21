// app/services/ai-strategy/page.tsx
// AI Strategy service page per Build Spec §4.3 and PRD Appendix B §1.
// One JSON-LD graph (Service + FAQPage + BreadcrumbList) per Addendum §1.
// Proof section (testimonial / case study) is added once real content exists (B2).

import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import DeliverablesList from "@/components/DeliverablesList";
import SectionHeading from "@/components/SectionHeading";
import ProcessSteps from "@/components/ProcessSteps";
import FAQAccordion, { getFaqs } from "@/components/FAQAccordion";
import CTASection from "@/components/CTASection";
import { buildMetadata } from "@/lib/seo";
import {
  breadcrumb,
  buildSchemaGraph,
  faqSchema,
  serviceNode,
} from "@/lib/schema";

const PATH = "/services/ai-strategy";
const DESCRIPTION =
  "A board-ready AI strategy in weeks: audits, tool selection and ROI prioritisation for Kenyan organisations. Book a free executive briefing.";

export const metadata = buildMetadata({
  title: "AI Strategy Consulting in Kenya",
  description: DESCRIPTION,
  path: PATH,
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "AI Strategy", path: PATH },
];

const DELIVERABLES = [
  "An audit of AI opportunities across your workflows",
  "A shortlist of tools and applications, with the cost and effort of each option",
  "A prioritised roadmap separating quick wins from 12-month bets",
  "A return on investment (ROI) model for each initiative",
  "A strategy document ready for your board",
];

const AUDIENCE = [
  "CEOs and boards",
  "Finance leads",
  "Heads of programmes and delivery",
  "Operations managers",
];

// Deploy and Defend wording is owner input (B7); neutral placeholder wording until signed off.
const STEPS = [
  {
    title: "Diagnose",
    description: "A workflow audit, usually lasting one to two weeks.",
  },
  {
    title: "Decide",
    description: "A prioritised roadmap with the ROI of each initiative.",
  },
  {
    title: "Deploy",
    description: "A handover to implementation when you are ready to build.",
  },
  {
    title: "Defend",
    description: "Pair the strategy with an AI policy and risk controls.",
  },
];

export default function AIStrategyPage() {
  const schema = buildSchemaGraph([
    serviceNode({
      name: "AI Strategy & Roadmapping",
      description: DESCRIPTION,
      path: PATH,
      serviceType: "AI strategy consulting",
      deliverables: DELIVERABLES,
    }),
    faqSchema(getFaqs("ai-strategy")),
    breadcrumb(BREADCRUMBS),
  ]);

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
        heading="AI strategy consulting in Kenya"
        subheading="Most organisations do not need more AI tools. They need a decision. We help you choose where AI genuinely pays off, explain it in plain language and give you a document ready for your board."
        trustLine=""
      />

      <DeliverablesList items={DELIVERABLES} />

      <section className="w-full">
        <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col gap-6">
          <SectionHeading heading="Who it is for" />
          <ul className="flex flex-wrap gap-3">
            {AUDIENCE.map((person) => (
              <li
                key={person}
                className="rounded-lg bg-brand-50 px-3 py-1 text-small font-semibold text-brand-700"
              >
                {person}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcessSteps heading="How it works" steps={STEPS} />

      <section className="w-full">
        <div className="max-w-content mx-auto px-gutter pb-section-sm">
          <p className="max-w-prose text-body text-neutral-900">
            Strategy without governance carries risk. Most clients combine the two.{" "}
            <Link
              href="/services/ai-governance"
              className="font-semibold text-brand-600 hover:text-brand-700"
            >
              See AI governance &rarr;
            </Link>
          </p>
        </div>
      </section>

      <FAQAccordion pageKey="ai-strategy" />

      <CTASection />
    </div>
  );
}
