"use client";
import { usePathname, useRouter } from "next/navigation";
import { href, langOf, UI } from "@/lib/i18n";
import { useId, useState } from "react";

type State = "idle" | "sending" | "sent" | "error";

async function send(payload: Record<string, unknown>) {
  const r = await fetch("/api/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  if (!r.ok) throw new Error("failed");
}

export default function RegisterForm() {
  const id = useId();
  const router = useRouter();
  const lang = langOf(usePathname());
  const T = UI[lang];
  const [state, setState] = useState<State>("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    if (!f.checkValidity()) { f.reportValidity(); return; }
    setState("sending");
    try {
      await send({ type: "register", lang, ...Object.fromEntries(new FormData(f)) });
      setState("sent");
      router.push(href(lang, "/thank-you"));
    } catch { setState("error"); }
  }
  if (state === "sent")
    return (
      <div className="form-ok" style={{ display: "block" }} role="status">
        <h3>{T.regOkTitle}</h3>
        <p>{T.regOkText}</p>
      </div>
    );
  return (
    <form onSubmit={onSubmit} aria-label={T.regAria}>
      <div className="row2">
        <div className="fld"><input id={id + "n"} name="name" placeholder=" " required autoComplete="name" /><label htmlFor={id + "n"}>{T.fullName}</label></div>
        <div className="fld"><input id={id + "p"} name="phone" type="tel" placeholder=" " required autoComplete="tel" /><label htmlFor={id + "p"}>{T.phone}</label></div>
      </div>
      <div className="fld"><input id={id + "e"} name="email" type="email" placeholder=" " required autoComplete="email" /><label htmlFor={id + "e"}>{T.email}</label></div>
      <label className="chk"><input type="checkbox" name="consent" required /><span>{T.consent}</span></label>
      <button className="btn solid" type="submit" disabled={state === "sending"}>{state === "sending" ? T.sending : T.regTitle}</button>
      {state === "error" && <p role="alert" style={{ marginTop: 16, color: "#9b2c2c" }}>{T.regErr}</p>}
    </form>
  );
}

/** Compact "request the brochure" form: name and email, sent to the team as a brochure request. */
export function BrochureForm() {
  const id = useId();
  const lang = langOf(usePathname());
  const T = UI[lang];
  const [state, setState] = useState<State>("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    if (!f.checkValidity()) { f.reportValidity(); return; }
    setState("sending");
    try { await send({ type: "brochure", lang, ...Object.fromEntries(new FormData(f)) }); setState("sent"); } catch { setState("error"); }
  }
  if (state === "sent") return <p className="bro-ok" role="status">{T.broOk}</p>;
  return (
    <form className="bro-form" onSubmit={onSubmit} aria-label={T.broAria}>
      <div className="fld"><input id={id + "n"} name="name" placeholder=" " required autoComplete="name" /><label htmlFor={id + "n"}>{T.fullName}</label></div>
      <div className="fld"><input id={id + "e"} name="email" type="email" placeholder=" " required autoComplete="email" /><label htmlFor={id + "e"}>{T.email}</label></div>
      <button className="btn solid" type="submit" disabled={state === "sending"}>{state === "sending" ? T.sending : state === "error" ? T.tryAgain : T.broBtn}</button>
    </form>
  );
}

export function NewsletterForm() {
  const lang = langOf(usePathname());
  const T = UI[lang];
  const [state, setState] = useState<State>("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    setState("sending");
    try { await send({ type: "newsletter", lang, email: new FormData(f).get("email") }); setState("sent"); } catch { setState("error"); }
  }
  if (state === "sent") return <p role="status" style={{ color: "var(--brass)" }}>{T.newsOk}</p>;
  return (
    <form className="news" onSubmit={onSubmit}>
      <input type="email" name="email" placeholder={T.yourEmail} aria-label={T.yourEmail} required />
      <button disabled={state === "sending"}>{state === "error" ? T.tryAgain : T.signUp}</button>
    </form>
  );
}
