// components/FAQAccordion.tsx
// Reads FAQs from content/faqs.json by page key (single source of truth, Addendum §1).
// Native <details>/<summary>: keyboard accessible, closed by default, no client JS.
// FAQPage schema is NOT emitted here: it is built once per page via lib/schema.ts
// (faqFromJson) from this same JSON, so visible text and schema cannot drift.

import faqData from "@/content/faqs.json";

export interface FaqItem {
  question: string;
  answer: string;
}

const FAQS = faqData as Record<string, FaqItem[]>;

export function getFaqs(pageKey: string): FaqItem[] {
  return FAQS[pageKey] ?? [];
}

interface FAQAccordionProps {
  pageKey: string;
  heading?: string;
}

export default function FAQAccordion({
  pageKey,
  heading = "Frequently asked questions",
}: FAQAccordionProps) {
  const items = getFaqs(pageKey);
  if (items.length === 0) return null;

  return (
    <section className="w-full">
      <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col gap-6">
        <h2 className="text-h2 font-semibold text-neutral-900">{heading}</h2>
        <div className="max-w-prose border-t border-neutral-300">
          {items.map((item) => (
            <details
              key={item.question}
              className="group border-b border-neutral-300"
            >
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-body font-semibold text-neutral-900 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">{item.question}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 shrink-0 text-brand-600 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                >
                  <path d="M5 8l5 5 5-5" />
                </svg>
              </summary>
              <p className="pb-4 text-small text-neutral-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
