import { NextResponse } from "next/server";

export const runtime = "nodejs";

const clean = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/**
 * Receives registrations and newsletter sign-ups.
 * Set LEAD_WEBHOOK_URL (CRM, Zapier, Make, etc.) to forward each lead as JSON.
 * Without it, leads are only logged to the server console.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }

  const type = body.type === "newsletter" ? "newsletter" : "register";
  const lead = {
    type,
    name: clean(body.name),
    phone: clean(body.phone, 40),
    email: clean(body.email),
    size: clean(body.size, 60),
    budget: clean(body.budget, 60),
    purpose: clean(body.purpose, 40),
    source: "emaar-hills-website",
    receivedAt: new Date().toISOString(),
  };

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email))
    return NextResponse.json({ error: "A valid email is required." }, { status: 422 });
  if (type === "register" && (!lead.name || lead.phone.length < 6))
    return NextResponse.json({ error: "Name and phone are required." }, { status: 422 });

  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) }).catch(() => null);
    if (!r || !r.ok) return NextResponse.json({ error: "Could not forward lead." }, { status: 502 });
  } else {
    console.log("[lead]", lead);
  }
  return NextResponse.json({ ok: true });
}
