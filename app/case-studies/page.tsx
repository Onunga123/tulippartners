import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import CaseStudyListCard from "@/components/CaseStudyListCard";
import ContentEmptyState from "@/components/ContentEmptyState";
import CTASection from "@/components/CTASection";
import { buildMetadata } from "@/lib/seo";
import { buildSchemaGraph, breadcrumb, pageNode } from "@/lib/schema";
import { getCaseStudies } from "@/lib/content";

const PATH = "/case-studies";

export const metadata = buildMetadata({
  title: "AI Consulting Case Studies in Kenya | Tulip Partners",
  exactTitle: true,
  description:
    "Real outcomes: how Kenyan organisations cut reporting time, trained teams and deployed AI safely. See the results.",
  path: PATH,
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Case studies", path: PATH },
];

const schema = buildSchemaGraph([
  pageNode({
    type: "CollectionPage",
    name: "AI consulting case studies",
    description: String(metadata.description),
    path: PATH,
  }),
  breadcrumb(BREADCRUMBS),
]);

const EMPTY_HEADING = "Case studies coming soon";
const EMPTY_BODY =
  "We're finalising our first client outcomes, each with measured results. In the meantime, explore our services or book a free briefing.";

export default function CaseStudiesPage() {
  const caseStudies = getCaseStudies();

  return (
    <div className="bg-neutral-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Breadcrumbs items={BREADCRUMBS} withSchema={false} />
      <Hero
        heading="AI consulting results, measured"
        subheading="Every case study shows what changed, with a number to prove it."
        primaryLabel="Book a free briefing"
        primaryHref="/contact"
      />

      {caseStudies.length === 0 ? (
        <ContentEmptyState
          heading={EMPTY_HEADING}
          body={EMPTY_BODY}
          actions={[
            { label: "Explore our services", href: "/services" },
            { label: "Book a free briefing", href: "/contact", variant: "secondary" },
          ]}
        />
      ) : (
        <>
          <section className="w-full">
            <div className="mx-auto max-w-content px-gutter py-section-sm">
              <div className="grid gap-6 md:grid-cols-2">
                {caseStudies.map((c) => (
                  <CaseStudyListCard
                    key={c.slug}
                    title={c.title}
                    clientDescriptor={c.clientDescriptor}
                    sector={c.sector}
                    results={c.results}
                    href={`/case-studies/${c.slug}`}
                  />
                ))}
              </div>
            </div>
          </section>
          <CTASection />
        </>
      )}
    </div>
  );
}
