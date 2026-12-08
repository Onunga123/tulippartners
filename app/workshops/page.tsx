// app/workshops/page.tsx
// Workshops per Build Spec 4.7: H1 + one-line framing -> 3 session cards (each with a
// published price signal and its own Book CTA) -> compact FAQ -> CTASection.
// Cards deep-link to /contact?session=<key>. No schema graph here (Module 10 decides).
// Title/description are DRAFT pending PRD Appendix A wording.

import Hero from "@/components/Hero";
import SessionCard from "@/components/SessionCard";
import FAQAccordion from "@/components/FAQAccordion";
import CTASection from "@/components/CTASection";
import { buildMetadata } from "@/lib/seo";
import sessionsData from "@/content/sessions.json";

export const metadata = buildMetadata({
  title: "AI Workshop in Nairobi",
  description:
    "Book a fixed-scope, fixed-price AI session: a free executive briefing, a 1-day team workshop or a 2-week readiness and policy sprint.",
  path: "/workshops",
});

// "custom" has no card: it is the Hero's primary CTA ("Request a Custom Session").
const BOOKABLE_SESSIONS = sessionsData.sessions.filter((s) => s.key !== "custom");

export default function WorkshopsPage() {
  return (
    <div className="bg-neutral-50">
      <Hero
        heading="AI workshops in Nairobi"
        subheading={"Bookable sessions \u2014 fixed scope, fixed price, immediate outcomes."}
        trustLine=""
        primaryLabel="Request a Custom Session"
        primaryHref="/contact?session=custom"
      />

      <section className="w-full">
        <div className="max-w-content mx-auto px-gutter py-section-sm">
          <div className="grid gap-6 lg:grid-cols-3">
            {BOOKABLE_SESSIONS.map((session) => (
              <SessionCard key={session.key} session={session} />
            ))}
          </div>
        </div>
      </section>

      <FAQAccordion pageKey="workshops" />

      <CTASection />
    </div>
  );
}
