import { NextResponse } from "next/server";

/**
 * Contact form endpoint.
 *
 * Validates the payload and returns a result. It does NOT yet send email or
 * push to a CRM — wire that in where marked below (e.g. Resend, SendGrid,
 * HubSpot). Until then it logs server-side so submissions aren't lost in dev.
 */
export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = String(data.name ?? "").trim();
  const email = String(data.email ?? "").trim();
  const message = String(data.message ?? "").trim();
  const company = String(data.company ?? "").trim();
  const budget = String(data.budget ?? "").trim();

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "Please enter a valid email address.";
  if (message.length < 10)
    errors.message = "Please tell us a little more (10+ characters).";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  // TODO: send email / create CRM lead here.
  // e.g. await resend.emails.send({ ... })
  console.info("[contact] new inquiry:", { name, email, company, budget });

  return NextResponse.json({ ok: true });
}
