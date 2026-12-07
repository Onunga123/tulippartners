// components/Breadcrumbs.tsx
// Breadcrumb navigation per Build Spec §6, with BreadcrumbList schema (Addendum §1).
// Used on service, industry, case-study, and post pages (deep pages only).
// withSchema (default true) can be set to false when the page already includes the
// breadcrumb() node in its own single JSON-LD graph (Addendum §1: one graph per page).

import Link from "next/link";
import { buildSchemaGraph, breadcrumb } from "@/lib/schema";

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  withSchema?: boolean;
}

export default function Breadcrumbs({ items, withSchema = true }: BreadcrumbsProps) {
  const schema = buildSchemaGraph([breadcrumb(items)]);

  return (
    <>
      {withSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      )}
      <nav aria-label="Breadcrumb" className="text-small text-neutral-600">
        <ol className="flex flex-wrap items-center gap-2">
          {items.map((item, index) => (
            <li key={item.path} className="flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">/</span>}
              {index === items.length - 1 ? (
                <span aria-current="page" className="text-neutral-900 font-medium">
                  {item.name}
                </span>
              ) : (
                <Link href={item.path} className="hover:text-brand-600 hover:underline">
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
