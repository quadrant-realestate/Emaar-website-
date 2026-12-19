import type { Metadata } from "next";
import { Frame, Band, C, Faq, Mosaic, PageHero, Sources } from "@/components/ui";

export const metadata: Metadata = {
  title: "How to Buy at Emaar Hills: Off-Plan Steps, Fees and Golden Visa",
  description: "From registering interest to handover: the regulated off-plan path in Dubai.",
};

export default function Page() {
  return (
    <>
      <PageHero title="How to buy at Emaar Hills" sub="From registering interest to handover: the regulated off-plan path in Dubai." img="p-living-1" crumb="How to Buy" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">The path</div><h2>Off-plan steps</h2><Frame name="d-creek-pier" alt="Pier at sunset with the Dubai skyline in the haze" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" /></div>
          <p className="lead">Buying off-plan from Emaar in Dubai follows a regulated path: register interest, reserve at launch, sign the sales agreement, register with DLD (Oqood), pay instalments into the project escrow account, then handover.</p>
        </div>
      </section>

      <Band kicker="After handover" title="Life once the keys are yours" cols={2} shots={[
        { name: "p-infinity", alt: "Villa infinity pool over the sea", cap: "After handover: pools and terraces" },
        { name: "p-golf-links", alt: "Golf links with bunkers under a soft sky", cap: "After handover: golf on the doorstep" },
      ]} />

      <section className="sec stone" style={{ paddingTop: 60 }}>
        <div className="wrap">
          <ol className="steps">
            <li><div><h3>Register interest (now)</h3><p>Join the list so you receive the price list, floor plans and payment plan on release.</p></div></li>
            <li><div><h3>Expression of interest / reservation (at launch)</h3><p>For high-demand Emaar launches, buyers typically pay a refundable or adjustable booking amount to secure a unit selection slot. The amount for Emaar Hills has not been announced.</p></div></li>
            <li><div><h3>Sales and purchase agreement</h3><p>Signed with Emaar, setting out the price, payment plan and expected completion date.</p></div></li>
            <li><div><h3>DLD registration (Oqood)</h3><p>Off-plan sales are registered with the Dubai Land Department; the registration fee is 4% of the price. <C n={[16]} /></p></div></li>
            <li><div><h3>Escrow payments</h3><p>Under Dubai Law No. 8 of 2007, buyer payments for off-plan units go into the project’s escrow account, released to the developer against construction progress. <C n={[17]} /></p></div></li>
            <li><div><h3>Handover</h3><p>On completion, pay the final instalment, receive keys and the title deed.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Stay safe</div><h2>Protect yourself</h2><Frame name="d-metro-burj" alt="Dubai Metro train with Burj Khalifa in the distance" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" /></div>
          <ul className="ck">
            <li>Only buy once the project is registered with DLD and has an escrow account. <C n={[17]} /></li>
            <li>Check that any advert shows a valid DLD Trakheesi permit and Madmoun QR code. <C n={[14, 15]} /></li>
            <li>Pay only into the official escrow account named in your agreement, never to an individual.</li>
          </ul>
        </div>
      </section>

      <section className="sec stone">
        <div className="wrap grid2">
          <div><div className="kicker">Questions</div><h2>Buyer FAQ</h2><Frame name="p-mall-atrium" alt="Luxury shopping gallery with a glass roof" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" /></div>
          <Faq items={[
            ["Can foreigners buy at Emaar Hills?", "Emaar markets Emaar Hills to global investors. Freehold eligibility depends on the plot’s designation, which Emaar and the Dubai Land Department confirm at registration."],
            ["What is the DLD fee on an off-plan purchase in Dubai?", "The Dubai Land Department charges a registration fee of 4% of the property value on purchases, payable when the sale is registered (Oqood for off-plan)."],
            ["Does an Emaar Hills mansion qualify for a Golden Visa?", "Under UAE rules, property owners with property worth at least AED 2 million can apply for a 10-year Golden Visa, subject to ICP conditions. Rules for off-plan property should be checked with ICP at the time of purchase."],
          ]} />
        </div>
      </section>

      <Mosaic shots={[
        { name: "d-handshake", alt: "Handshake across a desk with documents", cap: "Agreeing terms" },
        { name: "d-sign-table", alt: "Signing documents at a table", cap: "Signing the agreement" },
        { name: "d-office-2", alt: "Modern office meeting space", cap: "Meeting the adviser" },
      ]} />

      <Sources ids={[14, 15, 16, 17, 18]} />
    </>
  );
}
