import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { buildMetadata } from "@/lib/seo";

const PATH = "/legal/terms";
const EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@tulippartners.co.ke";
const linkClass = "text-brand-700 underline underline-offset-2";

export const metadata = buildMetadata({
  title: "Terms of Use",
  description:
    "Terms for using the Tulip Partners website, covering bookings, prices, the AI readiness assessment, our content and governing law.",
  path: PATH,
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" path={PATH} draft={false}>
      <p>Last updated: 21 December 2026</p>

      <h2>Who we are</h2>
      <p>
        This website is run by Tulip Partners Limited, Brookside Drive,
        Westlands, Nairobi. By using it, you agree to these terms. Questions:{" "}
        <a href={`mailto:${EMAIL}`} className={linkClass}>
          {EMAIL}
        </a>
        .
      </p>

      <h2>General information only</h2>
      <p>
        The site gives general information. It is not professional, legal or
        financial advice.
      </p>

      <h2>Bookings and prices</h2>
      <p>
        A booking or enquiry is not a contract for paid work. We agree paid
        work in writing. Published fixed prices apply as stated. Prices marked
        &quot;from&quot; are starting prices and depend on the agreed scope.
        Any extra costs, such as hosting, AI usage or third-party
        subscriptions, are agreed separately.
      </p>

      <h2>AI readiness assessment</h2>
      <p>
        The assessment gives an indicative score based only on your answers. It
        is not an audit, a certification or a guarantee of any result.
      </p>

      <h2>Using the site</h2>
      <p>
        Please use the site lawfully. Do not try to break, overload or gain
        unauthorised access to it, send us false information, or copy its
        content in bulk without our permission.
      </p>

      <h2>Our content</h2>
      <p>
        The text, design and logo belong to Tulip Partners Limited or its
        licensors. You may view and share pages for your own non-commercial
        use. Any other use needs our written permission.
      </p>

      <h2>Other websites</h2>
      <p>
        We link to other services, such as LinkedIn, WhatsApp and our booking
        calendar. We do not control them or their privacy practices.
      </p>

      <h2>Our responsibility</h2>
      <p>
        We take care to keep the site accurate and available, but we cannot
        promise it will be error free or always online. Nothing in these terms
        limits your rights under Kenyan law.
      </p>

      <h2>Privacy</h2>
      <p>
        Our{" "}
        <Link href="/legal/privacy-policy" className={linkClass}>
          Privacy Policy
        </Link>{" "}
        explains how we handle personal data.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of Kenya, and the courts of Kenya
        can hear any dispute about them.
      </p>

      <h2>Changes</h2>
      <p>We may update these terms and will show the date above.</p>
    </LegalPage>
  );
}
