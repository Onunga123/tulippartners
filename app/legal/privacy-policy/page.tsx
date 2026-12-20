import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { buildMetadata } from "@/lib/seo";

const PATH = "/legal/privacy-policy";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "Draft privacy policy for Tulip Partners Limited, pending legal review.",
  path: PATH,
  noindex: true,
});

export default function PrivacyPolicyPage() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

  return (
    <LegalPage title="Privacy Policy" path={PATH}>
      <p>
        This draft policy explains how Tulip Partners Limited collects and
        uses personal data when you use this website. It is intended to
        reflect the Kenya Data Protection Act, 2019, and it is not yet the
        final approved policy.
      </p>

      <h2>1. Who we are</h2>
      <p>
        Tulip Partners Limited is a company registered in Kenya (registration
        number: [to be confirmed]) and based in Nairobi. Our registration
        status with the Office of the Data Protection Commissioner (ODPC) is
        [to be confirmed]. Whether Tulip Partners is the data controller for
        each activity described here is [to be confirmed in legal review].
      </p>

      <h2>2. What personal data we collect</h2>
      <ul>
        <li>
          Enquiry form: your name, organisation, email address, phone number,
          sector and message. Only your name, email address and message are
          required.
        </li>
        <li>
          Booking calendar: the details you enter when you book a briefing or
          session, such as your name, email address and any notes. These are
          collected through our calendar provider.
        </li>
        <li>
          AI readiness assessment: your answers are saved in your own browser
          for up to 7 days so you can resume. The result link contains your
          answers. We do not ask for your email address to see your score.
        </li>
        <li>
          WhatsApp: if you choose to message us, WhatsApp receives and handles
          your messages under its own terms.
        </li>
        <li>
          Usage data: information about how the site is used, such as pages
          visited and buttons clicked, collected through analytics tools.
        </li>
      </ul>

      <h2>3. Why we use your data and our lawful basis</h2>
      <p>
        We use personal data to reply to enquiries, to arrange and run
        briefings and sessions, to keep the site secure, and to understand and
        improve how the site is used. We expect to rely on the following
        lawful bases: your consent, steps you ask us to take before entering
        into a contract, and our legitimate interests in running and improving
        our services. The exact basis for each purpose is [to be confirmed in
        legal review].
      </p>

      <h2>4. Who we share data with</h2>
      <p>
        We do not sell personal data. We use trusted service providers to run
        the site, and they process data on our behalf:
      </p>
      <ul>
        <li>An email delivery provider, to send enquiry messages to us.</li>
        <li>A calendar booking provider, to schedule briefings and sessions.</li>
        <li>Google, for Tag Manager and Analytics.</li>
        <li>Our website hosting provider.</li>
      </ul>

      <h2>5. Transfers outside Kenya</h2>
      <p>
        Some of these providers store or process data outside Kenya. Where
        this happens, we will make sure the transfer meets the requirements of
        the Kenya Data Protection Act. The safeguards we rely on are [to be
        confirmed in legal review].
      </p>

      <h2>6. How long we keep data</h2>
      <p>
        We keep enquiry and booking details for as long as we need them to
        reply and to deliver any work you ask for, and for a reasonable period
        afterwards. The retention periods are [to be confirmed]. Assessment
        answers saved in your browser expire after 7 days, and you can clear
        them yourself at any time.
      </p>

      <h2>7. Your rights</h2>
      <p>Under the Kenya Data Protection Act you have the right to:</p>
      <ul>
        <li>be informed about how your data is used</li>
        <li>access the personal data we hold about you</li>
        <li>object to the processing of your data</li>
        <li>ask us to correct data that is wrong or incomplete</li>
        <li>ask us to delete your data</li>
        <li>receive your data in a portable format, where this applies</li>
      </ul>
      <p>
        To use any of these rights, contact us using the details below. You
        also have the right to complain to the Office of the Data Protection
        Commissioner.
      </p>

      <h2>8. Security</h2>
      <p>
        We take reasonable steps to protect personal data, including
        encrypted connections to this site. No online service can be
        completely secure, so please avoid sending sensitive information
        through the enquiry form.
      </p>

      <h2>9. Cookies and analytics</h2>
      <p>
        We use Google Tag Manager and Google Analytics to understand how the
        site is used. These tools may set cookies or similar identifiers. How
        we ask for your choice about these is [to be confirmed]. The calendar
        booking tool may also set its own cookies when it loads.
      </p>

      <h2>10. Changes to this policy</h2>
      <p>
        This is a draft. When it is finalised we will publish the final
        version here and show the date it took effect.
      </p>

      <h2>11. Contact us</h2>
      <p>
        To ask a question about this policy or to use your rights, contact us
        at{" "}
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
