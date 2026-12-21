import type { Metadata } from "next";
import Link from "next/link";
import BudgetFinder from "@/components/BudgetFinder";
import { Frame, Band, Bars, Faq, Mosaic, PageHero } from "@/components/ui";
import { BENCH } from "@/lib/content";

export const metadata: Metadata = {
  title: "Emaar Hills Price and Payment Plan",
  description: "Request the private Emaar Hills price list and payment plan, with the prices of neighbouring mansions for context.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Emaar Hills price and payment plan" sub="Request the private price list and payment plan, and see what neighbouring mansions have sold for." img="p-villa-glass-dusk" crumb="Price and Payment Plan" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Price list</div><h2>Receive the full details privately</h2><Frame name="d-sunset-1" alt="Dubai skyline at sunset above the highways" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" /></div>
          <div className="prose">
            <p className="lead">Pricing for Dubai Mansions is shared directly by our advisers, together with the payment plan and handover schedule that suit your plans.</p>
            <ul className="ck"><li>Price list and price per sq ft</li><li>Payment plan options</li><li>Reservation (EOI) process</li><li>Handover schedule</li></ul>
            <div className="acts" style={{ marginTop: 30 }}><Link className="btn solid" href="/contact#register">Request the price list</Link></div>
          </div>
        </div>
      </section>

      <Band kicker="For comparison" title="Where Dubai buyers spend today" cols={2} shots={[
        { name: "p-mansion-garden", alt: "Contemporary luxury villa with glass walls lit at dusk behind landscaped grasses", cap: "Contemporary luxury villa at dusk" },
        { name: "p-townhouses-skyline", alt: "Dubai townhouses with the city skyline behind", cap: "Dubai townhouses beneath the skyline" },
      ]} />

      <section className="sec stone">
        <div className="wrap">
          <div className="head grid2" style={{ marginBottom: 46 }}>
            <div><div className="kicker">Market context</div><h2>Registered prices next door</h2></div>
            <p className="lead">What mansions and large villas in Emaar’s neighbouring communities in Dubai Hills Estate registered at in 2026.</p>
          </div>
          <Bars rows={BENCH} />
          <div className="tbl-w" style={{ marginTop: 50 }}>
            <table>
              <thead><tr><th>Community</th><th className="num">Sales (2026)</th><th className="num">Median per home</th><th className="num">Range</th></tr></thead>
              <tbody>
                <tr><td>Fairway Vistas</td><td className="num">7</td><td className="num">AED 46.5M</td><td className="num">AED 26.0M to 73.0M</td></tr>
                <tr><td>Majestic Vistas</td><td className="num">6</td><td className="num">AED 44.35M</td><td className="num">AED 43.5M to 49.0M</td></tr>
                <tr><td>Parkway Vistas</td><td className="num">3</td><td className="num">AED 31.0M</td><td className="num">AED 24.2M to 31.1M</td></tr>
                <tr><td>Golf Place II</td><td className="num">10</td><td className="num">AED 25.75M</td><td className="num">AED 4.66M to 40.2M</td></tr>
                <tr><td>Golf Place I</td><td className="num">10</td><td className="num">AED 20.5M</td><td className="num">AED 15.0M to 36.5M</td></tr>
              </tbody>
            </table>
          </div>
          <p className="note" style={{ marginTop: 20 }}>Registered Dubai Land Department sales, 1 Jan to 16 Dec 2026, recorded on a plot basis. Market context only; past prices do not guarantee future values.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head grid2" style={{ marginBottom: 46 }}>
            <div><div className="kicker">Budget finder</div><h2>What your budget buys next door</h2></div>
            <p className="lead">Registered 2026 sales of Emaar villas and mansions in Dubai Hills Estate, closest to your budget.</p>
          </div>
          <BudgetFinder />
        </div>
      </section>

      <section className="sec stone">
        <div className="wrap grid2">
          <div><div className="kicker">Questions</div><h2>Price FAQ</h2><Frame name="d-cranes-tower" alt="Tower cranes beside a building under construction" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" /></div>
          <Faq items={[
            ["What is the Emaar Hills price?", "Register your interest and an adviser will send you the current price list for Dubai Mansions, with the price per sq ft for each size tier."],
            ["What is the Emaar Hills payment plan?", "The payment plan is sent with the price list. An adviser will walk you through the instalments and the reservation process."],
            ["How does this compare with nearby mansions?", "Registered 2026 sales of Emaar mansions in neighbouring Dubai Hills Estate range from the low twenty millions to well above AED 70 million per home, as shown above."],
          ]} />
        </div>
      </section>

      <Mosaic shots={[
        { name: "d-bed-3", alt: "Master suite with glass walls", cap: "Master suites" },
        { name: "d-lobby-tall", alt: "Tall lobby with a sculptural ceiling", cap: "Entrance lobbies" },
        { name: "d-pool-house", alt: "Pool beside a contemporary pool house", cap: "Pool houses" },
      ]} />
    </>
  );
}
