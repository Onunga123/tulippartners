import { Suspense } from "react";
import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import ReadinessCheckWidget from "@/components/ReadinessCheckWidget";
import { buildMetadata } from "@/lib/seo";
import {
  buildSchemaGraph,
  breadcrumb,
  webApplicationNode,
} from "@/lib/schema";

const PATH = "/ai-readiness-assessment";

export const metadata = buildMetadata({
  title: "Free AI Readiness Assessment",
  description:
    "Score your organisation's AI readiness in 3 minutes: tools, policy, data privacy and workflows. Instant results, no email required.",
  path: PATH,
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "AI readiness assessment", path: PATH },
];

const schema = buildSchemaGraph([
  webApplicationNode({
    name: "AI readiness assessment",
    description:
      "A free six-question assessment that scores how ready an organisation is to adopt AI and points to the services that would help most.",
    path: PATH,
  }),
  breadcrumb(BREADCRUMBS),
]);

export default function AIReadinessAssessmentPage() {
  return (
    <div className="bg-neutral-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Breadcrumbs items={BREADCRUMBS} withSchema={false} />
      <Hero
        heading="How ready is your organisation for AI?"
        subheading="It takes three minutes, and you do not need to give an email address to see your score."
        primaryLabel="Start the assessment"
        primaryHref="#assessment"
      />
      <section id="assessment" className="w-full scroll-mt-8">
        <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col gap-8">
          <Suspense
            fallback={
              <p className="text-body text-neutral-600">
                Loading the assessment...
              </p>
            }
          >
            <ReadinessCheckWidget />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
