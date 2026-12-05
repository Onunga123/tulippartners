// components/StatBlock.tsx
// 3-up stat row per Build Spec §6. `value` is a string so the home page can show named
// deliverables instead of fake numbers (Build Spec §4.1). `metrics` variant is for case studies.
// Semantic <dl>: label (dt) then value (dd); value is shown first visually only.

interface Stat {
  value: string;
  label: string;
}

interface StatBlockProps {
  stats: Stat[];
  variant?: "default" | "metrics";
  heading?: string;
}

export default function StatBlock({
  stats,
  variant = "default",
  heading,
}: StatBlockProps) {
  if (stats.length === 0) return null;

  const isMetrics = variant === "metrics";

  return (
    <section className="w-full">
      <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col gap-8">
        {heading && (
          <h2 className="text-h2 font-semibold text-neutral-900">{heading}</h2>
        )}
        <dl className="grid gap-6 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={
                isMetrics
                  ? "flex min-w-0 flex-col-reverse gap-1 rounded-lg bg-brand-50 p-6 text-left"
                  : "flex min-w-0 flex-col-reverse gap-1 text-center"
              }
            >
              <dt className="text-small text-neutral-600">{stat.label}</dt>
              <dd
                className={
                  isMetrics
                    ? "text-h2 font-semibold text-brand-600"
                    : "text-display font-semibold text-neutral-900"
                }
              >
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
