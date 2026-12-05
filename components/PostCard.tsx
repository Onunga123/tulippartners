// components/PostCard.tsx
// Insights post teaser per Build Spec §6: title, tag, read time. Whole card is one link.
// Used on /insights and in the related-posts block.

import Link from "next/link";

interface PostCardProps {
  title: string;
  tag: string;
  readTime: string;
  href: string;
}

export default function PostCard({ title, tag, readTime, href }: PostCardProps) {
  return (
    <Link
      href={href}
      className="group flex min-h-[44px] flex-col gap-3 rounded-lg border border-neutral-300 bg-white p-6 shadow-card transition-colors duration-200 hover:border-brand-500"
    >
      <span className="w-fit rounded-lg bg-brand-50 px-3 py-1 text-eyebrow uppercase text-brand-600">
        {tag}
      </span>
      <h3 className="min-w-0 text-h3 font-semibold text-neutral-900 group-hover:text-brand-700">
        {title}
      </h3>
      <span className="mt-auto text-small text-neutral-600">{readTime}</span>
    </Link>
  );
}
