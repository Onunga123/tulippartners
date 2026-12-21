import Link from "next/link";
import TeamAvatar from "@/components/TeamAvatar";

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  photo: string | null;
  card: string;
  bio: string;
  linkedin: string;
  metaDescription?: string;
}

const linkClass =
  "inline-flex items-center gap-2 rounded-md text-small font-semibold text-brand-700 hover:text-brand-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600";

export default function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article
      id={member.slug}
      className="flex min-w-0 scroll-mt-24 flex-col gap-4 rounded-lg bg-white p-6 shadow-card"
    >
      <div className="flex items-center gap-4">
        <TeamAvatar name={member.name} photo={member.photo} size="card" />
        <div className="flex min-w-0 flex-col gap-1">
          <h2 className="text-h3 text-neutral-900">{member.name}</h2>
          <p className="text-eyebrow uppercase tracking-wide text-brand-700">
            {member.role}
          </p>
        </div>
      </div>

      <p className="text-body text-neutral-600">{member.card}</p>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link
          href={`/team/${member.slug}`}
          aria-label={`Full profile of ${member.name}`}
          className={linkClass}
        >
          Full profile <span aria-hidden="true">{"\u2192"}</span>
        </Link>
        <a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`LinkedIn, ${member.name} (opens in a new tab)`}
          className={linkClass}
        >
          LinkedIn <span aria-hidden="true">{"\u2192"}</span>
        </a>
      </div>
    </article>
  );
}
