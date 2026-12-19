import { renderOgImage } from "@/lib/og";

export const dynamic = "force-static";

/** Default social image for every page, served at /og-default.png. */
export function GET() {
  return renderOgImage({
    label: "AI consultancy",
    title: "Practical AI Strategy, Training & Governance in Kenya",
    footer: "Nairobi, Kenya",
  });
}
