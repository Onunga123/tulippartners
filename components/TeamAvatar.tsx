import Image from "next/image";

interface TeamAvatarProps {
  name: string;
  photo: string | null;
  /** card: 96px (team grid). profile: 128px (profile page). */
  size?: "card" | "profile";
}

const SIZES = {
  card: { box: "h-24 w-24", px: 96 },
  profile: { box: "h-32 w-32", px: 128 },
} as const;

/**
 * Team photo, or a standard grayscale silhouette when no photo exists.
 * A photo path in team.json (under /public) replaces the silhouette.
 */
export default function TeamAvatar({
  name,
  photo,
  size = "card",
}: TeamAvatarProps) {
  const { box, px } = SIZES[size];

  if (photo) {
    return (
      <div
        className={`relative ${box} shrink-0 overflow-hidden rounded-full bg-neutral-100`}
      >
        <Image
          src={photo}
          alt={name}
          fill
          sizes={`${px}px`}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className={`${box} shrink-0 overflow-hidden rounded-full`}>
      <svg
        viewBox="0 0 200 200"
        className="h-full w-full"
        aria-hidden="true"
        focusable="false"
      >
        <rect width="200" height="200" fill="#E5E7EB" />
        <circle cx="100" cy="78" r="34" fill="#9CA3AF" />
        <path
          d="M40 200 C40 150 70 128 100 128 C130 128 160 150 160 200 Z"
          fill="#9CA3AF"
        />
      </svg>
    </div>
  );
}
