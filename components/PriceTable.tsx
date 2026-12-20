import { formatPrice, getPricingGroups, type Audience } from "../lib/pricing";

interface PriceTableProps {
  audience: Audience;
}

// Presentational only. All names, amounts, scope items and notes come from
// content/pricing.json through lib/pricing.ts. Free items (the Executive AI
// Briefing) are skipped here because they are a booking call to action, not a
// priced service. The page that uses this component supplies the h2 above it.
export function PriceTable({ audience }: PriceTableProps) {
  const groups = getPricingGroups(audience)
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => item.qualifier !== "free"),
    }))
    .filter((group) => group.items.length > 0);

  if (groups.length === 0) return null;

  return (
    <div className="flex flex-col gap-12">
      {groups.map((group) => {
        const columns =
          group.id === "advisory"
            ? "md:grid-cols-3"
            : group.items.length === 1
              ? ""
              : "md:grid-cols-2";

        return (
          <section
            key={group.id}
            aria-labelledby={`price-group-${group.id}`}
            className="flex flex-col gap-4"
          >
            <h3
              id={`price-group-${group.id}`}
              className="text-h3 text-neutral-900"
            >
              {group.name}
            </h3>

            {group.groupNote ? (
              <p className="text-small text-neutral-600 max-w-prose">
                {group.groupNote}
              </p>
            ) : null}

            <ul className={`grid gap-6 ${columns}`}>
              {group.items.map((item) => (
                <li key={item.id} className="min-w-0">
                  <article className="flex h-full min-w-0 flex-col gap-3 rounded-lg border border-neutral-300 bg-white p-6 shadow-card">
                    <h4 className="text-body font-semibold text-neutral-900">
                      {item.name}
                    </h4>

                    <p className="text-h3 text-brand-700">
                      {formatPrice(item)}
                    </p>

                    {item.condition ? (
                      <p className="text-small text-neutral-600">
                        {item.condition}
                      </p>
                    ) : null}

                    {item.scope ? (
                      <ul className="list-disc pl-5 text-small text-neutral-900 flex flex-col gap-1">
                        {item.scope.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    ) : null}

                    {item.positioning ? (
                      <ul className="list-disc pl-5 text-small text-neutral-900 flex flex-col gap-1">
                        {item.positioning.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    ) : null}

                    {item.note ? (
                      <p className="text-small text-neutral-600">{item.note}</p>
                    ) : null}
                  </article>
                </li>
              ))}
            </ul>

            {group.curriculum && group.curriculum.length > 0 ? (
              <div className="flex flex-col gap-2">
                {group.curriculumTitle ? (
                  <h4 className="text-body font-semibold text-neutral-900">
                    {group.curriculumTitle}
                  </h4>
                ) : null}
                <ul className="list-disc pl-5 text-small text-neutral-900 flex flex-col gap-1">
                  {group.curriculum.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}

export default PriceTable;
