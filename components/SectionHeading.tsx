// components/SectionHeading.tsx
// Reusable section heading per Build Spec §6: eyebrow + H2 + one-line sub.
// Used across most page sections for consistent heading structure (a11y: one H1 per page,
// this component is always H2 or lower — see Addendum §3).

interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  heading,
  subheading,
  align = "left",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-2 ${alignClass}`}>
      {eyebrow && (
        <span className="text-eyebrow uppercase tracking-wide text-brand-600 font-semibold">
          {eyebrow}
        </span>
      )}
      <h2 className="text-h2 font-semibold text-neutral-900">{heading}</h2>
      {subheading && (
        <p className="text-body text-neutral-600 max-w-prose">{subheading}</p>
      )}
    </div>
  );
}
