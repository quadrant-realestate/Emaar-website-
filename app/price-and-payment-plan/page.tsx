import type { Metadata } from "next";
import BudgetFinder from "@/components/BudgetFinder";
import { Band, Bars, C, Faq, Full, Keep, Mosaic, PageHero, Register, Sources, Split } from "@/components/ui";
import { BENCH, UPDATED } from "@/lib/content";

export const metadata: Metadata = {
  title: "Emaar Hills Price and Payment Plan: What Has Been Released",
  description: "No guesses. The official status of Emaar Hills pricing, and the registered prices of Emaar’s mansions next door.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Emaar Hills price and payment plan" sub="No guesses. The official status of Emaar Hills pricing, and the registered prices of Emaar’s mansions next door." img="p-villa-glass-dusk" crumb="Price and Payment Plan" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Official status</div><h2>Not yet released by Emaar</h2></div>
          <div className="prose">
            <p className="lead">Emaar has not published a price, price per sq ft or payment plan for Emaar Hills or Dubai Mansions (checked {UPDATED}). No sale is registered with the Dubai Land Department yet. <C n={[13]} /></p>
            <ul className="ck no"><li>Price list and price per sq ft</li><li>Payment plan</li><li>Booking / EOI amount</li><li>Handover date</li></ul>
            <p style={{ marginTop: 26 }}>Quotes circulating online with fixed payment plans or “expected” prices are not from Emaar. When Emaar releases the official figures, this page will show them with the source and date.</p>
          </div>
        </div>
      </section>

      <Band kicker="For comparison" title="Where Dubai buyers spend today" cols={2} shots={[
        { name: "p-marina-towers", alt: "Dubai Marina towers in golden light", cap: "Apartment towers in Dubai" },
        { name: "p-townhouses-skyline", alt: "Dubai townhouses with the city skyline behind", cap: "Dubai townhouses beneath the skyline" },
      ]} />

      <section className="sec stone">
        <div className="wrap">
          <div className="head grid2" style={{ marginBottom: 46 }}>
            <div><div className="kicker">Benchmark 1</div><h2>Registered prices next door</h2></div>
            <p className="lead">Dubai Land Department sales in 2026 for Emaar’s mansion and large-villa communities in Dubai Hills Estate. <C n={[13]} /></p>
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
          <p className="note" style={{ marginTop: 20 }}>Registered sales 1 Jan to 16 Dec 2026. DLD records these villas on a plot basis, so price per sq ft is not comparable with built-up area. Small samples.</p>
        </div>
      </section>

      <Split img="d-keys-house" alt="Model house with a set of keys" kicker="What a payment plan sets out" title="Waiting for Emaar">
        <p className="lead" style={{ marginTop: 28 }}>Emaar has not released a payment plan for Emaar Hills. When it does, it will appear here the day it is published.</p>
      </Split>

      <section className="sec">
        <div className="wrap">
          <div className="head grid2" style={{ marginBottom: 46 }}>
            <div><div className="kicker">Budget finder</div><h2>What your budget buys next door</h2></div>
            <p className="lead">Registered 2026 sales of Emaar villas and mansions in Dubai Hills Estate, closest to your budget.</p>
          </div>
          <BudgetFinder />
        </div>
      </section>

      <Full img="d-marina-day" alt="Dubai Marina towers in daylight" title="Compare with the market" line="Registered prices of comparable communities are shown on this page." />

      <section className="sec stone">
        <div className="wrap grid2">
          <div><div className="kicker">Questions</div><h2>Price FAQ</h2></div>
          <Faq items={[
            ["What is the Emaar Hills price?", "Emaar has not released prices for Emaar Hills or Dubai Mansions as of 17 December 2026. Any price quoted before Emaar’s official release is an estimate."],
            ["What is the Emaar Hills payment plan?", "Not released. Emaar publishes the payment plan with the official sales launch; Quadrant will post it here and send it to registered buyers."],
            ["What is the price per sq ft at Emaar Hills?", "Not released. For context, Emaar’s Lavita mansions at The Oasis average AED 2,948 per sq ft by Emaar’s own project figures (Q1 2026)."],
          ]} />
        </div>
      </section>

      <Mosaic shots={[
        { name: "d-bed-3", alt: "Master suite with glass walls", cap: "Master suites" },
        { name: "d-lobby-tall", alt: "Tall lobby with a sculptural ceiling", cap: "Entrance lobbies" },
        { name: "d-pool-house", alt: "Pool beside a contemporary pool house", cap: "Pool houses" },
      ]} />

      <Keep keys={["mansions", "buy", "index"]} />
      <Register />
      <Sources ids={[1, 6, 13]} />
    </>
  );
}
