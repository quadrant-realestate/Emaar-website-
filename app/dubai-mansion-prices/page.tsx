import type { Metadata } from "next";
import BudgetFinder from "@/components/BudgetFinder";
import { C, Faq, Frame, Keep, PageHero, Register, Sources } from "@/components/ui";
import { MARKET } from "@/lib/content";

export const metadata: Metadata = {
  title: "Dubai Mansion Prices 2026: The Benchmark for Emaar Hills",
  description: "Registered sales, not asking prices: Dubai Hills Estate, District One and MBR City.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Dubai mansion prices 2026" sub="Registered sales, not asking prices: Dubai Hills Estate, District One and MBR City." img="g-lake-villas" crumb="Dubai Mansion Market" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">The benchmark</div><h2>Registered prices, 2026</h2></div>
          <p className="lead">Before Emaar prices Dubai Mansions, here is what Dubai’s large villas and mansions near Emaar Hills actually registered at in 2026, from Dubai Land Department transactions. <C n={[13]} /> Use it to judge the Emaar Hills launch price the day it is released.</p>
        </div>
      </section>

      <section className="sec stone" style={{ paddingTop: 60 }}>
        <div className="wrap">
          <div className="tbl-w">
            <table>
              <thead><tr><th>Community</th><th className="num">Sales 2026</th><th className="num">Median price</th><th className="num">Range</th><th className="num">Median registered area (plot)</th></tr></thead>
              <tbody>
                {MARKET.map(([name, sub, n, med, range, area]) => (
                  <tr key={name}>
                    <td>{name}<br /><span style={{ fontFamily: "var(--sans)", fontSize: 14, color: "var(--muted)" }}>{sub}</span></td>
                    <td className="num">{n}</td><td className="num">{med}</td><td className="num">{range}</td><td className="num">{area}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="note" style={{ marginTop: 22 }}>Dubai Land Department open data, sales 1 Jan to 16 Dec 2026, retrieved 17 Dec 2026 <C n={[13]} />. DLD records these homes on a plot basis; areas are plot areas, not built-up areas. Small samples in some communities. Market context only; past prices do not guarantee future values.</p>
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
          <div><div className="kicker">Largest Emaar homes</div><h2>Under development</h2></div>
          <div className="prose"><p className="lead">Emaar’s Lavita at The Oasis averages 16,315 sq ft and AED 48.1M per home (AED 2,948 per sq ft by Emaar’s project figures), with 86% sold by 31 March 2026. <C n={[6]} /> It is the closest Emaar product in size to Dubai Mansions.</p></div>
        </div>
      </section>

      <section className="sec tight">
        <div className="wrap">
          <div className="band c1">
            <Frame name="g-retail" alt="Open-air retail boulevard at dusk" ratio="ratio-169" par />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Takeaway</div><h2>What this means for Emaar Hills buyers</h2></div>
          <ul className="ck">
            <li>Emaar’s own ready mansions next door, Fairway Vistas and Majestic Vistas, set the local benchmark in the mid-AED 40 millions per home. <C n={[13]} /></li>
            <li>Dubai Mansions homes start at about 10,000 sq ft <C n={[3]} />; final prices, plot sizes and the payment plan will decide value.</li>
            <li>Quadrant will publish the comparison as soon as Emaar releases its price list.</li>
          </ul>
        </div>
      </section>

      <section className="sec stone">
        <div className="wrap grid2">
          <div><div className="kicker">Questions</div><h2>Market FAQ</h2></div>
          <Faq items={[
            ["What do mansions sell for in Dubai Hills Estate?", "In 2026, registered sales in Emaar’s Dubai Hills Estate mansion communities had medians of AED 46.5M (Fairway Vistas, 7 sales) and AED 44.35M (Majestic Vistas, 6 sales), per Dubai Land Department data."],
            ["What do District One villas sell for?", "District One Phase 1 villas had a 2026 registered median of AED 21.0M (15 sales) and Phase 2 AED 21.35M (8 sales), per Dubai Land Department data."],
            ["How does Emaar Hills compare on price?", "Emaar has not released Emaar Hills prices yet. When it does, Quadrant will compare the launch price with these registered sales."],
          ]} />
        </div>
      </section>

      <Keep keys={["price", "index", "vs"]} />
      <Register />
      <Sources ids={[3, 6, 13]} />
    </>
  );
}
