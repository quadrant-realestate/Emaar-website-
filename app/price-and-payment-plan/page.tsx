import type { Metadata } from "next";
import Link from "next/link";
import { Faq, Full, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Emaar Hills Price and Payment Plan",
  description: "Request the private Emaar Hills price list, payment plan and handover schedule from a senior adviser.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Emaar Hills price and payment plan" sub="Request the private price list, payment plan and handover schedule." img="p-villa-lawn" crumb="Price and Payment Plan" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Price list</div><h2>Receive the full details privately</h2></div>
          <div className="prose">
            <p className="lead">Pricing for Dubai Mansions is shared directly by a senior adviser, together with the payment plan and handover schedule that suit your plans.</p>
            <ul className="ck"><li>Price list and price per sq ft</li><li>Payment plan options</li><li>Reservation process</li><li>Handover schedule</li></ul>
            <div className="acts" style={{ marginTop: 30 }}><Link className="btn solid" href="/contact#register">Request the price list</Link></div>
          </div>
        </div>
      </section>

      <Full img="p-skyline-roads" alt="Dubai skyline and highways glowing at night" title="Invest in Dubai" line="One of the world’s most dynamic cities for property owners." />

      <section className="sec">
        <div className="wrap">
          <div className="head"><div className="kicker">How it works</div><h2>Three simple steps</h2></div>
          <ol className="steps">
            <li><div><h3>Register your interest</h3><p>Share your details and the size of home you are considering.</p></div></li>
            <li><div><h3>Private briefing</h3><p>A senior adviser presents the price list, payment plan and floor plans, in person or online.</p></div></li>
            <li><div><h3>Reserve with confidence</h3><p>Your adviser guides you through reservation and registration from anywhere in the world.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="sec stone">
        <div className="wrap grid2">
          <div><div className="kicker">Questions</div><h2>Price FAQ</h2></div>
          <Faq items={[
            ["What is the Emaar Hills price?", "Register your interest and an adviser will send you the current price list for Dubai Mansions, with the price per sq ft for each size tier."],
            ["What is the Emaar Hills payment plan?", "The payment plan is sent with the price list. An adviser will walk you through the instalments and the reservation process."],
            ["Can overseas buyers reserve remotely?", "Yes. Your adviser handles the process end to end, including for clients based abroad."],
          ]} />
        </div>
      </section>
    </>
  );
}
