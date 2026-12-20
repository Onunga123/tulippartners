// app/services/page.tsx
// Services hub per Build Spec §4.2: H1 + short intro -> four ServiceCards -> ProcessSteps -> CTASection.
// Metadata per PRD Appendix A. No schema graph here: Addendum §1 does not list the hub (Module 10 decides).

import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import ProcessSteps from "@/components/ProcessSteps";
import CTASection from "@/components/CTASection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI Consulting Services in Kenya",
  description:
    "Four services, one partner: AI strategy, training, implementation and governance for Kenyan organisations. Book a free 90-minute briefing.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div className="bg-neutral-50">
      <Hero
        heading="AI consulting services, end to end"
        subheading="Four services, one partner: AI strategy, training, implementation and governance for Kenyan organisations. Pick the one you need now, or start with a free briefing and we will help you choose."
        trustLine=""
      />

      <section className="w-full">
        <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col gap-8">
          <SectionHeading heading="Our four services" />
          <div className="grid gap-6 md:grid-cols-2">
            <ServiceCard
              title="Know where AI pays off"
              description="A prioritised roadmap with ROI, so you invest in the right things first."
              href="/services/ai-strategy"
              serviceName="ai-strategy"
            />
            <ServiceCard
              title="Teams that use AI on real work"
              description="Online and in-person AI masterclasses, plus corporate and NGO training, for organisations across Kenya."
              href="/services/ai-training"
              serviceName="ai-training"
            />
            <ServiceCard
              title="AI built into your workflows"
              description="Automations, internal assistants and integrations that run in production."
              href="/services/ai-implementation"
              serviceName="ai-implementation"
            />
            <ServiceCard
              title="Responsible AI you can defend"
              description="Internal AI policy and a review against the Data Protection Act and published ODPC guidance. Not a compliance guarantee."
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
