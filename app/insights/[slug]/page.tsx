import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import MdxBody from "@/components/MdxBody";
import PostCard from "@/components/PostCard";
import PrimaryCTA from "@/components/PrimaryCTA";
import ScrollDepthTracker from "@/components/ScrollDepthTracker";
import { buildMetadata } from "@/lib/seo";
import { buildSchemaGraph, breadcrumb, articleNode } from "@/lib/schema";
import {
  getInsights,
  getInsightBySlug,
  getRelatedInsights,
  formatDate,
  SERVICE_LINKS,
} from "@/lib/content";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const dynamicParams = false;

export function generateStaticParams() {
  return getInsights().map((p) => ({ slug: p.slug }));
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getInsightBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/insights/${post.slug}`,
    image: `${SITE_URL}/og/insights/${post.slug}`,
  });
}

export default async function InsightPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getInsightBySlug(slug);
  if (!post) notFound();

  const path = `/insights/${post.slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Insights", path: "/insights" },
    { name: post.title, path },
  ];
  const schema = buildSchemaGraph([
    articleNode({
      type: "BlogPosting",
      headline: post.title,
      description: post.description,
      path,
      datePublished: post.publishedAt,
      image: `${SITE_URL}/og/insights/${post.slug}`,
    }),
    breadcrumb(crumbs),
  ]);

  const related = getRelatedInsights(post);
  const service = post.relatedService ? SERVICE_LINKS[post.relatedService] : null;
  const cta = service
    ? {
        heading: "Put this into practice",
        body: `See how our ${service.name} work can help your organisation.`,
        label: `Explore ${service.name}`,
        href: service.href,
      }
    : {
        heading: "See where your organisation stands",
        body: "The AI readiness assessment takes about 3 minutes, and you do not need to share your email to see your score.",
        label: "Take the AI readiness assessment",
        href: "/ai-readiness-assessment",
      };

  return (
    <div className="bg-neutral-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Breadcrumbs items={crumbs} withSchema={false} />
      <ScrollDepthTracker />

      <article>
        <header className="w-full">
          <div className="mx-auto flex max-w-content flex-col gap-4 px-gutter py-section-sm">
            <span className="w-fit rounded-lg bg-brand-50 px-3 py-1 text-eyebrow uppercase text-brand-600">
              {post.pillar}
            </span>
            <h1 className="max-w-prose text-h2 text-neutral-900">{post.title}</h1>
            <p className="text-small text-neutral-600">
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>{" "}
              <span aria-hidden="true">{"\u00b7"}</span> {post.readTime}
            </p>
            <p className="max-w-prose text-body text-neutral-900">{post.description}</p>
          </div>
        </header>

        <section className="w-full">
          <div className="mx-auto max-w-content px-gutter py-section-sm">
            <div className="max-w-prose">
              <MdxBody source={post.body} />
            </div>
          </div>
        </section>

        <section className="w-full">
          <div className="mx-auto max-w-content px-gutter py-section-sm">
            <div className="flex max-w-prose flex-col gap-4 rounded-lg bg-white p-8 shadow-card">
              <h2 className="text-h3 text-neutral-900">{cta.heading}</h2>
              <p className="text-body text-neutral-600">{cta.body}</p>
              <div>
                <PrimaryCTA label={cta.label} href={cta.href} ctaLocation="in_article" />
              </div>
            </div>
          </div>
        </section>
      </article>

      {related.length > 0 && (
        <section className="w-full" aria-labelledby="related-heading">
          <div className="mx-auto flex max-w-content flex-col gap-6 px-gutter py-section-sm">
            <h2 id="related-heading" className="text-h2 text-neutral-900">
              Related guides
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <PostCard
                  key={r.slug}
                  title={r.title}
                  tag={r.pillar}
                  readTime={r.readTime}
                  href={`/insights/${r.slug}`}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
