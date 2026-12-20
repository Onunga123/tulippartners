import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import InsightListCard from "@/components/InsightListCard";
import ContentEmptyState from "@/components/ContentEmptyState";
import CTASection from "@/components/CTASection";
import { buildMetadata } from "@/lib/seo";
import { buildSchemaGraph, breadcrumb, pageNode } from "@/lib/schema";
import { getInsights, formatDate } from "@/lib/content";

const PATH = "/insights";

export const metadata = buildMetadata({
  title: "AI Insights for Kenyan Organisations | Tulip Partners",
  exactTitle: true,
  description:
    "Practical guides on AI strategy, adoption, governance and ODPC compliance \u2014 written for Kenyan SMEs, NGOs and institutions.",
  path: PATH,
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Insights", path: PATH },
];

const schema = buildSchemaGraph([
  pageNode({
    type: "CollectionPage",
    name: "Insights and guides",
    description: String(metadata.description),
    path: PATH,
  }),
  breadcrumb(BREADCRUMBS),
]);

const EMPTY_HEADING = "Insights coming soon";
const EMPTY_BODY =
  "Our first practical guides on AI strategy, training and governance are being written now. Check back soon \u2014 or try the 3-minute AI readiness assessment.";

export default function InsightsPage() {
  const posts = getInsights();

  return (
    <div className="bg-neutral-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Breadcrumbs items={BREADCRUMBS} withSchema={false} />
      <Hero
        heading={"Insights & guides"}
        subheading="Practical guides on AI strategy, adoption and governance for Kenyan organisations."
        primaryLabel="Book a free briefing"
        primaryHref="/contact"
      />

      {posts.length === 0 ? (
        <ContentEmptyState
          heading={EMPTY_HEADING}
          body={EMPTY_BODY}
          actions={[
            {
              label: "Take the AI readiness assessment",
              href: "/ai-readiness-assessment",
            },
          ]}
        />
      ) : (
        <>
          <section className="w-full">
            <div className="mx-auto max-w-content px-gutter py-section-sm">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                  <InsightListCard
                    key={post.slug}
                    title={post.title}
                    description={post.description}
                    pillar={post.pillar}
                    publishedAt={post.publishedAt}
                    dateLabel={formatDate(post.publishedAt)}
                    href={`/insights/${post.slug}`}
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
