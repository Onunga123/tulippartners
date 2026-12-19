import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import TeamCard, { type TeamMember } from "@/components/TeamCard";
import CTASection from "@/components/CTASection";
import { buildMetadata } from "@/lib/seo";
import { buildSchemaGraph, breadcrumb, personNode } from "@/lib/schema";
import team from "@/content/team.json";

const PATH = "/team";
const members = team.members as TeamMember[];

export const metadata = buildMetadata({
  title: "Our Team",
  description:
    "Meet the engineers, researchers, and AI strategists helping East African organisations move from AI curiosity to practical execution.",
  path: PATH,
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Team", path: PATH },
];

const schema = buildSchemaGraph([
  ...members.map((m) =>
    personNode({
      slug: m.slug,
      name: m.name,
      jobTitle: m.role,
      description: m.card,
      linkedin: m.linkedin,
      photo: m.photo,
    }),
  ),
  breadcrumb(BREADCRUMBS),
]);

export default function TeamPage() {
  return (
    <div className="bg-neutral-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Breadcrumbs items={BREADCRUMBS} withSchema={false} />
      <Hero
        heading="Meet the team"
        subheading="The researchers and engineers behind Tulip Partners, turning AI strategy into working systems."
        primaryLabel="Book a free briefing"
        primaryHref="/contact"
      />
      <section className="w-full">
        <div className="mx-auto max-w-content px-gutter py-section-sm">
          <div className="grid items-start gap-6 md:grid-cols-2">
            {members.map((member) => (
              <TeamCard key={member.slug} member={member} />
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </div>
  );
}
