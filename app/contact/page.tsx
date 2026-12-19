import type { Metadata } from "next";
import { Full, Keep, Mosaic, PageHero, Register, Split } from "@/components/ui";
import { WA } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact Quadrant Properties: Emaar Hills",
  description: "Register interest in Emaar Hills, or message Quadrant Properties on WhatsApp or email.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Contact Quadrant Properties" sub="Register interest in Emaar Hills, or message Quadrant directly." img="p-mansion-terrace" crumb="Contact" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Get in touch</div><h2>Talk to Quadrant</h2></div>
          <dl className="facts" style={{ margin: 0 }}>
            <div className="fact"><dt>WhatsApp</dt><dd><a href={WA}>+971 50 000 0000</a></dd></div>
            <div className="fact"><dt>Email</dt><dd><a href="mailto:info@quadrant.ae">info@quadrant.ae</a></dd></div>
            <div className="fact"><dt>Location</dt><dd>Dubai, United Arab Emirates</dd></div>
            <div className="fact"><dt>Licence</dt><dd>Independent RERA-licensed broker, not Emaar</dd></div>
          </dl>
        </div>
      </section>

      <Mosaic shots={[
        { name: "d-consult", alt: "Adviser reviewing a document with a client", cap: "Straight answers from an adviser" },
        { name: "d-keys-hand", alt: "Hand holding house keys", cap: "From enquiry to keys" },
        { name: "d-viewing", alt: "Two people walking through a bright new home", cap: "Viewings and walk-throughs" },
      ]} />

      <Full img="d-sunset-1" alt="Dubai skyline at sunset above the highways" title="Message Quadrant" line="Register interest or write on WhatsApp." />

      <Split img="d-team-2" alt="Team meeting with laptops around a table" kicker="Talk to a person" title="Straight answers" flip>
        <p className="lead" style={{ marginTop: 28 }}>Message Quadrant on WhatsApp, or register your interest. The team will send the price list, floor plans and payment plan the day Emaar releases them.</p>
      </Split>

      <Keep keys={["index", "price", "faq"]} />
      <Register />
    </>
  );
}
