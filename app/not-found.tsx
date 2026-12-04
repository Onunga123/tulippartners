// app/not-found.tsx
// Custom 404 page per Build Spec §9: friendly message + 3 links + PrimaryCTA. No schema.

import Link from "next/link";
import PrimaryCTA from "@/components/PrimaryCTA";

export default function NotFound() {
  return (
    <div className="max-w-content mx-auto px-gutter py-section flex flex-col items-center text-center gap-4">
      <h1 className="text-display font-semibold text-neutral-900">
        That page doesn&apos;t exist
      </h1>
      <p className="text-body text-neutral-600 max-w-prose">
        The page you&apos;re looking for may have moved or no longer exists. Here are
        some places to start instead.
      </p>
      <nav className="flex flex-wrap gap-4 justify-center text-body">
        <Link href="/" className="text-brand-600 hover:underline font-medium">
          Home
        </Link>
        <Link href="/services" className="text-brand-600 hover:underline font-medium">
          Services
        </Link>
        <Link href="/contact" className="text-brand-600 hover:underline font-medium">
          Contact
        </Link>
      </nav>
      <div className="mt-4">
        <PrimaryCTA label="Book a Free Briefing" href="/contact" ctaLocation="404_page" />
      </div>
    </div>
  );
}
