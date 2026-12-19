import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

interface OgParams {
  /** Small label above the title, e.g. "Case study" or "Insights - Strategy". */
  label: string;
  title: string;
  /** One line at the bottom of the image. */
  footer: string;
}

/** Shared 1200x630 social image template used by every OG route. */
export function renderOgImage({ label, title, footer }: OgParams): ImageResponse {
  const fontSize = title.length > 90 ? 50 : title.length > 60 ? 58 : 68;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          background: "#0A2E21",
          padding: "72px",
          color: "#FAFAF9",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              width: 20,
              height: 20,
              borderRadius: 10,
              background: "#1E7A55",
            }}
          />
          <div style={{ display: "flex", fontSize: 34, color: "#FAFAF9" }}>
            Tulip Partners
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#DCEEE4",
            }}
          >
            {label}
          </div>
          <div
            style={{
              display: "flex",
              fontSize,
              fontWeight: 700,
              lineHeight: 1.15,
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 30, color: "#DCEEE4" }}>
          {footer}
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
