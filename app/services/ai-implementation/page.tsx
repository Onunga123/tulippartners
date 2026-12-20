// app/services/ai-implementation/page.tsx
// AI Implementation service page per Build Spec §4.5 and PRD Appendix B §3.
// One JSON-LD graph (Service + FAQPage + BreadcrumbList) per Addendum §1.
// Proof section (testimonial / case study) is added once real content exists (B2).

import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import DeliverablesList from "@/components/DeliverablesList";
import ProcessSteps from "@/components/ProcessSteps";
import FAQAccordion, { getFaqs } from "@/components/FAQAccordion";
import CTASection from "@/components/CTASection";
import SectionHeading from "@/components/SectionHeading";
import PrimaryCTA from "@/components/PrimaryCTA";
import { formatPrice, getPriceItem } from "@/lib/pricing";
import { buildMetadata } from "@/lib/seo";
import {
  breadcrumb,
  buildSchemaGraph,
  faqSchema,
  serviceNode,
} from "@/lib/schema";

const PATH = "/services/ai-implementation";
const DESCRIPTION =
  "We deploy AI into your real workflows — automations, internal agents, system integrations. Book a free executive briefing.";

export const metadata = buildMetadata({
  title: "AI Implementation & Automation Consulting in Kenya",
  description: DESCRIPTION,
  path: PATH,
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "AI Implementation", path: PATH },
];

// Integration examples are owner input (B7); generic examples until signed off.
const DELIVERABLES = [
  "Workflow automation (reports, communications, data entry)",
  "Internal AI assistants trained on your documents",
  "Integrations with your existing systems, such as spreadsheets, ERP and CRM",
  "Handover documentation and a staff walkthrough",
  "A measurable baseline versus after-state",
];

// Support wording is owner input (B7); neutral placeholder wording until signed off.
const STEPS = [
  {
    title: "Diagnose",
    description: "Process mapping and a feasibility check.",
  },
  {
    title: "Pilot",
    description: "One workflow, fixed scope, measured results.",
  },
  {
    title: "Deploy",
    description: "Rollout and integration into your systems.",
  },
  {
    title: "Support",
    description: "Handover and support after go-live.",
  },
];

export default function AIImplementationPage() {
  // Price, scope and note come from content/pricing.json through lib/pricing.ts.
  const sprint = getPriceItem("implementation-sprint");

  const schema = buildSchemaGraph([
    serviceNode({
      name: "AI Implementation",
      description: DESCRIPTION,
      path: PATH,
      serviceType: "AI implementation and automation consulting",
      deliverables: DELIVERABLES,
    }),
    faqSchema(getFaqs("ai-implementation")),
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
        heading="AI implementation & automation in Kenya"
        subheading="Training changes what people know. Implementation changes what your business does. We build and integrate AI into the systems you already run."
        trustLine=""
      />

      <DeliverablesList items={DELIVERABLES} />

      <ProcessSteps heading="How it works" steps={STEPS} />

      <section className="w-full">
        <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col gap-6">
          <SectionHeading
            heading={sprint.name}
            subheading="A time-bound engagement that delivers a working solution for an agreed use case."
          />
          <article className="flex min-w-0 max-w-prose flex-col gap-3 rounded-lg border border-neutral-300 bg-white p-6 shadow-card">
            <p className="text-h3 text-brand-700">{formatPrice(sprint)}</p>
            {sprint.scope ? (
              <ul className="flex list-disc flex-col gap-1 pl-5 text-small text-neutral-900">
                {sprint.scope.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            ) : null}
            {sprint.note ? (
              <p className="text-small text-neutral-600">{sprint.note}</p>
            ) : null}
          </article>
          <div>
            <PrimaryCTA
              label="Enquire about the Two-Week AI Implementation Sprint"
              href="/contact?session=implementation-sprint"
              ctaLocation="implementation_sprint"
              variant="secondary"
            />
          </div>
        </div>
      </section>

      <FAQAccordion pageKey="ai-implementation" />

      <CTASection />
    </div>
  );
}
