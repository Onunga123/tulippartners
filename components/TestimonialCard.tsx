// components/TestimonialCard.tsx
// Testimonial per Build Spec §6 and Addendum §3: <figure><blockquote><figcaption>.
// Name, title and organisation are required. Photo is optional until real assets exist
// (falls back to an initials avatar); real testimonials must supply one before launch.

import Image from "next/image";

interface TestimonialCardProps {
  quote: string;
  name: string;
  title: string;
  organisation: string;
  photoSrc?: string;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export default function TestimonialCard({
  quote,
  name,
  title,
  organisation,
  photoSrc,
}: TestimonialCardProps) {
  return (
    <figure className="flex flex-col gap-4 rounded-lg border border-neutral-300 bg-white p-6 shadow-card">
      <blockquote className="text-body text-neutral-900">
        <p>{quote}</p>
      </blockquote>
      <figcaption className="flex items-center gap-3">
        {photoSrc ? (
          <Image
            src={photoSrc}
            alt=""
            width={48}
            height={48}
            className="h-12 w-12 shrink-0 rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-small font-semibold text-brand-600"
          >
            {getInitials(name)}
          </span>
        )}
        <div className="min-w-0">
          <span className="block text-small font-semibold text-neutral-900">
            {name}
          </span>
          <span className="block text-small text-neutral-600">
            {title}, {organisation}
          </span>
        </div>
      </figcaption>
    </figure>
  );
}
