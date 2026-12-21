// app/services/ai-governance/page.tsx
// AI Governance service page per Build Spec §4.6 and PRD Appendix B §4.
// One JSON-LD graph (Service + FAQPage + BreadcrumbList) per Addendum §1.
// Uses the default firm-wide ProcessSteps: Appendix B gives no governance-specific steps.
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

const PATH = "/services/ai-governance";
const DESCRIPTION =
  "AI policies and a review of AI data practices against the Kenya Data Protection Act and ODPC guidance. Not ODPC registration or a compliance guarantee.";

export const metadata = buildMetadata({
  title: "AI Governance & Compliance Consulting in Kenya",
  description: DESCRIPTION,
  path: PATH,
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "AI Governance", path: PATH },
];

const DELIVERABLES = [
  "An internal AI use policy for staff, written in plain language",
  "A review of AI-related personal-data practices against the Kenya Data Protection Act and published ODPC guidance (this is not ODPC registration or a guarantee of compliance)",
  "An AI risk register, covering each use case",
  "A briefing pack for your board and executives",
  "Rollout support: communicating with staff and a process for recording their acknowledgement",
];

const WHY_NOW = [
  "Unmonitored use of AI by staff exposes you to data-protection risk.",
  "Clients and donors increasingly ask for AI policies.",
  "Governance costs less than responding to an incident.",
];

const AUDIENCE = [
  "Boards and executives",
  "Compliance and data-protection leads",
  "NGO leaders (donor compliance)",
  "HR",
];

const STEPS = [
  {
    title: "Review",
    description: "We review how staff use AI and handle personal data.",
  },
  {
    title: "Write",
    description: "We write the policy and the risk register.",
  },
  {
    title: "Brief",
    description: "We brief the board.",
  },
  {
    title: "Roll out",
    description: "We roll out the policy, with staff acknowledgement.",
  },
];

export default function AIGovernancePage() {
  const schema = buildSchemaGraph([
    serviceNode({
      name: "AI Governance & Compliance",
      description: DESCRIPTION,
      path: PATH,
      serviceType: "AI governance and compliance consulting",
      deliverables: DELIVERABLES,
    }),
    faqSchema(getFaqs("ai-governance")),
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
        heading="AI governance & compliance consulting in Kenya"
        subheading="Your staff may already be using AI. We can help you write an internal AI policy and review your personal-data practices against the Data Protection Act and published Office of the Data Protection Commissioner (ODPC) guidance. This review does not register you with the ODPC, nor does it make your use of AI compliant."
        trustLine=""
      />

      <DeliverablesList items={DELIVERABLES} />

      <section className="w-full">
        <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col gap-6">
          <SectionHeading heading="Why now" />
          <ul className="max-w-prose list-disc space-y-2 pl-5 text-body text-neutral-900">
            {WHY_NOW.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
        </div>
      </section>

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
            Building a strategy? Governance belongs in it.{" "}
            <Link
              href="/services/ai-strategy"
              className="font-semibold text-brand-600 hover:text-brand-700"
            >
              See AI strategy &rarr;
            </Link>
          </p>
        </div>
      </section>

      <FAQAccordion pageKey="ai-governance" />

      <CTASection />
    </div>
  );
}
