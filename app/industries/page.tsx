// app/industries/page.tsx
// Industries hub per Build Spec and PRD Module 9. Sector cards come from content/industries.
// One JSON-LD graph per page: CollectionPage + BreadcrumbList. Breadcrumbs does not emit its own.
// Sector copy is approved in each MDX file (copyStatus) against the commercial catalogue.

import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import IndustryCard from "@/components/IndustryCard";
import CTASection from "@/components/CTASection";
import { getIndustries } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { breadcrumb, buildSchemaGraph, pageNode } from "@/lib/schema";

const PATH = "/industries";

export const metadata = buildMetadata({
  title: "AI Services by Sector | Tulip Partners",
  description:
    "Tailored AI strategy, training and governance for NGOs & development organisations and Kenyan SMEs.",
  path: PATH,
  exactTitle: true,
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Industries", path: PATH },
];

// Hub graph: a CollectionPage plus the breadcrumb, in one graph.
const schema = buildSchemaGraph([
  pageNode({
    type: "CollectionPage",
    name: "AI services by sector",
    description: String(metadata.description),
    path: PATH,
  }),
  breadcrumb(BREADCRUMBS),
]);

// Scope wording only, no prices. Prices are shown on each sector page from content/pricing.json.
const SERVICE_OVERVIEW = [
  {
    name: "AI Training",
    description:
      "Practical training for your people, through online and in-person masterclasses and team training.",
  },
  {
    name: "AI Readiness and Strategy Assessment",
    description:
      "A review of how ready your organisation is for AI, with prioritised opportunities and a practical 90-day implementation roadmap. It is a separate service from the full strategy and governance development.",
  },
  {
    name: "AI Strategy and Governance Development",
    description:
      "Builds on the assessment with a detailed AI strategy, a governance framework and organisational AI usage policy, and a 12-month implementation roadmap.",
  },
  {
    name: "AI Implementation and Automation",
    description:
      "Building and deploying AI assistants and automations for the workflows you choose.",
  },
  {
    name: "AI Advisory and Continuous Support",
    description:
      "Ongoing monthly support to help your team adopt and manage AI once it is in place.",
  },
];

export default function IndustriesPage() {
  const industries = getIndustries();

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
        heading="AI for your sector"
        subheading="Choose the page that fits your organisation to see what we offer, what it covers and what it costs."
        trustLine=""
      />

      <section className="w-full">
        <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col gap-8">
          <SectionHeading
            heading="Choose your sector"
            subheading="Each page covers the services, pricing and questions most relevant to your organisation."
          />
          <ul className="grid gap-6 md:grid-cols-2">
            {industries.map((industry) => (
              <li key={industry.slug} className="flex min-w-0 flex-col [&>a]:flex-1">
                <IndustryCard
                  name={industry.name}
                  description={industry.cardDescription}
                  href={`/industries/${industry.slug}`}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="w-full">
        <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col gap-8">
          <SectionHeading
            heading="How our services fit together"
            subheading="Each service has its own scope, so you can start where it makes sense for your organisation."
          />
          <ul className="grid gap-6 md:grid-cols-2">
            {SERVICE_OVERVIEW.map((service) => (
              <li key={service.name} className="min-w-0">
                <article className="flex h-full min-w-0 flex-col gap-2 rounded-lg border border-neutral-300 bg-white p-6 shadow-card">
                  <h3 className="text-h3 font-semibold text-neutral-900">
                    {service.name}
                  </h3>
                  <p className="text-small text-neutral-600">
                    {service.description}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
