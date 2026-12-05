// components/TeamMemberCard.tsx
// Team member card per Build Spec §4.12 and Addendum §3: photo, name, role, short bio,
// credentials, LinkedIn. `compact` variant is for smaller advisory-board cards.
// Photo alt follows the Addendum rule: "{Full name}, {Role} at Tulip Partners".
// photoSrc is optional until B4 delivers real photos (>= 800px); initials avatar is the fallback.

import Image from "next/image";

interface TeamMemberCardProps {
  name: string;
  role: string;
  bio: string;
  credentials: string[];
  linkedinUrl: string;
  photoSrc?: string;
  variant?: "default" | "compact";
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export default function TeamMemberCard({
  name,
  role,
  bio,
  credentials,
  linkedinUrl,
  photoSrc,
  variant = "default",
}: TeamMemberCardProps) {
  const isCompact = variant === "compact";
  const photoSize = isCompact ? 64 : 400;

  return (
    <article className="flex flex-col gap-4 rounded-lg border border-neutral-300 bg-white p-6 shadow-card">
      {photoSrc ? (
        <Image
          src={photoSrc}
          alt={`${name}, ${role} at Tulip Partners`}
          width={photoSize}
          height={photoSize}
          className={
            isCompact
              ? "h-16 w-16 rounded-full object-cover"
              : "aspect-square h-auto w-full rounded-lg object-cover"
          }
        />
      ) : (
        <span
          aria-hidden="true"
          className={
            isCompact
              ? "flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-body font-semibold text-brand-600"
              : "flex aspect-square w-full items-center justify-center rounded-lg bg-brand-50 text-display font-semibold text-brand-600"
          }
        >
          {getInitials(name)}
        </span>
      )}
      <div className="flex min-w-0 flex-col gap-1">
        <h3 className="text-h3 font-semibold text-neutral-900">{name}</h3>
        <p className="text-small font-semibold text-brand-600">{role}</p>
      </div>
      <p className="min-w-0 text-small text-neutral-600">{bio}</p>
      {credentials.length > 0 && (
        <ul className="flex min-w-0 flex-col gap-1 text-small text-neutral-900">
          {credentials.map((credential) => (
            <li key={credential}>{credential}</li>
          ))}
        </ul>
      )}
      <a
        href={linkedinUrl}
        aria-label={`LinkedIn profile of ${name}`}
        className="mt-auto inline-flex min-h-[44px] items-center text-small font-semibold text-brand-600 hover:text-brand-700"
      >
        LinkedIn
      </a>
    </article>
  );
}
