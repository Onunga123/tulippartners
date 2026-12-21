import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import TeamAvatar from "@/components/TeamAvatar";
import CTASection from "@/components/CTASection";
import type { TeamMember } from "@/components/TeamCard";
import { buildMetadata } from "@/lib/seo";
import { buildSchemaGraph, breadcrumb, personNode } from "@/lib/schema";
import team from "@/content/team.json";

const members = team.members as TeamMember[];

export const dynamicParams = false;

export function generateStaticParams() {
  return members.map((m) => ({ slug: m.slug }));
}

function metaTitle(member: TeamMember): string {
  const withRole = `${member.name}, ${member.role}`;
  // Titles stay within 60 characters including the site name suffix.
  return withRole.length + " | Tulip Partners".length <= 60 ? withRole : member.name;
}

function metaDescription(member: TeamMember): string {
  // Explicit description when set, otherwise the first sentence of the card. Kept within 155 characters.
  const first = (member.metaDescription ?? member.card.split(". ")[0]).replace(/\.$/, "") + ".";
  return first.length <= 155 ? first : first.slice(0, 152).trimEnd() + "...";
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const member = members.find((m) => m.slug === slug);
  if (!member) return {};
  return buildMetadata({
    title: metaTitle(member),
    description: metaDescription(member),
    path: `/team/${member.slug}`,
  });
}

export default async function TeamMemberPage({ params }: PageProps) {
  const { slug } = await params;
  const member = members.find((m) => m.slug === slug);
  if (!member) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Team", path: "/team" },
    { name: member.name, path: `/team/${member.slug}` },
  ];

  const schema = buildSchemaGraph([
    personNode({
      slug: member.slug,
      name: member.name,
      jobTitle: member.role,
      description: member.bio,
      linkedin: member.linkedin,
      photo: member.photo,
    }),
    breadcrumb(crumbs),
  ]);

  return (
    <div className="bg-neutral-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Breadcrumbs items={crumbs} withSchema={false} />
      <section className="w-full">
        <div className="mx-auto flex max-w-content flex-col gap-8 px-gutter py-section-sm">
          <Link
            href="/team"
            className="self-start rounded-md text-small font-semibold text-brand-700 hover:text-brand-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            <span aria-hidden="true">{"\u2190"}</span> Team
          </Link>

          <div className="flex max-w-prose flex-col gap-6">
            <div className="flex items-center gap-5">
              <TeamAvatar
                name={member.name}
                photo={member.photo}
                size="profile"
              />
              <div className="flex min-w-0 flex-col gap-1">
                <p className="text-eyebrow uppercase tracking-wide text-brand-700">
                  {member.role}
                </p>
                <h1 className="text-h2 text-neutral-900">{member.name}</h1>
              </div>
            </div>

            <p className="text-body text-neutral-600">{member.bio}</p>

            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`LinkedIn, ${member.name} (opens in a new tab)`}
              className="inline-flex items-center gap-2 self-start rounded-md text-small font-semibold text-brand-700 hover:text-brand-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              LinkedIn <span aria-hidden="true">{"\u2192"}</span>
            </a>
          </div>
        </div>
      </section>
      <CTASection />
    </div>
  );
}
