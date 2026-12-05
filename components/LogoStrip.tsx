// components/LogoStrip.tsx
// Client/partner logos per Build Spec §6 and Addendum §3.
// Renders nothing if fewer than 3 logos. Every logo carries an accessible name (alt = name).

import Image from "next/image";

export interface Logo {
  name: string;
  src: string;
  href?: string;
}

interface LogoStripProps {
  logos: Logo[];
  heading?: string;
}

const MIN_LOGOS = 3;

export default function LogoStrip({
  logos,
  heading = "Organisations we work with",
}: LogoStripProps) {
  if (logos.length < MIN_LOGOS) return null;

  return (
    <section className="w-full">
      <div className="max-w-content mx-auto px-gutter py-section-sm flex flex-col items-center gap-6">
        <h2 className="text-eyebrow uppercase text-neutral-600 text-center">
          {heading}
        </h2>
        <ul className="flex flex-wrap items-center justify-center gap-8">
          {logos.map((logo) => {
            const image = (
              <Image
                src={logo.src}
                alt={logo.name}
                width={120}
                height={48}
                className="h-12 w-auto object-contain"
              />
            );
            return (
              <li key={logo.name} className="flex min-h-[44px] items-center">
                {logo.href ? (
                  <a href={logo.href} className="flex items-center">
                    {image}
                  </a>
                ) : (
                  image
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
