import { notFound } from "next/navigation";
import { getInsights, getInsightBySlug } from "@/lib/content";
import { renderOgImage } from "@/lib/og";

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getInsights();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const post = await getInsightBySlug(slug);
  if (!post || post.draft) notFound();

  return renderOgImage({
    label: `Insights - ${post.pillar}`,
    title: post.title,
    footer: "Tulip Partners | Nairobi, Kenya",
  });
}
