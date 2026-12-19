import { notFound } from "next/navigation";
import { getCaseStudies, getCaseStudyBySlug } from "@/lib/content";
import { renderOgImage } from "@/lib/og";

export const dynamicParams = false;

export async function generateStaticParams() {
  const studies = await getCaseStudies();
  return studies.map((study) => ({ slug: study.slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug);
  if (!study || study.draft) notFound();

  const first = study.results[0];
  return renderOgImage({
    label: `Case study - ${study.sector}`,
    title: study.title,
    footer: first ? `${first.value} ${first.label}` : study.clientDescriptor,
  });
}
