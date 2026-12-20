// components/Header.tsx
// Primary navigation per Build Spec §2: 6 nav items + 1 CTA, capped, dropdowns for
// Services/Industries/About, mobile hamburger -> accordion, sticky with CTA always visible.

"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import PrimaryCTA from "@/components/PrimaryCTA";

const NAV_ITEMS = [
  {
    label: "Services",
    href: "/services",
    dropdown: [
      { label: "AI Strategy", href: "/services/ai-strategy" },
      { label: "AI Training", href: "/services/ai-training" },
      { label: "AI Implementation", href: "/services/ai-implementation" },
      { label: "AI Governance", href: "/services/ai-governance" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    dropdown: [
      { label: "NGOs & Development", href: "/industries/ngos-development" },
      { label: "SMEs", href: "/industries/smes" },
    ],
  },
  { label: "Workshops", href: "/workshops" },
  { label: "Insights", href: "/insights" },
  {
    label: "About",
    href: "/about",
    dropdown: [
      { label: "Our Story", href: "/about" },
      { label: "Team", href: "/team" },
      { label: "Case Studies", href: "/case-studies" },
    ],
  },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-40 bg-neutral-50 border-b border-neutral-300" style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>
      <div className="max-w-content mx-auto flex items-center justify-between px-gutter py-4">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="Tulip Partners"
            width={2172}
            height={724}
            loading="eager"
            sizes="(min-width: 1024px) 144px, 120px"
            className="h-10 w-auto lg:h-12 mix-blend-multiply"
          />
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.dropdown && setOpenDropdown(item.label)}
              onMouseLeave={() => item.dropdown && setOpenDropdown(null)}
            >
              <Link
                href={item.href}
                className="text-body text-neutral-900 hover:text-brand-600 font-medium"
                aria-expanded={item.dropdown ? openDropdown === item.label : undefined}
              >
                {item.label}
              </Link>
              {item.dropdown && openDropdown === item.label && (
                <div className="absolute top-full left-0 pt-2 min-w-[220px]">
                  <div className="bg-white border border-neutral-300 rounded-lg shadow-card py-2">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="block px-4 py-2 text-small text-neutral-900 hover:bg-neutral-100"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden lg:block">
          <PrimaryCTA label="Book a Free Briefing" href="/contact" ctaLocation="nav" />
        </div>

        <button
          type="button"
          className="lg:hidden flex items-center justify-center w-11 h-11"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="w-7 h-7"
            aria-hidden="true"
          >
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="lg:hidden border-t border-neutral-300 bg-neutral-50"
        >
          <div className="flex flex-col px-gutter py-4 gap-1">
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="border-b border-neutral-100">
                <button
                  type="button"
                  className="w-full flex items-center justify-between py-3 text-body font-medium text-neutral-900"
                  aria-expanded={openDropdown === item.label}
                  onClick={() =>
                    setOpenDropdown(openDropdown === item.label ? null : item.label)
                  }
                >
                  <Link href={item.href}>{item.label}</Link>
                  {item.dropdown && <span aria-hidden="true">{openDropdown === item.label ? "−" : "+"}</span>}
                </button>
                {item.dropdown && openDropdown === item.label && (
                  <div className="pb-2 pl-4 flex flex-col gap-2">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="text-small text-neutral-600 py-1"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="px-gutter pb-6">
            <div className="w-full">
              <PrimaryCTA label="Book a Free Briefing" href="/contact" ctaLocation="mobile_menu" />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
