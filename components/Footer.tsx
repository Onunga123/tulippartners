// components/Footer.tsx
// Footer per Build Spec Section 3: 4 columns + bottom bar, NAP per Addendum Section 8.

import Link from "next/link";
import Image from "next/image";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@tulippartners.co.ke";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-neutral-100 border-t border-neutral-300">
      <div className="max-w-content mx-auto px-gutter py-section-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 min-w-0">
          {/* Column 1 - Brand */}
          <div className="flex flex-col gap-3 min-w-0">
            <Link href="/" className="inline-flex self-start">
              <Image
                src="/logo.png"
                alt="Tulip Partners"
                width={2172}
                height={724}
                sizes="120px"
                className="h-10 w-auto mix-blend-multiply"
              />
            </Link>
            <p className="text-small text-neutral-600">
              We turn AI ambition into working systems — strategy, skills,
              implementation and governance for Kenyan organisations.
            </p>
            <address className="not-italic text-small text-neutral-600 flex flex-col gap-1">
              <span>Brookside Drive, Westlands, Nairobi, Kenya</span>
              <a href={`tel:+${WHATSAPP_NUMBER}`} className="hover:text-brand-600 max-lg:flex max-lg:min-h-[44px] max-lg:items-center">
                +{WHATSAPP_NUMBER}
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-brand-600 max-lg:flex max-lg:min-h-[44px] max-lg:items-center">
                {CONTACT_EMAIL}
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-600 max-lg:flex max-lg:min-h-[44px] max-lg:items-center"
              >
                WhatsApp us
              </a>
            </address>
          </div>

          {/* Column 2 - Services */}
          <div className="flex flex-col gap-3 min-w-0">
            <span className="text-small font-semibold text-neutral-900 uppercase tracking-wide">
              Services
            </span>
            <nav className="flex flex-col gap-2 max-lg:gap-0">
              <Link
                href="/services/ai-strategy"
                className="text-small text-neutral-600 hover:text-brand-600 max-lg:flex max-lg:min-h-[44px] max-lg:items-center"
              >
                AI Strategy &amp; Roadmapping
              </Link>
              <Link
                href="/services/ai-training"
                className="text-small text-neutral-600 hover:text-brand-600 max-lg:flex max-lg:min-h-[44px] max-lg:items-center"
              >
                Corporate AI Training
              </Link>
              <Link
                href="/services/ai-implementation"
                className="text-small text-neutral-600 hover:text-brand-600 max-lg:flex max-lg:min-h-[44px] max-lg:items-center"
              >
                AI Implementation
              </Link>
              <Link
                href="/services/ai-governance"
                className="text-small text-neutral-600 hover:text-brand-600 max-lg:flex max-lg:min-h-[44px] max-lg:items-center"
              >
                AI Governance &amp; Compliance
              </Link>
            </nav>
          </div>

          {/* Column 3 - Company */}
          <div className="flex flex-col gap-3 min-w-0">
            <span className="text-small font-semibold text-neutral-900 uppercase tracking-wide">
              Company
            </span>
            <nav className="flex flex-col gap-2 max-lg:gap-0">
              <Link href="/about" className="text-small text-neutral-600 hover:text-brand-600 max-lg:flex max-lg:min-h-[44px] max-lg:items-center">About Us</Link>
              <Link href="/team" className="text-small text-neutral-600 hover:text-brand-600 max-lg:flex max-lg:min-h-[44px] max-lg:items-center">Our Team</Link>
              <Link href="/case-studies" className="text-small text-neutral-600 hover:text-brand-600 max-lg:flex max-lg:min-h-[44px] max-lg:items-center">Case Studies</Link>
              <Link href="/insights" className="text-small text-neutral-600 hover:text-brand-600 max-lg:flex max-lg:min-h-[44px] max-lg:items-center">Insights</Link>
              <Link href="/industries" className="text-small text-neutral-600 hover:text-brand-600 max-lg:flex max-lg:min-h-[44px] max-lg:items-center">Industries</Link>
            </nav>
          </div>

          {/* Column 4 - Get Started */}
          <div className="flex flex-col gap-3 min-w-0">
            <span className="text-small font-semibold text-neutral-900 uppercase tracking-wide">
              Get Started
            </span>
            <nav className="flex flex-col gap-2 max-lg:gap-0">
              <Link href="/contact" className="text-small font-semibold text-brand-600 hover:text-brand-700 max-lg:flex max-lg:min-h-[44px] max-lg:items-center">
                Book a Free Briefing
              </Link>
              <Link href="/workshops" className="text-small text-neutral-600 hover:text-brand-600 max-lg:flex max-lg:min-h-[44px] max-lg:items-center">
                Workshops &amp; Sessions
              </Link>
              <Link href="/ai-readiness-assessment" className="text-small text-neutral-600 hover:text-brand-600 max-lg:flex max-lg:min-h-[44px] max-lg:items-center">
                AI Readiness Assessment
              </Link>
            </nav>
          </div>
        </div>

        <div className="mt-section-sm pt-6 border-t border-neutral-300 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-small text-neutral-600">
            © {year} Tulip Partners Limited ·{" "}
            <Link href="/legal/privacy-policy" className="hover:text-brand-600">
              Privacy Policy
            </Link>
            {" · "}
            <Link href="/legal/terms" className="hover:text-brand-600">Terms</Link>
          </p>
          <p className="text-small text-neutral-600">
            Tulip Partners Limited — Registered in Kenya · Open 24/7
          </p>
        </div>
      </div>
    </footer>
  );
}
