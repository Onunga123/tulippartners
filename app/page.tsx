// app/page.tsx
// TEMPORARY: Module 2 integration test page. Replaced in Module 3.
import CTASection from "@/components/CTASection";
import ServiceCard from "@/components/ServiceCard";
import ProcessSteps from "@/components/ProcessSteps";
import DeliverablesList from "@/components/DeliverablesList";
import FAQAccordion from "@/components/FAQAccordion";
import TestimonialCard from "@/components/TestimonialCard";
import LogoStrip from "@/components/LogoStrip";
import StatBlock from "@/components/StatBlock";
import CaseStudyCard from "@/components/CaseStudyCard";
import PostCard from "@/components/PostCard";
import IndustryCard from "@/components/IndustryCard";
import TeamMemberCard from "@/components/TeamMemberCard";
import ContactForm from "@/components/ContactForm";

const PLACEHOLDER_LOGO =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="48"><rect width="120" height="48" fill="#D6D6D3"/></svg>',
  );

const LOGOS = [
  { name: "Placeholder Client One", src: PLACEHOLDER_LOGO },
  { name: "Placeholder Client Two", src: PLACEHOLDER_LOGO },
  { name: "Placeholder Client Three", src: PLACEHOLDER_LOGO },
];

function Caption({ children }: { children: string }) {
  return (
    <p className="max-w-content mx-auto px-gutter pt-section-sm text-small font-semibold text-brand-600">
      TEST: {children}
    </p>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <div className="max-w-content mx-auto px-gutter py-section-sm">
        <h1 className="text-display font-semibold text-neutral-900">
          Module 2 component test page (temporary)
        </h1>
      </div>

      <Caption>ServiceCard x2: first has an icon, second does not</Caption>
      <div className="max-w-content mx-auto px-gutter py-section-sm">
        <div className="grid gap-6 sm:grid-cols-2">
          <ServiceCard
            title="A board-ready AI strategy"
            description="Decide where AI genuinely pays off, with a prioritised roadmap and ROI."
            href="/services/ai-strategy"
            serviceName="ai-strategy"
            icon={<span>1</span>}
          />
          <ServiceCard
            title="Teams trained on your own work"
            description="Role-based training built on your documents, tools and cases."
            href="/services/ai-training"
            serviceName="ai-training"
          />
        </div>
      </div>

      <Caption>ProcessSteps: 4 numbered steps</Caption>
      <ProcessSteps />

      <Caption>DeliverablesList: checkmark list</Caption>
      <DeliverablesList
        items={[
          "Internal AI use policy",
          "Data-protection alignment review",
          "AI risk register",
          "Board briefing pack",
        ]}
      />

      <Caption>FAQAccordion: 6 closed items from faqs.json (ai-governance)</Caption>
      <FAQAccordion pageKey="ai-governance" />

      <Caption>TestimonialCard: no photo, so initials avatar</Caption>
      <div className="max-w-content mx-auto px-gutter py-section-sm">
        <div className="max-w-prose">
          <TestimonialCard
            quote="Placeholder testimonial text for layout verification only."
            name="Jane Placeholder"
            title="Programme Director"
            organisation="Placeholder NGO"
          />
        </div>
      </div>

      <Caption>LogoStrip with 3 logos: should render</Caption>
      <LogoStrip logos={LOGOS} />

      <Caption>LogoStrip with 2 logos: must render NOTHING below this line</Caption>
      <LogoStrip logos={LOGOS.slice(0, 2)} />

      <Caption>StatBlock: default variant, then metrics variant</Caption>
      <StatBlock
        stats={[
          { value: "Board-ready AI strategy", label: "Strategy" },
          { value: "Team trained on your documents", label: "Training" },
          { value: "Signed-off policy in 2 weeks", label: "Governance" },
        ]}
      />
      <StatBlock
        variant="metrics"
        stats={[
          { value: "120", label: "Hours saved" },
          { value: "40%", label: "Cost reduced" },
          { value: "85", label: "People trained" },
        ]}
      />

      <Caption>CaseStudyCard, PostCard, IndustryCard</Caption>
      <div className="max-w-content mx-auto px-gutter py-section-sm">
        <div className="grid gap-6 sm:grid-cols-3">
          <CaseStudyCard
            sector="NGO"
            headline="Reporting time cut for a Nairobi-based NGO"
            metric={{ value: "120 hrs", label: "saved per quarter" }}
            href="/case-studies/placeholder"
          />
          <PostCard
            title="How Kenyan organisations can adopt AI safely"
            tag="Governance"
            readTime="6 min read"
            href="/insights/placeholder"
          />
          <IndustryCard
            name="NGOs and Development"
            description="AI for M and E, donor compliance and small teams."
            href="/industries/ngos-development"
          />
        </div>
      </div>

      <Caption>TeamMemberCard: default, then compact</Caption>
      <div className="max-w-content mx-auto px-gutter py-section-sm">
        <div className="grid gap-6 sm:grid-cols-2">
          <TeamMemberCard
            name="Alex Placeholder"
            role="Founder and Principal"
            bio="Placeholder biography text for layout verification only."
            credentials={["Placeholder Certification A", "Placeholder Certification B"]}
            linkedinUrl="https://www.linkedin.com/"
          />
          <TeamMemberCard
            variant="compact"
            name="Sam Placeholder"
            role="Advisory Board"
            bio="Placeholder advisory biography."
            credentials={["Placeholder Credential"]}
            linkedinUrl="https://www.linkedin.com/"
          />
        </div>
      </div>

      <Caption>ContactForm: validation, failure states, honeypot</Caption>
      <div className="max-w-content mx-auto px-gutter py-section-sm">
        <ContactForm />
      </div>

      <Caption>CTASection</Caption>
      <CTASection />
    </main>
  );
}
