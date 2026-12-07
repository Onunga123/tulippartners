// app/services/ai-training/page.tsx
// AI Training service page per Build Spec §4.4 and PRD Appendix B §2.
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

const PATH = "/services/ai-training";
const DESCRIPTION =
  "Role-based AI training built on your own documents — for teams and executives in Nairobi and across Kenya. See formats and book a session.";

export const metadata = buildMetadata({
  title: "Corporate AI Training in Kenya",
  description: DESCRIPTION,
  path: PATH,
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "AI Training", path: PATH },
];

const FORMATS = [
  {
    title: "On-site team workshop",
    description:
      "One day, in-house, on your own documents. Every participant leaves with working assistants.",
  },
  {
    title: "Live online series",
    description:
      "Two-hour sessions over several weeks, recorded, for distributed teams.",
  },
  {
    title: "Executive accelerator",
    description:
      "One-on-one coaching for leaders who must steer an AI programme, not just use the tools.",
  },
];

// Derived only from the Appendix B training skeleton; owner to confirm under B7.
const DELIVERABLES = [
  "Skills and process audit before any lesson is written",
  "Custom curriculum built on your real work",
  "Training on your own documents, tools and cases",
  "Working AI assistants for every workshop participant",
  "Follow-up support after training",
];

const AUDIENCE = [
  "Finance teams",
  "HR & admin",
  "Communications and M&E",
  "Leadership",
];

// Delivery follow-up wording is owner input (B7); neutral placeholder wording until signed off.
const STEPS = [
  {
    title: "Assess",
    description:
      "A skills and process audit before a lesson is written.",
  },
  {
    title: "Design",
    description: "A custom curriculum built on your real work.",
  },
  {
    title: "Deliver",
    description: "Training, plus follow-up support so skills stick.",
  },
];

export default function AITrainingPage() {
  const schema = buildSchemaGraph([
    serviceNode({
      name: "Corporate AI Training",
      description: DESCRIPTION,
      path: PATH,
      serviceType: "AI training",
      deliverables: DELIVERABLES,
    }),
    faqSchema(getFaqs("ai-training")),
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
        heading="Corporate AI training in Kenya"
        subheading="We don't do generic AI seminars. We audit how your people actually work, then train them on your own documents, tools and cases — so skills survive Monday morning."
        trustLine=""
      />

      <section className="w-full">
        <div className="max-w-content mx-auto px-gutter py-section-sm">
          <div className="grid gap-6 lg:grid-cols-3">
            {FORMATS.map((format) => (
              <article
                key={format.title}
                className="flex min-w-0 flex-col gap-3 rounded-lg border border-neutral-300 bg-white p-6 shadow-card"
              >
                <h2 className="text-h3 font-semibold text-neutral-900">
                  {format.title}
                </h2>
                <p className="text-small text-neutral-600">
                  {format.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <DeliverablesList items={DELIVERABLES} />

      <section className="w-full">
        <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col gap-6">
          <SectionHeading heading="Who it's for" />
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
            Prefer a fixed, bookable session?{" "}
            <Link
              href="/workshops"
              className="font-semibold text-brand-600 hover:text-brand-700"
            >
              See workshops &rarr;
            </Link>
          </p>
        </div>
      </section>

      <FAQAccordion pageKey="ai-training" />

      <CTASection />
    </div>
  );
}
