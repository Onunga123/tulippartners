import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import StatBlock from "@/components/StatBlock";
import MdxBody from "@/components/MdxBody";
import PrimaryCTA from "@/components/PrimaryCTA";
import ScrollDepthTracker from "@/components/ScrollDepthTracker";
import { buildMetadata } from "@/lib/seo";
import { buildSchemaGraph, breadcrumb, articleNode } from "@/lib/schema";
import {
  getCaseStudies,
  getCaseStudyBySlug,
  formatDate,
  SERVICE_LINKS,
} from "@/lib/content";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCaseStudies().map((c) => ({ slug: c.slug }));
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};
  return buildMetadata({
    title: study.title,
    description: study.summary,
    path: `/case-studies/${study.slug}`,
    image: `${SITE_URL}/og/case-studies/${study.slug}`,
  });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const path = `/case-studies/${study.slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Case studies", path: "/case-studies" },
    { name: study.title, path },
  ];
  const schema = buildSchemaGraph([
    articleNode({
      type: "Article",
      headline: study.title,
      description: study.summary,
      path,
      datePublished: study.publishedAt,
      image: `${SITE_URL}/og/case-studies/${study.slug}`,
    }),
    breadcrumb(crumbs),
  ]);

  return (
    <div className="bg-neutral-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Breadcrumbs items={crumbs} withSchema={false} />
      <ScrollDepthTracker />

      <section className="w-full">
        <div className="mx-auto flex max-w-content flex-col gap-4 px-gutter py-section-sm">
          <span className="w-fit rounded-lg bg-brand-50 px-3 py-1 text-eyebrow uppercase text-brand-600">
            {study.sector}
          </span>
          <h1 className="max-w-prose text-h2 text-neutral-900">{study.title}</h1>
          <p className="text-small text-neutral-600">
            {study.clientDescriptor} <span aria-hidden="true">{"\u00b7"}</span>{" "}
            <time dateTime={study.publishedAt}>{formatDate(study.publishedAt)}</time>
          </p>
          <p className="max-w-prose text-body text-neutral-900">{study.summary}</p>
        </div>
      </section>

      <StatBlock variant="metrics" heading="Results" stats={study.results} />

      <section className="w-full">
        <div className="mx-auto max-w-content px-gutter py-section-sm">
          <div className="max-w-prose">
            <MdxBody source={study.body} />
          </div>
        </div>
      </section>

      <section className="w-full">
        <div className="mx-auto flex max-w-content flex-col gap-4 px-gutter py-section-sm">
          <h2 className="text-h3 text-neutral-900">Services used</h2>
          <ul className="flex flex-wrap gap-3">
            {study.services.map((s) => (
              <li key={s}>
                <Link
                  href={SERVICE_LINKS[s].href}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-neutral-300 bg-white px-4 py-2 text-small font-semibold text-brand-700 hover:border-brand-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                >
                  {SERVICE_LINKS[s].name} <span aria-hidden="true">{"\u2192"}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="w-full">
        <div className="mx-auto max-w-content px-gutter py-section-sm">
          <div className="flex max-w-prose flex-col gap-4 rounded-lg bg-white p-8 shadow-card">
            <h2 className="text-h3 text-neutral-900">
              Talk to us about your own AI priorities
            </h2>
            <p className="text-body text-neutral-600">
              Book a free executive briefing and we will look at where AI
              could help your organisation.
            </p>
            <div>
              <PrimaryCTA
                label="Book a free briefing"
                href="/contact"
                ctaLocation="in_article"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
