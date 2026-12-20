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
import { formatPrice, getPriceItem, getPricingGroups } from "@/lib/pricing";
import {
  breadcrumb,
  buildSchemaGraph,
  faqSchema,
  serviceNode,
} from "@/lib/schema";

const PATH = "/services/ai-training";
const DESCRIPTION =
  "AI training for organisations across Kenya: online and in-person masterclasses, plus corporate and NGO training. Pricing from KSh 25,000 per participant.";

export const metadata = buildMetadata({
  title: "AI Training for Organisations in Kenya | Tulip Partners",
  exactTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "AI Training", path: PATH },
];

// Approved training catalogue. Names and prices come from content/pricing.json through lib/pricing.ts.
// Delivery lines follow the approved national positioning and make no claim of offices or guaranteed on-site availability.
const TRAINING_OPTIONS = [
  {
    id: "online-masterclass",
    delivery: "Available to participants and organisations across Kenya.",
  },
  {
    id: "in-person-masterclass",
    delivery: "Held at agreed locations, subject to delivery arrangements.",
  },
  {
    id: "corporate-training",
    delivery: "Available to organisations throughout Kenya.",
  },
  {
    id: "ngo-training",
    delivery: "Available to NGOs and development organisations throughout Kenya.",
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
  const options = TRAINING_OPTIONS.map((option) => ({
    ...option,
    item: getPriceItem(option.id),
  }));
  // The curriculum is stored once, on the training group in pricing.json.
  const trainingGroup = getPricingGroups("ngo").find((group) => group.id === "training");
  const curriculum = trainingGroup?.curriculum ?? [];

  const schema = buildSchemaGraph([
    serviceNode({
      name: "AI Training",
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
        heading="AI training for organisations in Kenya"
        subheading="We don't do generic AI seminars. We audit how your people actually work, then train them on your own documents, tools and cases — so skills survive Monday morning."
        trustLine=""
      />

      <section className="w-full">
        <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col gap-8">
          <SectionHeading
            heading="Training options and pricing"
            subheading="Prices are in Kenyan shillings (KSh)."
          />
          <ul className="grid gap-6 md:grid-cols-2">
            {options.map(({ item, delivery }) => (
              <li key={item.id} className="min-w-0">
                <article className="flex h-full min-w-0 flex-col gap-3 rounded-lg border border-neutral-300 bg-white p-6 shadow-card">
                  <h3 className="text-h3 font-semibold text-neutral-900">
                    {item.name}
                  </h3>
                  <p className="text-h3 text-brand-700">{formatPrice(item)}</p>
                  {item.condition ? (
                    <p className="text-small text-neutral-600">{item.condition}</p>
                  ) : null}
                  <p className="text-small text-neutral-900">{delivery}</p>
                  {item.note ? (
                    <p className="text-small text-neutral-600">{item.note}</p>
                  ) : null}
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {curriculum.length > 0 ? (
        <section className="w-full">
          <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col gap-6">
            <SectionHeading
              heading={trainingGroup?.curriculumTitle ?? "Masterclass curriculum"}
            />
            <ul className="flex max-w-prose list-disc flex-col gap-2 pl-6 text-body text-neutral-600">
              {curriculum.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="w-full">
        <div className="max-w-content mx-auto px-gutter pb-section-sm">
          <p className="max-w-prose text-body text-neutral-900">
            Looking for pricing and services for your sector? See{" "}
            <Link
              href="/industries/ngos-development"
              className="font-semibold text-brand-600 hover:text-brand-700"
            >
              NGOs and development organisations
            </Link>{" "}
            or{" "}
            <Link
              href="/industries/smes"
              className="font-semibold text-brand-600 hover:text-brand-700"
            >
              Kenyan SMEs
            </Link>
            .
          </p>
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
