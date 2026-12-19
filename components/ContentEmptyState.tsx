import PrimaryCTA from "@/components/PrimaryCTA";

interface EmptyStateAction {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
}

interface ContentEmptyStateProps {
  heading: string;
  body: string;
  actions: EmptyStateAction[];
}

/** Shown on a listing page when there is no published content yet. */
export default function ContentEmptyState({
  heading,
  body,
  actions,
}: ContentEmptyStateProps) {
  return (
    <section className="w-full">
      <div className="mx-auto max-w-content px-gutter py-section-sm">
        <div className="flex max-w-prose flex-col gap-4 rounded-lg bg-white p-8 shadow-card">
          <h2 className="text-h2 text-neutral-900">{heading}</h2>
          <p className="text-body text-neutral-600">{body}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            {actions.map((action) => (
              <PrimaryCTA
                key={action.href}
                label={action.label}
                href={action.href}
                ctaLocation="empty_state"
                variant={action.variant ?? "primary"}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
