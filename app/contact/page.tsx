// app/contact/page.tsx
// Contact per Build Spec 4.16: H1 -> 3-line expectation-setting -> BookingWidget
// (session pre-selectable via ?session=) -> ContactForm -> contact block.
// No map embed at launch. Legal links live in the footer only.
// The heading follows ?session=, including legacy aliases. CAL_LINK is read on the
// server and passed down as a prop (never exposed as a public var).

import { Suspense } from "react";
import BookingWidget from "@/components/BookingWidget";
import ContactForm from "@/components/ContactForm";
import SectionHeading from "@/components/SectionHeading";
import { resolveContactIntro } from "@/lib/contactSession";
import { buildMetadata } from "@/lib/seo";
import { buildSchemaGraph, localBusinessNode, pageNode } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Book a Free AI Briefing",
  description:
    "Book a free 90-minute executive briefing with Tulip Partners, or send an enquiry. WhatsApp, phone and email are also available.",
  path: "/contact",
});

// Contact graph per Addendum section 1: a ContactPage plus the single LocalBusiness node.
const business = localBusinessNode();
const schema = buildSchemaGraph([
  pageNode({
    type: "ContactPage",
    name: "Contact Tulip Partners",
    description: String(metadata.description),
    path: "/contact",
    mainEntityId: business["@id"],
  }),
  business,
]);

interface ContactPageProps {
  searchParams: Promise<{ session?: string | string[] }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const requested = Array.isArray(params.session) ? params.session[0] : params.session;
  const intro = resolveContactIntro(requested);
  const calBase = process.env.CAL_LINK ?? "";
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  const phone = process.env.NEXT_PUBLIC_CONTACT_PHONE;
  const address = process.env.NEXT_PUBLIC_CONTACT_ADDRESS;

  return (
    <div className="bg-neutral-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <section className="w-full">
        <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col gap-8">
          <div className="flex min-w-0 flex-col gap-4">
            <h1 className="max-w-prose text-display font-semibold text-neutral-900">
              {intro.heading}
            </h1>
            <p className="max-w-prose text-body text-neutral-600">{intro.description}</p>
          </div>

          <Suspense
            fallback={
              <div className="min-h-[640px] w-full min-w-0 text-body text-neutral-600">
                <p>Loading the booking calendar...</p>
                <noscript>
                  <p>
                    The booking calendar needs JavaScript. Please use the enquiry form below
                    {email ? ` or email ${email}` : ""}.
                  </p>
                </noscript>
              </div>
            }
          >
            <BookingWidget
              calBase={calBase}
              whatsappNumber={whatsapp}
              phone={phone}
              email={email}
            />
          </Suspense>
        </div>
      </section>

      <section id="contact-form" className="w-full scroll-mt-24">
        <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col gap-6">
          <SectionHeading heading="Not ready to book? Send us an enquiry" />
          <ContactForm fallbackEmail={email} />
        </div>
      </section>

      <section className="w-full">
        <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col gap-6">
          <SectionHeading heading="Contact details" />
          <ul className="flex min-w-0 flex-col gap-3 text-body text-neutral-900">
            {whatsapp ? (
              <li>
                <span className="font-semibold">WhatsApp: </span>
                <a
                  href={`https://wa.me/${whatsapp}`}
                  className="font-semibold text-brand-600 underline"
                >
                  Message us on WhatsApp
                </a>
              </li>
            ) : null}
            {phone ? (
              <li>
                <span className="font-semibold">Phone: </span>
                <a href={`tel:${phone}`} className="font-semibold text-brand-600 underline">
                  {phone}
                </a>
              </li>
            ) : null}
            {email ? (
              <li>
                <span className="font-semibold">Email: </span>
                <a
                  href={`mailto:${email}`}
                  className="min-w-0 break-words font-semibold text-brand-600 underline"
                >
                  {email}
                </a>
              </li>
            ) : null}
            {address ? (
              <li>
                <span className="font-semibold">Address: </span>
                {address}
              </li>
            ) : null}
          </ul>
        </div>
      </section>
    </div>
  );
}
