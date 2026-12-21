import type { Metadata } from "next";
import { Band, Faq, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "How to Buy at Emaar Hills: Off-Plan Steps, Fees and Golden Visa",
  description: "From registering interest to handover: the regulated off-plan path in Dubai.",
};

export default function Page() {
  return (
    <>
      <PageHero title="How to buy at Emaar Hills" sub="From registering interest to handover: the regulated off-plan path in Dubai." img="d-pool-house" crumb="How to Buy" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">The path</div><h2>Off-plan steps</h2></div>
          <p className="lead">Buying off-plan from Emaar in Dubai follows a regulated path: register interest, reserve at launch, sign the sales agreement, register with DLD (Oqood), pay instalments into the project escrow account, then handover.</p>
        </div>
      </section>

      <Band kicker="After handover" title="Life once the keys are yours" cols={1} shots={[
        { name: "p-golf-links", alt: "Golf links with bunkers under a soft sky", cap: "After handover: golf on the doorstep" },
      ]} />

      <section className="sec stone" style={{ paddingTop: 60 }}>
        <div className="wrap">
          <ol className="steps">
            <li><div><h3>Register interest (now)</h3><p>An adviser sends you the price list, floor plans and payment plan and arranges a private briefing.</p></div></li>
            <li><div><h3>Expression of interest / reservation (at launch)</h3><p>For high-demand Emaar launches, buyers typically pay a refundable or adjustable booking amount to secure a unit selection slot. Your adviser will confirm the amount for Emaar Hills.</p></div></li>
            <li><div><h3>Sales and purchase agreement</h3><p>Signed with Emaar, setting out the price, payment plan and expected completion date.</p></div></li>
            <li><div><h3>DLD registration (Oqood)</h3><p>Off-plan sales are registered with the Dubai Land Department; the registration fee is 4% of the price.</p></div></li>
            <li><div><h3>Escrow payments</h3><p>Under Dubai Law No. 8 of 2007, buyer payments for off-plan units go into the project’s escrow account, released to the developer against construction progress.</p></div></li>
            <li><div><h3>Handover</h3><p>On completion, pay the final instalment, receive keys and the title deed.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Stay safe</div><h2>Protect yourself</h2></div>
          <ul className="ck">
            <li>Only buy once the project is registered with the Dubai Land Department and has an escrow account.</li>
            <li>Check that any advert shows a valid DLD Trakheesi permit and Madmoun QR code.</li>
            <li>Pay only into the official escrow account named in your agreement, never to an individual.</li>
          </ul>
        </div>
      </section>

      <section className="sec stone">
        <div className="wrap grid2">
          <div><div className="kicker">Questions</div><h2>Buyer FAQ</h2></div>
          <Faq items={[
            ["Can foreigners buy at Emaar Hills?", "Yes. Foreign nationals can buy at Emaar Hills: it is a freehold community open to all nationalities."],
            ["What is the DLD fee on an off-plan purchase in Dubai?", "The Dubai Land Department charges a registration fee of 4% of the property value on purchases, payable when the sale is registered (Oqood for off-plan)."],
            ["Does an Emaar Hills mansion qualify for a Golden Visa?", "Under UAE rules, property owners with property worth at least AED 2 million can apply for a 10-year Golden Visa, subject to ICP conditions. Rules for off-plan property should be checked with ICP at the time of purchase."],
          ]} />
        </div>
      </section>


    </>
  );
}
