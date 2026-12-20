import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { buildMetadata } from "@/lib/seo";

const PATH = "/legal/terms";

export const metadata = buildMetadata({
  title: "Terms of Use",
  description:
    "Draft terms of use for the Tulip Partners Limited website, pending legal review.",
  path: PATH,
  noindex: true,
});

export default function TermsPage() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

  return (
    <LegalPage title="Terms of Use" path={PATH}>
      <p>
        These terms are a draft explanation of the rules for using the Tulip
        Partners Limited website. They are not yet in force, and using the
        site does not make this draft the final approved terms.
      </p>

      <h2>1. About the site</h2>
      <p>
        This website is run by Tulip Partners Limited, a company registered in
        Kenya (registration number: [to be confirmed]). The content on the
        site is general information. It is not professional, legal or
        financial advice, and you should not rely on it as a substitute for
        advice on your own situation.
      </p>

      <h2>2. Bookings and services</h2>
      <p>
        You can use the site to book a free executive briefing or to ask about
        workshops and other sessions. A booking or an enquiry is not a
        contract for paid work. Paid work is agreed in writing. Where the
        site shows a fixed price, that is the approved price for the stated
        scope. Prices described as from, or starting from, are starting
        prices and depend on scope. Custom engagements may require a written
        quotation. Hosting, AI API consumption and third-party subscriptions
        are charged separately where the relevant service says so.
      </p>

      <h2>3. AI readiness assessment</h2>
      <p>
        The assessment gives an indicative score and suggestions based only on
        the answers you give. It is not an audit, a certification or a
        guarantee of any result. We provide it as it is, to help you decide on
        next steps.
      </p>

      <h2>4. Acceptable use</h2>
      <p>When you use the site, you agree not to:</p>
      <ul>
        <li>use it for anything unlawful or harmful</li>
        <li>try to break, overload or gain unauthorised access to it</li>
        <li>send us false or misleading information</li>
        <li>copy or collect content from it in bulk without our permission</li>
      </ul>

      <h2>5. Intellectual property</h2>
      <p>
        The text, design, logo and other content on the site belong to Tulip
        Partners Limited or its licensors. You may view and share pages for
        your own non-commercial use. Any other use needs our written
        permission.
      </p>

      <h2>6. Links to other sites</h2>
      <p>
        The site links to other websites and services, such as LinkedIn,
        WhatsApp and our booking calendar. We do not control them and are not
        responsible for their content or their privacy practices.
      </p>

      <h2>7. Our responsibility</h2>
      <p>
        We take care to keep the site accurate and available, but we cannot
        promise that it will always be free of errors or interruptions. The
        limits on our liability are [to be confirmed in legal review].
      </p>

      <h2>8. Privacy</h2>
      <p>
        How we handle personal data is explained in our{" "}
        <Link
          href="/legal/privacy-policy"
          className="text-brand-700 underline underline-offset-2"
        >
          Privacy Policy
        </Link>
        .
      </p>

      <h2>9. Governing law</h2>
      <p>
        We expect these terms to be governed by the laws of Kenya. The
        arrangements for settling disputes are [to be confirmed in legal
        review].
      </p>

      <h2>10. Changes to these terms</h2>
      <p>
        This is a draft. When it is finalised we will publish the final
        version here and show the date it took effect.
      </p>

      <h2>11. Contact us</h2>
      <p>
        If you have a question about these terms, contact us at{" "}
        {email ? (
          <a
            href={`mailto:${email}`}
            className="text-brand-700 underline underline-offset-2"
          >
            {email}
          </a>
        ) : (
          <Link
            href="/contact"
            className="text-brand-700 underline underline-offset-2"
          >
            our contact page
          </Link>
        )}
        .
      </p>
    </LegalPage>
  );
}
