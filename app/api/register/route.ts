import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { buildLeadEmail } from "@/lib/lead-email";

export const runtime = "nodejs";

const clean = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Emails the lead to the team over SMTP. Configure SMTP_* and LEAD_TO in .env.local (see .env.example). */
async function mailLead(lead: Record<string, string>) {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, MAIL_FROM, LEAD_TO } = process.env;
  const to = (LEAD_TO ?? "").split(",").map((a) => a.trim()).filter(Boolean);
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !to.length) return null; // not configured
  const port = Number(SMTP_PORT) || 587;
  const transport = nodemailer.createTransport({ host: SMTP_HOST, port, secure: SMTP_SECURE ? SMTP_SECURE === "true" : port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
  const { subject, text, html } = buildLeadEmail(lead);
  await transport.sendMail({ from: MAIL_FROM || SMTP_USER, to, replyTo: lead.email, subject, text, html });
  return true;
}

/**
 * Receives registrations and newsletter sign-ups.
 * Emails each lead to LEAD_TO over SMTP, and also forwards it as JSON to LEAD_WEBHOOK_URL if set.
 * With neither configured, leads are only logged to the server console.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }

  const type = body.type === "newsletter" ? "newsletter" : body.type === "brochure" ? "brochure" : "register";
  const lead = {
    type,
    name: clean(body.name),
    phone: clean(body.phone, 40),
    email: clean(body.email),
    size: clean(body.size, 60),
    budget: clean(body.budget, 60),
    purpose: clean(body.purpose, 40),
    country: clean(body.country, 60),
    source: "emaar-hills-website",
    receivedAt: new Date().toISOString(),
  };

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email))
    return NextResponse.json({ error: "A valid email is required." }, { status: 422 });
  if (type === "brochure" && !lead.name)
    return NextResponse.json({ error: "Name is required." }, { status: 422 });
  if (type === "register" && (!lead.name || lead.phone.length < 6))
    return NextResponse.json({ error: "Name and phone are required." }, { status: 422 });

  let delivered = false;
  try { delivered = !!(await mailLead(lead)); } catch (e) {
    console.error("[lead] SMTP send failed", e);
    return NextResponse.json({ error: "Could not send your enquiry. Please try again." }, { status: 502 });
  }
  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) }).catch(() => null);
    if (!r || !r.ok) return NextResponse.json({ error: "Could not forward lead." }, { status: 502 });
    delivered = true;
  }
  if (!delivered) console.log("[lead]", lead);
  return NextResponse.json({ ok: true });
}
