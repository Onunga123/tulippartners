import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ReadinessResult from "@/components/ReadinessResult";
import { decodeAnswers } from "@/lib/readiness";

export const metadata: Metadata = {
  title: "Your AI readiness result | Tulip Partners",
  robots: { index: false, follow: false },
};

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "AI readiness assessment", path: "/ai-readiness-assessment" },
  { name: "Your result", path: "/ai-readiness-assessment/result" },
];

interface ResultPageProps {
  searchParams: Promise<{ a?: string | string[] }>;
}

export default async function ReadinessResultPage({
  searchParams,
}: ResultPageProps) {
  const params = await searchParams;
  const raw = Array.isArray(params.a) ? params.a[0] : params.a;
  const answers = decodeAnswers(raw);

  return (
    <div className="bg-neutral-50">
      <Breadcrumbs items={BREADCRUMBS} withSchema={false} />
      <section className="w-full">
        <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col gap-8">
          <h1 className="text-display text-neutral-900">
            Your AI readiness result
          </h1>
          {answers ? (
            <ReadinessResult answers={answers} />
          ) : (
            <div className="rounded-lg bg-white p-6 shadow-card flex flex-col gap-4 max-w-form">
              <p className="text-body text-neutral-900">
                We couldn&apos;t find a result for this link. The assessment
                takes about 3 minutes, and you don&apos;t need to share your
                email to see your score.
              </p>
              <Link
                href="/ai-readiness-assessment"
                className="self-start rounded-md bg-brand-600 px-5 py-2.5 text-small font-semibold text-white hover:bg-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                Start the assessment
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
