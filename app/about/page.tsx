import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import { buildMetadata } from "@/lib/seo";
import { buildSchemaGraph, breadcrumb, aboutPageNode } from "@/lib/schema";

const PATH = "/about";
const TITLE = "About Tulip Partners | AI Consultancy in Kenya";
const DESCRIPTION =
  "Why we exist: bridging the gap between AI hype and practical operations. Plain language, compliance-first, human-centred. Meet the firm.";

export const metadata = buildMetadata({
  title: TITLE,
  exactTitle: true,
  description: DESCRIPTION,
  path: PATH,
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "About", path: PATH },
];

const schema = buildSchemaGraph([
  aboutPageNode({ name: "About Tulip Partners", description: DESCRIPTION, path: PATH }),
  breadcrumb(BREADCRUMBS),
]);

const PRINCIPLES = [
  {
    title: "Plain language",
    text: "No jargon. We explain what AI can and cannot do in terms your whole team can follow.",
  },
  {
    title: "Compliance first",
    text: "We build with data protection and governance in mind from day one, not as an afterthought.",
  },
  {
    title: "Human-centred",
    text: "AI should support the people doing the work. We design around their needs and keep a person in the loop.",
  },
];

const SERVICES = [
  {
    name: "AI Strategy & Roadmapping",
    href: "/services/ai-strategy",
    text: "Find where AI will pay off first and plan the route.",
  },
  {
    name: "Corporate AI Training",
    href: "/services/ai-training",
    text: "Build confidence and skills across your teams.",
  },
  {
    name: "AI Implementation",
    href: "/services/ai-implementation",
    text: "Put AI into your daily workflows.",
  },
  {
    name: "AI Governance & Compliance",
    href: "/services/ai-governance",
    text: "Set clear rules, ownership and data handling.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-neutral-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Breadcrumbs items={BREADCRUMBS} withSchema={false} />
      <Hero
        heading="Bridging the gap between AI hype and practical operations"
        subheading="Tulip Partners is an AI consultancy in Kenya. We help organisations adopt AI, explaining it in plain language and putting compliance first and people at the centre."
        primaryLabel="Book a free briefing"
        primaryHref="/contact"
      />

      <section className="w-full">
        <div className="mx-auto flex max-w-content flex-col gap-8 px-gutter py-section-sm">
          <SectionHeading heading="Why we exist" />
          <div className="flex max-w-prose flex-col gap-4">
            <p className="text-body text-neutral-600">
              AI is moving quickly, and it is easy to be left with more hype
              than help. Tulip Partners exists to close the gap between what AI
              promises and what an organisation can safely run day to day.
            </p>
            <p className="text-body text-neutral-600">
              We work with SMEs, NGOs and public institutions in Kenya and
              across East Africa. Our job is to turn AI ambition into working
              systems that your people understand, trust and can keep
              improving.
            </p>
          </div>
          <ul className="grid gap-6 md:grid-cols-3">
            {PRINCIPLES.map((p) => (
              <li
                key={p.title}
                className="flex min-w-0 flex-col gap-2 rounded-lg bg-white p-6 shadow-card"
              >
                <h3 className="text-h3 text-neutral-900">{p.title}</h3>
                <p className="text-body text-neutral-600">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="w-full">
        <div className="mx-auto flex max-w-content flex-col gap-8 px-gutter py-section-sm">
          <SectionHeading heading="What we do" />
          <ul className="grid gap-6 md:grid-cols-2">
            {SERVICES.map((s) => (
              <li key={s.href} className="min-w-0">
                <Link
                  href={s.href}
                  className="flex h-full flex-col gap-2 rounded-lg bg-white p-6 shadow-card hover:bg-neutral-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                >
                  <h3 className="text-h3 text-neutral-900">{s.name}</h3>
                  <p className="text-body text-neutral-600">{s.text}</p>
                  <span className="text-small font-semibold text-brand-700">
                    Learn more <span aria-hidden="true">{"\u2192"}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="w-full">
        <div className="mx-auto flex max-w-content flex-col gap-4 px-gutter py-section-sm">
          <SectionHeading heading="Meet the team" />
          <p className="max-w-prose text-body text-neutral-600">
            Meet the researchers and engineers who lead our work.
          </p>
          <Link
            href="/team"
            className="self-start rounded-md text-small font-semibold text-brand-700 hover:text-brand-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            Meet the team <span aria-hidden="true">{"\u2192"}</span>
          </Link>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
