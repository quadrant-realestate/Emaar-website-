"use client";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";

type State = "idle" | "sending" | "sent" | "error";

async function send(payload: Record<string, unknown>) {
  const r = await fetch("/api/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  if (!r.ok) throw new Error("failed");
}

export default function RegisterForm() {
  const id = useId();
  const router = useRouter();
  const [state, setState] = useState<State>("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    if (!f.checkValidity()) { f.reportValidity(); return; }
    setState("sending");
    try {
      await send({ type: "register", ...Object.fromEntries(new FormData(f)) });
      setState("sent");
      router.push("/thank-you");
    } catch { setState("error"); }
  }
  if (state === "sent")
    return (
      <div className="form-ok" style={{ display: "block" }} role="status">
        <h3>Thank you. We have your details.</h3>
        <p>A senior adviser will contact you shortly with the price list, payment plan and floor plans.</p>
      </div>
    );
  return (
    <form onSubmit={onSubmit} aria-label="Register interest in Emaar Hills">
      <div className="row2">
        <div className="fld"><input id={id + "n"} name="name" placeholder=" " required autoComplete="name" /><label htmlFor={id + "n"}>Full name</label></div>
        <div className="fld"><input id={id + "p"} name="phone" type="tel" placeholder=" " required autoComplete="tel" /><label htmlFor={id + "p"}>Phone</label></div>
      </div>
      <div className="fld"><input id={id + "e"} name="email" type="email" placeholder=" " required autoComplete="email" /><label htmlFor={id + "e"}>Email</label></div>
      <div className="row2">
        <div className="fld"><select id={id + "s"} name="size"><option>Not sure yet</option><option>10,000 sq ft</option><option>12,000 sq ft</option><option>15,000 sq ft and above</option></select><label htmlFor={id + "s"}>Mansion size</label></div>
        <div className="fld"><select id={id + "b"} name="budget"><option>Prefer not to say</option><option>Under AED 30M</option><option>AED 30M to 45M</option><option>AED 45M to 60M</option><option>Above AED 60M</option></select><label htmlFor={id + "b"}>Budget (AED)</label></div>
      </div>
      <div className="row2">
        <div className="fld"><select id={id + "u"} name="purpose"><option>Live in</option><option>Invest</option></select><label htmlFor={id + "u"}>Buying to</label></div>
        <div className="fld"><input id={id + "c"} name="country" placeholder=" " autoComplete="country-name" /><label htmlFor={id + "c"}>Country of residence</label></div>
      </div>
      <label className="chk"><input type="checkbox" name="consent" required /><span>I agree to be contacted about Emaar Hills by phone, WhatsApp or email.</span></label>
      <button className="btn solid" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Request the price list"}</button>
      {state === "error" && <p role="alert" style={{ marginTop: 16, color: "#9b2c2c" }}>We could not send your details. Check your connection and try again.</p>}
    </form>
  );
}

/** Compact "request the brochure" form: name and email, sent to the team as a brochure request. */
export function BrochureForm() {
  const id = useId();
  const [state, setState] = useState<State>("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    if (!f.checkValidity()) { f.reportValidity(); return; }
    setState("sending");
    try { await send({ type: "brochure", ...Object.fromEntries(new FormData(f)) }); setState("sent"); } catch { setState("error"); }
  }
  if (state === "sent") return <p className="bro-ok" role="status">Thank you. Your brochure and floor plans will be sent to your email shortly.</p>;
  return (
    <form className="bro-form" onSubmit={onSubmit} aria-label="Request the Emaar Hills brochure">
      <div className="fld"><input id={id + "n"} name="name" placeholder=" " required autoComplete="name" /><label htmlFor={id + "n"}>Full name</label></div>
      <div className="fld"><input id={id + "e"} name="email" type="email" placeholder=" " required autoComplete="email" /><label htmlFor={id + "e"}>Email</label></div>
      <button className="btn solid" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : state === "error" ? "Try again" : "Send me the brochure"}</button>
    </form>
  );
}

export function NewsletterForm() {
  const [state, setState] = useState<State>("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    setState("sending");
    try { await send({ type: "newsletter", email: new FormData(f).get("email") }); setState("sent"); } catch { setState("error"); }
  }
  if (state === "sent") return <p role="status" style={{ color: "var(--brass)" }}>Thank you. You will get the monthly update.</p>;
  return (
    <form className="news" onSubmit={onSubmit}>
      <input type="email" name="email" placeholder="Your email" aria-label="Your email" required />
      <button disabled={state === "sending"}>{state === "error" ? "TRY AGAIN" : "SIGN UP"}</button>
    </form>
  );
}
