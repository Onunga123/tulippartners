import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { ComponentPropsWithoutRef } from "react";

type AnchorProps = ComponentPropsWithoutRef<"a">;

function MdxLink({ href = "", children, ...rest }: AnchorProps) {
  const linkClass =
    "text-brand-700 underline underline-offset-2 hover:text-brand-900";
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={linkClass}>
        {children}
      </Link>
    );
  }
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className={linkClass}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}

const components = {
  // The article title is the page H1, so a body "#" heading becomes an H2.
  h1: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2 className="mt-6 text-h2 text-neutral-900" {...props} />
  ),
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2 className="mt-6 text-h2 text-neutral-900" {...props} />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3 className="mt-4 text-h3 text-neutral-900" {...props} />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p className="text-body text-neutral-600" {...props} />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul className="flex list-disc flex-col gap-2 pl-6 text-body text-neutral-600" {...props} />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol className="flex list-decimal flex-col gap-2 pl-6 text-body text-neutral-600" {...props} />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => <li {...props} />,
  strong: (props: ComponentPropsWithoutRef<"strong">) => (
    <strong className="font-semibold text-neutral-900" {...props} />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="border-l-4 border-brand-500 pl-4 text-body text-neutral-600"
      {...props}
    />
  ),
  hr: (props: ComponentPropsWithoutRef<"hr">) => (
    <hr className="border-neutral-300" {...props} />
  ),
  a: MdxLink,
};

/** Renders an article body written in MDX. Server component. */
export default function MdxBody({ source }: { source: string }) {
  return (
    <div className="flex flex-col gap-5">
      <MDXRemote source={source} components={components} />
    </div>
  );
}
