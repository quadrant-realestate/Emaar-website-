/** Branded HTML and plain-text bodies for the lead email sent to the team. Table layout and inline styles for mail clients. */

const INK = "#111112";
const PAPER = "#F6F2EA";
const CARD = "#FBF9F5";
const STONE = "#E4DDD0";
const BRASS = "#8a7a5f";
const TEXT = "#2a2a2c";
const MUTED = "#6b6a66";
const SERIF = "Marcellus, Optima, Candara, Georgia, serif";
const SANS = "Lato, 'Segoe UI', Helvetica, Arial, sans-serif";

const esc = (v: string) => v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const LABELS: Record<string, string> = {
  name: "Name",
  phone: "Phone / WhatsApp",
  email: "Email",
  size: "Mansion size",
  budget: "Budget (AED)",
  purpose: "Buying to",
  source: "Source",
  receivedAt: "Received (Dubai time)",
};
const ORDER = ["name", "phone", "email", "size", "budget", "purpose", "source", "receivedAt"];

function dubaiTime(iso: string) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dubai", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false }).format(d);
}

function display(key: string, value: string) {
  return key === "receivedAt" ? dubaiTime(value) : value;
}

function button(href: string, label: string, solid: boolean) {
  const bg = solid ? INK : "transparent";
  const color = solid ? "#ffffff" : INK;
  return `<a href="${esc(href)}" style="display:inline-block;padding:13px 24px;margin:0 10px 10px 0;background:${bg};color:${color};border:1px solid ${INK};font-family:${SANS};font-size:12px;letter-spacing:2px;text-transform:uppercase;text-decoration:none">${esc(label)}</a>`;
}

export function buildLeadEmail(lead: Record<string, string>) {
  const isNews = lead.type === "newsletter";
  const title = isNews ? "Newsletter sign-up" : "New enquiry";
  const who = lead.name || lead.email;
  const subject = `Emaar Hills ${isNews ? "newsletter sign-up" : "enquiry"}: ${who}`;

  const keys = ORDER.filter((k) => lead[k] && !(k === "name" && !isNews));
  const text = [title, who, "", ...keys.map((k) => `${LABELS[k]}: ${display(k, lead[k])}`)].join("\n");

  const rows = keys
    .map((k) => {
      const v = display(k, lead[k]);
      let cell = esc(v);
      if (k === "phone") cell = `<a href="tel:${esc(v.replace(/[^\d+]/g, ""))}" style="color:${INK};text-decoration:underline">${esc(v)}</a>`;
      if (k === "email") cell = `<a href="mailto:${esc(v)}" style="color:${INK};text-decoration:underline">${esc(v)}</a>`;
      return `<tr>
        <td style="padding:14px 0;border-top:1px solid ${STONE};width:38%;font-family:${SANS};font-size:11px;letter-spacing:1.6px;text-transform:uppercase;color:${MUTED};vertical-align:top">${esc(LABELS[k])}</td>
        <td style="padding:14px 0;border-top:1px solid ${STONE};font-family:${SANS};font-size:16px;line-height:1.5;color:${TEXT};vertical-align:top">${cell}</td>
      </tr>`;
    })
    .join("");

  const waDigits = (lead.phone || "").replace(/\D/g, "");
  const actions =
    (lead.email ? button(`mailto:${lead.email}`, "Reply by email", true) : "") +
    (waDigits.length >= 7 ? button(`https://wa.me/${waDigits}`, "Message on WhatsApp", false) : "");

  const html = `<!doctype html>
<html><body style="margin:0;padding:0;background:${PAPER}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PAPER};padding:28px 12px">
  <tr><td align="center">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:${CARD};border:1px solid ${STONE}">
      <tr><td style="background:${INK};padding:26px 32px">
        <div style="font-family:${SERIF};font-size:24px;letter-spacing:6px;color:#ffffff">EMAAR HILLS</div>
        <div style="font-family:${SANS};font-size:10px;letter-spacing:3px;color:#cbbf9f;margin-top:6px">BY QUADRANT PROPERTIES</div>
      </td></tr>
      <tr><td style="padding:34px 32px 8px">
        <div style="font-family:${SANS};font-size:11px;letter-spacing:2.4px;text-transform:uppercase;color:${BRASS}">${esc(title)}</div>
        <div style="font-family:${SERIF};font-size:30px;line-height:1.15;color:${INK};margin-top:10px">${esc(who)}</div>
      </td></tr>
      <tr><td style="padding:14px 32px 6px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-bottom:1px solid ${STONE}">${rows}</table>
      </td></tr>
      <tr><td style="padding:26px 32px 8px">${actions}</td></tr>
      ${isNews ? "" : `<tr><td style="padding:6px 32px 0;font-family:${SANS};font-size:13px;line-height:1.6;color:${MUTED}">The visitor ticked the box agreeing to be contacted about Emaar Hills by phone, WhatsApp or email.</td></tr>`}
      <tr><td style="padding:28px 32px 30px;font-family:${SANS};font-size:12px;line-height:1.6;color:${MUTED}">Sent from the Emaar Hills website. Quadrant Properties is an independent broker and is not affiliated with Emaar.</td></tr>
    </table>
  </td></tr>
</table>
</body></html>`;

  return { subject, text, html };
}
