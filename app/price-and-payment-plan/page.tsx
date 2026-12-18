import type { Metadata } from "next";
import BudgetFinder from "@/components/BudgetFinder";
import { Bars, C, Faq, Frame, Keep, PageHero, Register, Sources } from "@/components/ui";
import { BENCH, UPDATED } from "@/lib/content";

export const metadata: Metadata = {
  title: "Emaar Hills Price and Payment Plan: What Has Been Released",
  description: "No guesses. The official status of Emaar Hills pricing, and the registered prices of Emaar’s mansions next door.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Emaar Hills price and payment plan" sub="No guesses. The official status of Emaar Hills pricing, and the registered prices of Emaar’s mansions next door." img="g-model-table" crumb="Price and Payment Plan" />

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

      <section className="sec tight">
        <div className="wrap">
          <div className="band c2">
            <Frame name="c1-tl" alt="Golf course with a lake and the Dubai skyline" ratio="ratio-43" par />
            <Frame name="c1-bl" alt="Park path with a pavilion and fountain" ratio="ratio-43" par />
          </div>
        </div>
      </section>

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

      <section className="sec">
        <div className="wrap">
          <div className="head grid2" style={{ marginBottom: 46 }}>
            <div><div className="kicker">Budget finder</div><h2>What your budget buys next door</h2></div>
            <p className="lead">Registered 2026 sales of Emaar villas and mansions in Dubai Hills Estate, closest to your budget.</p>
          </div>
          <BudgetFinder />
        </div>
      </section>

      <section className="sec green">
        <div className="wrap grid2">
          <div><div className="kicker">Benchmark 2</div><h2>Emaar’s largest off-plan homes</h2></div>
          <div className="prose"><p className="lead">Emaar’s Lavita at The Oasis, its largest homes currently under development, averages 16,315 sq ft and AED 48.1M per home, or AED 2,948 per sq ft, with 86% sold by 31 March 2026. <C n={[6]} /></p></div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head"><div className="kicker">Earlier Emaar villas</div><h2>How Dubai Hills villas have registered</h2><p className="lead" style={{ marginTop: 22 }}>Emaar’s own figures for the original sales value of its Dubai Hills Estate villa projects, compared with the 2026 DLD median.</p></div>
          <div className="tbl-w">
            <table>
              <thead><tr><th>Project</th><th className="num">Emaar original average per home</th><th className="num">2026 DLD median per home</th></tr></thead>
              <tbody>
                <tr><td>Golf Place I</td><td className="num">AED 10.15M</td><td className="num">AED 20.5M</td></tr>
                <tr><td>Golf Place II</td><td className="num">AED 11.41M</td><td className="num">AED 25.75M</td></tr>
                <tr><td>Majestic Vistas</td><td className="num">AED 29.61M</td><td className="num">AED 44.35M</td></tr>
              </tbody>
            </table>
          </div>
          <p className="note" style={{ marginTop: 20 }}>Original value = Emaar project value ÷ homes (Q1 2026 investor presentation) <C n={[6]} />; 2026 median from DLD <C n={[13]} />. Past performance of other projects is not a forecast for Emaar Hills, and there is no guaranteed return.</p>
        </div>
      </section>

      <section className="sec stone">
        <div className="wrap grid2">
          <div><div className="kicker">Questions</div><h2>Price FAQ</h2></div>
          <Faq items={[
            ["What is the Emaar Hills price?", "Emaar has not released prices for Emaar Hills or Dubai Mansions as of 17 December 2026. Any price quoted before Emaar’s official release is an estimate."],
            ["What is the Emaar Hills payment plan?", "Not released. Emaar publishes the payment plan with the official sales launch; Quadrant will post it here and send it to registered buyers."],
            ["What is the price per sq ft at Emaar Hills?", "Not released. For context, Emaar’s Lavita mansions at The Oasis average AED 2,948 per sq ft by Emaar’s own project figures (Q1 2026)."],
            ["What do mansions next to Emaar Hills sell for?", "In 2026, registered sales in Emaar’s Dubai Hills Estate mansion communities had medians of AED 46.5M (Fairway Vistas) and AED 44.35M (Majestic Vistas) per home, per Dubai Land Department data."],
          ]} />
        </div>
      </section>

      <Keep keys={["mansions", "buy", "index"]} />
      <Register />
      <Sources ids={[1, 6, 13]} />
    </>
  );
}
