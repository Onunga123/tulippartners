// components/DeliverablesList.tsx
// Checkmark list of named deliverables per Build Spec §6.
// Used on all four service pages under "What you get".

interface DeliverablesListProps {
  heading?: string;
  items: string[];
}

export default function DeliverablesList({
  heading = "What you get",
  items,
}: DeliverablesListProps) {
  if (items.length === 0) return null;

  return (
    <section className="w-full">
      <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col gap-6">
        <h2 className="text-h2 font-semibold text-neutral-900">{heading}</h2>
        <ul className="flex flex-col gap-4 max-w-prose">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mt-1 h-5 w-5 shrink-0 text-brand-600"
              >
                <path d="M4 10.5l4 4 8-9" />
              </svg>
              <span className="min-w-0 text-body text-neutral-900">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
