import { NextResponse } from "next/server";
import { Resend } from "resend";

// PRE-LAUNCH SWITCH-OVER (required before go-live):
// "onboarding@resend.dev" is Resend's test sender and can only deliver to the
// email address the Resend account was created with. Once tulippartners.co.ke
// is verified in Resend, set RESEND_FROM_EMAIL (e.g. enquiries@tulippartners.co.ke)
// in .env.local AND the Vercel dashboard. No code change is needed.
const DEFAULT_FROM = "onboarding@resend.dev";

const LIMITS = {
  name: 120,
  organisation: 160,
  email: 254,
  phone: 40,
  sector: 80,
  message: 5000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ");
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  const raw = (body ?? {}) as Record<string, unknown>;
  const data = {
    name: clean(raw.name, LIMITS.name),
    organisation: clean(raw.organisation, LIMITS.organisation),
    email: clean(raw.email, LIMITS.email),
    phone: clean(raw.phone, LIMITS.phone),
    sector: clean(raw.sector, LIMITS.sector),
    message: clean(raw.message, LIMITS.message),
  };

  if (!data.name || !data.message || !EMAIL_PATTERN.test(data.email)) {
    return NextResponse.json({ ok: false, error: "Missing or invalid fields" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("[api/contact] RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
    return NextResponse.json({ ok: false, error: "Not configured" }, { status: 500 });
  }

  const from = process.env.RESEND_FROM_EMAIL || DEFAULT_FROM;
  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: `Tulip Partners Website <${from}>`,
      to: [to],
      replyTo: data.email,
      subject: `New website enquiry from ${singleLine(data.name)}`,
      text: [
        `Name: ${data.name}`,
        `Organisation: ${data.organisation || "-"}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone || "-"}`,
        `Sector: ${data.sector || "-"}`,
        "",
        "Message:",
        data.message,
      ].join("\n"),
    });

    if (error) {
      console.error("[api/contact] Resend rejected the send:", error.message);
      return NextResponse.json({ ok: false, error: "Send failed" }, { status: 502 });
    }
  } catch (err) {
    console.error("[api/contact] Resend request failed:", err);
    return NextResponse.json({ ok: false, error: "Send failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
