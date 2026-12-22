// components/Footer.tsx
// Footer per Build Spec Section 3: 4 columns + bottom bar, NAP per Addendum Section 8.

import Link from "next/link";
import Image from "next/image";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import TrackedLink from "@/components/TrackedLink";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@tulippartners.co.ke";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark bg-brand-900 border-t border-brand-700">
      <div className="max-w-content mx-auto px-gutter py-section-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 min-w-0">
          {/* Column 1 - Brand */}
          <div className="flex flex-col gap-3 min-w-0">
            <Link href="/" className="inline-flex self-start rounded-lg bg-white px-3 py-2">
              <Image
                src="/logo.png"
                alt="Tulip Partners"
                width={2172}
                height={724}
                sizes="120px"
                className="h-9 w-auto mix-blend-multiply"
              />
            </Link>
            <p className="text-small text-brand-100">
              We turn AI ambition into working systems through strategy, skills, implementation and governance for Kenyan organisations.
            </p>
            <address className="not-italic text-small text-brand-100 flex flex-col gap-1">
              <span>Brookside Drive, Westlands, Nairobi, Kenya</span>
              <a href={`tel:+${WHATSAPP_NUMBER}`} className="hover:text-white flex min-h-[44px] items-center lg:min-h-8">
                +{WHATSAPP_NUMBER}
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white flex min-h-[44px] items-center lg:min-h-8">
                {CONTACT_EMAIL}
              </a>
              <TrackedLink
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                kind="whatsapp"
                ctaLocation="footer"
                external
                className="hover:text-white flex min-h-[44px] items-center lg:min-h-8"
              >
                WhatsApp us
              </TrackedLink>
            </address>
          </div>

          {/* Column 2 - Services */}
          <div className="flex flex-col gap-3 min-w-0">
            <span className="text-small font-semibold text-white uppercase tracking-wide">
              Services
            </span>
            <nav className="flex flex-col">
              <Link
                href="/services/ai-strategy"
                className="text-small text-brand-100 hover:text-white flex min-h-[44px] items-center lg:min-h-8"
              >
                AI Strategy &amp; Roadmapping
              </Link>
              <Link
                href="/services/ai-training"
                className="text-small text-brand-100 hover:text-white flex min-h-[44px] items-center lg:min-h-8"
              >
                Corporate AI Training
              </Link>
              <Link
                href="/services/ai-implementation"
                className="text-small text-brand-100 hover:text-white flex min-h-[44px] items-center lg:min-h-8"
              >
                AI Implementation
              </Link>
              <Link
                href="/services/ai-governance"
                className="text-small text-brand-100 hover:text-white flex min-h-[44px] items-center lg:min-h-8"
              >
                AI Governance &amp; Compliance
              </Link>
            </nav>
          </div>

          <div className="grid min-w-0 grid-cols-2 gap-4 sm:contents">
          {/* Column 3 - Company */}
          <div className="flex flex-col gap-3 min-w-0">
            <span className="text-small font-semibold text-white uppercase tracking-wide">
              Company
            </span>
            <nav className="flex flex-col">
              <Link href="/about" className="text-small text-brand-100 hover:text-white flex min-h-[44px] items-center lg:min-h-8">About Us</Link>
              <Link href="/team" className="text-small text-brand-100 hover:text-white flex min-h-[44px] items-center lg:min-h-8">Our Team</Link>
              <Link href="/case-studies" className="text-small text-brand-100 hover:text-white flex min-h-[44px] items-center lg:min-h-8">Case Studies</Link>
              <Link href="/insights" className="text-small text-brand-100 hover:text-white flex min-h-[44px] items-center lg:min-h-8">Insights</Link>
              <Link href="/industries" className="text-small text-brand-100 hover:text-white flex min-h-[44px] items-center lg:min-h-8">Industries</Link>
            </nav>
          </div>

          {/* Column 4 - Get Started */}
          <div className="flex flex-col gap-3 min-w-0">
            <span className="text-small font-semibold text-white uppercase tracking-wide">
              Get Started
            </span>
            <nav className="flex flex-col">
              <TrackedLink
                href="/contact"
                kind="cta"
                ctaLocation="footer"
                ctaLabel="Book a Free Briefing"
                className="text-small font-semibold text-white underline hover:text-brand-100 flex min-h-[44px] items-center lg:min-h-8"
              >
                Book a Free Briefing
              </TrackedLink>
              <Link href="/workshops" className="text-small text-brand-100 hover:text-white flex min-h-[44px] items-center lg:min-h-8">
                Workshops &amp; Sessions
              </Link>
              <Link href="/ai-readiness-assessment" className="text-small text-brand-100 hover:text-white flex min-h-[44px] items-center lg:min-h-8">
                AI Readiness Assessment
              </Link>
            </nav>
          </div>
          </div>
        </div>

        <div className="mt-section-sm pt-6 max-md:pb-20 border-t border-brand-700 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-small text-brand-100">
            © {year} Tulip Partners Limited ·{" "}
            <Link href="/legal/privacy-policy" className="inline-block py-2 max-md:py-3.5 hover:text-white">
              Privacy Policy
            </Link>
            {" · "}
            <Link href="/legal/terms" className="inline-block py-2 max-md:py-3.5 hover:text-white">Terms</Link>
            <CookieSettingsButton className="inline-block py-2 max-md:py-3.5 hover:text-white" />
          </p>
          <p className="text-small text-brand-100">
            Open 24/7
          </p>
        </div>
      </div>
    </footer>
  );
}
