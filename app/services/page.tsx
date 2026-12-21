// app/services/page.tsx
// Services hub per Build Spec §4.2: H1 + short intro -> four ServiceCards -> ProcessSteps -> CTASection.
// Metadata per PRD Appendix A. One JSON-LD graph: a CollectionPage (Addendum section 1, hubs).

import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import ProcessSteps from "@/components/ProcessSteps";
import CTASection from "@/components/CTASection";
import { buildMetadata } from "@/lib/seo";
import { buildSchemaGraph, pageNode } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "AI Consulting Services in Kenya",
  description:
    "Four services, one partner: AI strategy, training, implementation and governance for Kenyan organisations. Book a free 90-minute briefing.",
  path: "/services",
});

// Hub graph: one CollectionPage node. The layout block carries Organization and WebSite.
const schema = buildSchemaGraph([
  pageNode({
    type: "CollectionPage",
    name: "AI consulting services",
    description: String(metadata.description),
    path: "/services",
  }),
]);
export default function ServicesPage() {
  return (
    <div className="bg-neutral-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Hero
        heading="AI consulting services from start to finish"
        subheading="Four services from one partner: AI strategy, training, implementation and governance for Kenyan organisations. Choose the one you need now, or start with a free briefing and we will help you decide."
        trustLine=""
      />

      <section className="w-full">
        <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col gap-8">
          <SectionHeading heading="Our four services" />
          <div className="grid gap-6 md:grid-cols-2">
            <ServiceCard
              title="Know where AI pays off"
              description="Get a prioritised roadmap with return on investment (ROI), so that you invest in the right things first."
              href="/services/ai-strategy"
              serviceName="ai-strategy"
            />
            <ServiceCard
              title="Teams that use AI on real work"
              description="Online and in-person AI masterclasses, as well as corporate and NGO training, for organisations across Kenya."
              href="/services/ai-training"
              serviceName="ai-training"
            />
            <ServiceCard
              title="AI built into your workflows"
              description="Automations, internal assistants and integrations that run in daily use."
              href="/services/ai-implementation"
              serviceName="ai-implementation"
            />
            <ServiceCard
              title="Responsible AI you can defend"
              description="An internal AI policy, and a review against the Data Protection Act and published Office of the Data Protection Commissioner (ODPC) guidance. This is not a guarantee of compliance."
              href="/services/ai-governance"
              serviceName="ai-governance"
            />
          </div>
        </div>
      </section>

      <ProcessSteps />

      <CTASection />
    </div>
  );
}
