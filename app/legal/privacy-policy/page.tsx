import LegalPage from "@/components/LegalPage";
import { buildMetadata } from "@/lib/seo";

const PATH = "/legal/privacy-policy";
const EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@tulippartners.co.ke";
const linkClass = "text-brand-700 underline underline-offset-2";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Tulip Partners collects, uses and protects your data under the Kenya Data Protection Act.",
  path: PATH,
});

function EmailLink() {
  return (
    <a href={`mailto:${EMAIL}`} className={linkClass}>
      {EMAIL}
    </a>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" path={PATH} draft={false}>
      <p>Last updated: 22 December 2026</p>

      <h2>Who we are</h2>
      <p>
        Tulip Partners Limited, Brookside Drive, Westlands, Nairobi, decides
        how your data is used. Contact: <EmailLink />.
      </p>

      <h2>What we collect and why</h2>
      <p>Giving us your data is voluntary. We collect:</p>
      <ul>
        <li>
          Enquiry form: your name, email and message are required, and
          organisation, phone and sector are optional. We use them to reply to
          you.
        </li>
        <li>
          Booking calendar: the details you enter, to arrange your session.
        </li>
        <li>
          Readiness assessment: your answers, saved in your own browser for 7
          days. We do not ask for your email to show your score.
        </li>
        <li>
          Analytics, only if you accept analytics cookies: the pages visited
          and buttons clicked, collected through Google Tag Manager and Google
          Analytics so we can see how the site is used.
        </li>
      </ul>
      <p>
        Without the required details we cannot reply or confirm a session. We
        use your details because you ask us to contact you or to book a
        session, and you agree when you submit the form. You can withdraw your
        consent at any time.
      </p>

      <h2>Who receives it</h2>
      <p>
        We do not sell your data. Resend sends our email, Cal.com runs
        bookings, Vercel hosts the site and Google provides analytics if you accept
        analytics cookies. They
        process it for us, outside Kenya, under their own data protection
        terms. We share only what each needs. By submitting a form or
        booking, you agree to this. WhatsApp handles messages you send there
        under its own terms.
      </p>

      <h2>How long we keep it and how we protect it</h2>
      <p>
        We keep your details only as long as needed to reply, deliver your
        work and meet legal duties, then delete or anonymise them. The site
        uses encrypted connections, and only people who need your details can
        see them. Please do not send sensitive information through the form.
      </p>

      <h2>Cookies</h2>
      <p>
        We use analytics cookies only if you accept them. Until you choose,
        Google Tag Manager and Google Analytics do not load. If you accept,
        they count page visits and button clicks. You can change your choice
        at any time with Cookie settings in the footer. If you reject or
        withdraw, analytics stops and we remove the cookies we set. We save
        your choice in your browser for 12 months.
      </p>
      <p>
        The booking calendar from Cal.com may set its own cookies when it
        loads, and our cookie choice does not control them. You can also block
        or delete cookies in your browser settings.
      </p>

      <h2>Your rights</h2>
      <p>
        Under the Kenya Data Protection Act, 2019, you can ask us to explain
        how we use your data, give you a copy, correct it, delete it, stop
        using it or send it to you in a reusable format. Email{" "}
        <EmailLink />. You can also complain to the Office of the Data
        Protection Commissioner at{" "}
        <a
          href="https://www.odpc.go.ke"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          odpc.go.ke
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        .
      </p>

      <h2>Changes</h2>
      <p>We will publish changes here and update the date above.</p>
    </LegalPage>
  );
}