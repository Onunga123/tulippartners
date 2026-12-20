// components/Header.tsx
// Primary navigation per Build Spec section 2: 6 nav items + 1 CTA, capped, dropdowns for
// Services/Industries/About, mobile hamburger -> accordion, sticky bar with the booking CTA.
// Accessibility: every dropdown has its own toggle button (keyboard, touch and mouse),
// Escape closes menus, and the mobile menu closes after a link is chosen or the page changes.

"use client";

import { useRef, useState, type FocusEvent, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import PrimaryCTA from "@/components/PrimaryCTA";

type NavItem = {
  label: string;
  href: string;
  dropdown?: { label: string; href: string }[];
};

const NAV_ITEMS: NavItem[] = [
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

const menuId = (prefix: string, label: string) =>
  `${prefix}-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${
        open ? "rotate-180" : ""
      }`}
    >
      <path d="M5 8l5 5 5-5" />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [mobileOpenAt, setMobileOpenAt] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [desktopOpen, setDesktopOpen] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // The mobile menu counts as open only on the page where it was opened, so it closes by
  // itself after any navigation, including the browser back and forward buttons.
  const mobileOpen = mobileOpenAt === pathname;

  const closeMobile = () => {
    setMobileOpenAt(null);
    setMobileSection(null);
  };

  const toggleMobile = () => {
    if (mobileOpen) {
      closeMobile();
    } else {
      setMobileSection(null);
      setMobileOpenAt(pathname);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Escape") return;
    if (desktopOpen) {
      const owner = (event.target as HTMLElement).closest("[data-nav-item]");
      owner?.querySelector<HTMLButtonElement>("button[aria-expanded]")?.focus();
      setDesktopOpen(null);
    }
    if (mobileOpen) {
      closeMobile();
      menuButtonRef.current?.focus();
    }
  };

  return (
    <header
      className="sticky top-0 z-40 bg-neutral-50 border-b border-neutral-300"
      style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      onKeyDown={handleKeyDown}
    >
      <div className="max-w-content mx-auto flex items-center justify-between px-gutter py-4">
        <Link href="/" className="flex items-center" onClick={closeMobile}>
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

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-5">
          {NAV_ITEMS.map((item) => {
            const open = desktopOpen === item.label;
            const id = menuId("desktop-menu", item.label);
            return (
              <div
                key={item.label}
                data-nav-item
                className="relative flex items-center"
                onPointerEnter={(event) => {
                  if (item.dropdown && event.pointerType === "mouse") setDesktopOpen(item.label);
                }}
                onPointerLeave={(event) => {
                  if (item.dropdown && event.pointerType === "mouse") {
                    setDesktopOpen((current) => (current === item.label ? null : current));
                  }
                }}
                onBlur={(event: FocusEvent<HTMLDivElement>) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                    setDesktopOpen((current) => (current === item.label ? null : current));
                  }
                }}
              >
                <Link
                  href={item.href}
                  className="text-body text-neutral-900 hover:text-brand-600 font-medium"
                >
                  {item.label}
                </Link>
                {item.dropdown && (
                  <button
                    type="button"
                    className="flex h-11 w-8 items-center justify-center text-neutral-900 hover:text-brand-600"
                    aria-expanded={open}
                    aria-controls={id}
                    aria-label={`${item.label} menu`}
                    onClick={() => setDesktopOpen(open ? null : item.label)}
                  >
                    <Chevron open={open} />
                  </button>
                )}
                {item.dropdown && open && (
                  <div id={id} className="absolute top-full left-0 pt-2 min-w-[220px]">
                    <div className="bg-white border border-neutral-300 rounded-lg shadow-card py-2">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setDesktopOpen(null)}
                          className="block px-4 py-2 text-small text-neutral-900 hover:bg-neutral-100"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <PrimaryCTA label="Book a Free Briefing" href="/contact" ctaLocation="nav" />
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="lg:hidden flex items-center justify-center w-11 h-11"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={toggleMobile}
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
          <ul className="flex flex-col px-gutter py-4">
            {NAV_ITEMS.map((item) => {
              const open = mobileSection === item.label;
              const id = menuId("mobile-menu", item.label);
              return (
                <li key={item.label} className="border-b border-neutral-100">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={closeMobile}
                      className="flex min-h-[44px] flex-1 items-center text-body font-medium text-neutral-900"
                    >
                      {item.label}
                    </Link>
                    {item.dropdown && (
                      <button
                        type="button"
                        className="flex h-11 w-11 items-center justify-center text-neutral-900"
                        aria-expanded={open}
                        aria-controls={id}
                        aria-label={`${item.label} menu`}
                        onClick={() => setMobileSection(open ? null : item.label)}
                      >
                        <Chevron open={open} />
                      </button>
                    )}
                  </div>
                  {item.dropdown && open && (
                    <ul id={id} className="flex flex-col pb-2 pl-4">
                      {item.dropdown.map((sub) => (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            onClick={closeMobile}
                            className="flex min-h-[44px] items-center text-small text-neutral-600"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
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