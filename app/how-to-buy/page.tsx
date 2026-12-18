import type { Metadata } from "next";
import { C, Faq, Frame, Keep, PageHero, Register, Sources } from "@/components/ui";

export const metadata: Metadata = {
  title: "How to Buy at Emaar Hills: Off-Plan Steps, Fees and Golden Visa",
  description: "From registering interest to handover: the regulated off-plan path in Dubai.",
};

export default function Page() {
  return (
    <>
      <PageHero title="How to buy at Emaar Hills" sub="From registering interest to handover: the regulated off-plan path in Dubai." img="g-living" crumb="How to Buy" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">The path</div><h2>Off-plan steps</h2></div>
          <p className="lead">Buying off-plan from Emaar in Dubai follows a regulated path: register interest, reserve at launch, sign the sales agreement, register with DLD (Oqood), pay instalments into the project escrow account, then handover.</p>
        </div>
      </section>

      <section className="sec stone" style={{ paddingTop: 60 }}>
        <div className="wrap">
          <ol className="steps">
            <li><div><h3>Register interest (now)</h3><p>Join the list with a licensed broker so you receive the price list, floor plans and payment plan on release.</p></div></li>
            <li><div><h3>Expression of interest / reservation (at launch)</h3><p>For high-demand Emaar launches, buyers typically pay a refundable or adjustable booking amount to secure a unit selection slot. The amount for Emaar Hills has not been announced.</p></div></li>
            <li><div><h3>Sales and purchase agreement</h3><p>Signed with Emaar, setting out the price, payment plan and expected completion date.</p></div></li>
            <li><div><h3>DLD registration (Oqood)</h3><p>Off-plan sales are registered with the Dubai Land Department; the registration fee is 4% of the price. <C n={[16]} /></p></div></li>
            <li><div><h3>Escrow payments</h3><p>Under Dubai Law No. 8 of 2007, buyer payments for off-plan units go into the project’s escrow account, released to the developer against construction progress. <C n={[17]} /></p></div></li>
            <li><div><h3>Handover</h3><p>On completion, pay the final instalment, receive keys and the title deed.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="sec tight">
        <div className="wrap">
          <div className="band c3">
            <Frame name="c1-tr" alt="Modern villa on a tree-lined street" ratio="ratio-45" par />
            <Frame name="c2-tr" alt="Turquoise lagoon beside contemporary villas" ratio="ratio-45" par />
            <Frame name="c2-br" alt="Sunset over waterside villas" ratio="ratio-45" par />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Stay safe</div><h2>Protect yourself</h2></div>
          <ul className="ck">
            <li>Only buy once the project is registered with DLD and has an escrow account. <C n={[17]} /></li>
            <li>Check that any advert shows a valid DLD Trakheesi permit and Madmoun QR code. <C n={[14, 15]} /></li>
            <li>Pay only into the official escrow account named in your agreement, never to an individual.</li>
          </ul>
        </div>
      </section>

      <section className="sec green">
        <div className="wrap grid2">
          <div><div className="kicker">Residency</div><h2>Golden Visa</h2></div>
          <p className="lead">The UAE offers a 10-year Golden Visa to property investors who own property worth at least AED 2 million, subject to ICP conditions. <C n={[18]} /> Eligibility for off-plan property depends on ICP rules at the time of purchase, so check before you commit.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Why Quadrant</div><h2>Real numbers, with sources</h2></div>
          <p className="lead">Quadrant is a RERA-licensed brokerage whose brand is real numbers: every figure we give you is registered or published, with the source. We will tell you how the launch price compares with what Emaar’s mansions next door actually register at.</p>
        </div>
      </section>

      <section className="sec stone">
        <div className="wrap grid2">
          <div><div className="kicker">Questions</div><h2>Buyer FAQ</h2></div>
          <Faq items={[
            ["Can foreigners buy at Emaar Hills?", "Emaar markets Emaar Hills to global investors. Freehold eligibility depends on the plot’s designation, which Emaar and the Dubai Land Department confirm at registration."],
            ["What is the DLD fee on an off-plan purchase in Dubai?", "The Dubai Land Department charges a registration fee of 4% of the property value on purchases, payable when the sale is registered (Oqood for off-plan)."],
            ["Does an Emaar Hills mansion qualify for a Golden Visa?", "Under UAE rules, property owners with property worth at least AED 2 million can apply for a 10-year Golden Visa, subject to ICP conditions. Rules for off-plan property should be checked with ICP at the time of purchase."],
            ["How do I register interest in Emaar Hills?", "Fill in the form on this page. Quadrant will contact you with the official price list, floor plans and payment plan as soon as Emaar releases them."],
          ]} />
        </div>
      </section>

      <Keep keys={["price", "faq", "index"]} />
      <Register />
      <Sources ids={[14, 15, 16, 17, 18]} />
    </>
  );
}
