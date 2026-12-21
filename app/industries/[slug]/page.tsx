// app/industries/[slug]/page.tsx
// Sector pages for /industries/ngos-development and /industries/smes (PRD Module 9).
// Static: only the slugs in content/industries are built; anything else is a 404.
// Prices come only from content/pricing.json through PriceTable. Sector copy status
// is the copyStatus field in each MDX file.
// One JSON-LD graph per page: WebPage + FAQPage + BreadcrumbList. The layout already emits
// Organization and WebSite, so no orgNode here.

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import MdxBody from "@/components/MdxBody";
import PriceTable from "@/components/PriceTable";
import PrimaryCTA from "@/components/PrimaryCTA";
import FAQAccordion, { getFaqs } from "@/components/FAQAccordion";
import CTASection from "@/components/CTASection";
import { getIndustries, getIndustryBySlug } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { breadcrumb, buildSchemaGraph, faqSchema, pageNode } from "@/lib/schema";

export const dynamicParams = false;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getIndustries().map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};
  return buildMetadata({
    title: industry.metaTitle,
    description: industry.metaDescription,
    path: `/industries/${industry.slug}`,
    exactTitle: true,
  });
}

export default async function IndustryPage({ params }: PageProps) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const path = `/industries/${industry.slug}`;
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Industries", path: "/industries" },
    { name: industry.name, path },
  ];

  const schema = buildSchemaGraph([
    pageNode({
      type: "WebPage",
      name: industry.heading,
      description: industry.metaDescription,
      path,
    }),
    faqSchema(getFaqs(industry.slug)),
    breadcrumb(breadcrumbs),
  ]);

  return (
    <div className="bg-neutral-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="max-w-content mx-auto px-gutter pt-6">
        <Breadcrumbs items={breadcrumbs} withSchema={false} />
      </div>

      <Hero
        heading={industry.heading}
        subheading={industry.subheading}
        trustLine=""
      />

      <section className="w-full">
        <div className="max-w-content mx-auto px-gutter py-section-sm">
          <div className="max-w-prose">
            <MdxBody source={industry.body} />
          </div>
        </div>
      </section>

      <section className="w-full">
        <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col gap-8">
          <SectionHeading
            heading="Pricing"
            subheading="All prices are in Kenyan shillings (KSh). The notes under each service show where a tailored or scoped quotation applies and where other costs are charged separately."
          />
          <PriceTable audience={industry.audience} />
          <div className="flex flex-col gap-3">
            <p className="max-w-prose text-small text-neutral-600">
              To book a one-day AI Opportunity Workshop or a free Executive AI
              Briefing, choose a session on our workshops page.
            </p>
            <div>
              <PrimaryCTA
                label="See workshops and sessions"
                href="/workshops"
                ctaLocation="industry_pricing"
                variant="secondary"
              />
            </div>
          </div>
        </div>
      </section>

      <FAQAccordion pageKey={industry.slug} />

      <CTASection />
    </div>
  );
}
