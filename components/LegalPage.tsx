import type { ReactNode } from "react";
import Breadcrumbs from "@/components/Breadcrumbs";

interface LegalPageProps {
  title: string;
  path: string;
  children: ReactNode;
}

export default function LegalPage({ title, path, children }: LegalPageProps) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: title, path },
  ];

  return (
    <div className="bg-neutral-50">
      <Breadcrumbs items={crumbs} withSchema={false} />
      <section className="w-full">
        <div className="mx-auto flex max-w-content flex-col gap-8 px-gutter py-section-sm">
          <h1 className="text-display text-neutral-900">{title}</h1>

          <div
            role="note"
            aria-label="Draft notice"
            className="max-w-prose rounded-lg border border-neutral-300 bg-white p-5"
          >
            <p className="text-body text-neutral-900">
              <strong>DRAFT, pending legal review.</strong> This page is a
              working draft and is not yet in force. It will be finalised once
              our registration details, our Office of the Data Protection
              Commissioner (ODPC) status and a legal review are complete.
            </p>
          </div>

          <div className="flex max-w-prose flex-col gap-5 [&_h2]:mt-4 [&_h2]:text-h3 [&_h2]:text-neutral-900 [&_li]:text-body [&_li]:text-neutral-600 [&_p]:text-body [&_p]:text-neutral-600 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-6">
            {children}
          </div>
        </div>
      </section>
    </div>
  );
}
