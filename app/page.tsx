// app/page.tsx
// Home page per Build Spec §4.1. Layout already provides <main id="main-content">,
// so this page uses a <div> root (no nested <main>).
// Homepage metadata uses the shared helper so this page has one canonical URL.
// The home schema graph is emitted by the root layout.

import Hero from "@/components/Hero";
import LogoStrip, { type Logo } from "@/components/LogoStrip";
import ServiceCard from "@/components/ServiceCard";
import ProcessSteps from "@/components/ProcessSteps";
import StatBlock from "@/components/StatBlock";
import PrimaryCTA from "@/components/PrimaryCTA";
import CTASection from "@/components/CTASection";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, buildSchemaGraph, itemListNode, pageNode } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "AI Strategy, Training & Governance Consultancy in Kenya | Tulip Partners",
  description:
    "Tulip Partners helps Kenyan SMEs, NGOs and institutions adopt AI with strategy, skills, working systems and compliance. Book a free executive briefing.",
  path: "/",
  exactTitle: true,
});

const SERVICE_ITEMS = [
  { name: "AI Strategy & Roadmapping", path: "/services/ai-strategy" },
  { name: "AI Training", path: "/services/ai-training" },
  { name: "AI Implementation", path: "/services/ai-implementation" },
  { name: "AI Governance & Compliance", path: "/services/ai-governance" },
];

// Home graph per Addendum section 1: a WebPage that references #org, plus an ItemList
// of the four services, each pointing at its Service @id. No FAQPage on the home page.
const schema = buildSchemaGraph([
  pageNode({
    type: "WebPage",
    name: String(metadata.title),
    description: String(metadata.description),
    path: "/",
    aboutOrg: true,
  }),
  itemListNode({
    name: "Tulip Partners services",
    path: "/",
    items: SERVICE_ITEMS.map((service) => ({
      type: "Service",
      id: `${absoluteUrl(service.path)}#service`,
      name: service.name,
      url: absoluteUrl(service.path),
    })),
  }),
]);

// Empty until 3+ real client/partner logos exist; LogoStrip renders nothing below 3.
const LOGOS: Logo[] = [];

export default function HomePage() {
  return (
    <div className="bg-neutral-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Hero />

      <LogoStrip logos={LOGOS} />

      <section className="w-full">
        <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col gap-8">
          <h2 className="text-h2 font-semibold text-neutral-900">
            Four ways we help
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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

      <div className="bg-white">
        <ProcessSteps />
      </div>

      <StatBlock
        variant="metrics"
        heading="What you walk away with"
        stats={[
          { value: "Board-ready AI strategy", label: "Strategy" },
          { value: "Training on the published curriculum", label: "Training" },
          { value: "AI policy and risk controls", label: "Governance" },
        ]}
      />

      <section className="w-full bg-brand-50">
        <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col items-center gap-4 text-center">
          <h2 className="text-h2 font-semibold text-neutral-900">
            How AI-ready is your organisation?
          </h2>
          <p className="max-w-prose text-small text-neutral-600">
            Score yourself in 3 minutes across tools, policy, data privacy and
            workflows. No email required to see your result.
          </p>
          <PrimaryCTA
            label="Take the 3-Minute Readiness Check"
            href="/ai-readiness-assessment"
            ctaLocation="readiness_banner"
            variant="secondary"
          />
        </div>
      </section>

      <CTASection showWhatsApp secondary={null} />
    </div>
  );
}
