import type { Metadata } from "next";
import Tiers from "@/components/Tiers";
import { C, Faq, Frame, Keep, PageHero, Register, Sources } from "@/components/ui";

export const metadata: Metadata = {
  title: "Dubai Mansions at Emaar Hills: Sizes, Design and Status",
  description: "A limited collection of 10,000 sq ft+ mansions in Emaar’s AED 100bn community beside Dubai Hills Estate.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Dubai Mansions at Emaar Hills" sub="A limited collection of 10,000 sq ft+ mansions in Emaar’s AED 100bn community beside Dubai Hills Estate." img="g-mansion-facade" crumb="Dubai Mansions" />

      <section className="sec">
        <div className="wrap grid2">
          <Frame name="c2-tl" alt="Sunset over residential towers and a resort pool" par />
          <div className="prose">
            <div className="kicker">The first collection</div>
            <p className="lead">Dubai Mansions is the first collection Emaar unveiled inside Emaar Hills. It is a limited collection of ultra-luxury mansions in 10,000, 12,000 and 15,000+ sq ft tiers. <C n={[1, 3]} /></p>
            <p>Prices, plot sizes and the number of homes have not been released yet.</p>
            <h3 style={{ margin: "44px 0 18px" }}>Design and lifestyle</h3>
            <p>Emaar describes the homes as reflecting “timeless architectural sophistication and world-class interior design”, with expansive plots, grand façades and immersive landscaping, and calls Dubai Mansions the “crown jewel” of Emaar Hills. <C n={[1]} /></p>
            <p>Residents of Emaar Hills are promised direct access to a championship golf course, wellness and leisure facilities, premium retail and a network of landscaped parks. <C n={[1]} /></p>
          </div>
        </div>
      </section>

      <section className="sec tight">
        <div className="wrap">
          <div className="band c1">
            <Frame name="g-terrace-night" alt="Mansion pool terrace at night" ratio="ratio-169" par />
          </div>
        </div>
      </section>

      <section className="sec green">
        <div className="wrap">
          <div className="plan">
            <Tiers
              sub={<>Developer sales page <C n={[3]} /></>}
              after={<p className="note" style={{ marginTop: 22 }}>Emaar’s teaser (Sep 2025) mentioned 10,000, 15,000 or 20,000 sq ft, and the launch release (Oct 2025) said 10,000 to 20,000 sq ft. <C n={[2, 1]} /> The current sales page shows 10K/12K/15K+. Final sizes will be confirmed in Emaar’s floor plans.</p>}
            >
              <div className="kicker">Sizes</div>
              <h2 style={{ marginBottom: 30 }}>Three tiers</h2>
            </Tiers>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Status</div><h2>What has not been released</h2></div>
          <div>
            <ul className="ck no">
              <li>Price list and price per sq ft</li><li>Payment plan</li><li>Handover date</li>
              <li>Number of mansions, bedrooms and plot sizes</li><li>Floor plans and brochure</li>
            </ul>
            <p className="note" style={{ marginTop: 22 }}>Press reports say a five-bedroom home was the smallest unit discussed <C n={[8]} />; Emaar has not confirmed bedroom counts. Register to receive the brochure and floor plans when Emaar releases them.</p>
          </div>
        </div>
      </section>

      <section className="sec green">
        <div className="wrap">
          <div className="head"><div className="kicker">Why buyers are watching</div><h2 style={{ maxWidth: "18ch" }}>Scale, address, record and scarcity</h2></div>
          <div className="pillars">
            <div className="pillar"><h3>Scale</h3><p>At AED 100bn and 40,000 homes, it is one of the largest communities Emaar has announced. <C n={[1]} /></p></div>
            <div className="pillar"><h3>Address</h3><p>It sits beside Dubai Hills Estate, one of Emaar’s most established family communities, with Dubai Hills Mall on its doorstep. <C n={[1]} /></p></div>
            <div className="pillar"><h3>Track record</h3><p>Emaar reports more than 130,900 homes delivered since 2002. <C n={[9]} /></p></div>
            <div className="pillar"><h3>Scarcity</h3><p>Dubai Mansions is described as a limited collection of 10,000 sq ft+ homes. <C n={[1, 3]} /></p></div>
          </div>
          <p className="note" style={{ marginTop: 50 }}>What buyers still need before deciding: the launch price, payment plan and handover date. Quadrant will publish them here, with sources, as soon as Emaar releases them.</p>
        </div>
      </section>

      <section className="sec stone">
        <div className="wrap">
          <div className="head"><div className="kicker">Comparison</div><h2>How Dubai Mansions compares</h2><p className="lead" style={{ marginTop: 22 }}>The closest Emaar homes in size are already selling or sold.</p></div>
          <div className="tbl-w">
            <table>
              <thead><tr><th>Project (Emaar)</th><th>Average home size</th><th>Value per home</th><th>Basis</th></tr></thead>
              <tbody>
                <tr><td>Lavita, The Oasis</td><td>16,315 sq ft (49 homes)</td><td>AED 48.1M average; AED 2,948/sq ft</td><td>Emaar project value, Q1 2026 <C n={[6]} /></td></tr>
                <tr><td>Majestic Vistas, Dubai Hills Estate</td><td>n/a</td><td>AED 44.35M median (6 sales)</td><td>DLD registered, 2026 <C n={[13]} /></td></tr>
                <tr><td>Fairway Vistas, Dubai Hills Estate</td><td>n/a</td><td>AED 46.5M median (7 sales)</td><td>DLD registered, 2026 <C n={[13]} /></td></tr>
              </tbody>
            </table>
          </div>
          <p className="note" style={{ marginTop: 20 }}>Different bases: Emaar project averages vs DLD registered sales. Shown for context only.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Questions</div><h2>Dubai Mansions FAQ</h2></div>
          <Faq items={[
            ["How big are Dubai Mansions by Emaar?", "The developer’s sales page shows three size tiers: about 10,000 sq ft, 12,000 sq ft, and 15,000 sq ft and above. Emaar’s 23 October 2025 press release described the range as 10,000 to 20,000 sq ft."],
            ["How many Dubai Mansions are there?", "Emaar describes Dubai Mansions as a “limited collection” but has not published the number of homes."],
            ["What is the price of Dubai Mansions?", "Emaar has not published prices as of 17 December 2026. Registered 2026 sales of Emaar mansions next door in Dubai Hills Estate had medians of AED 44.35M (Majestic Vistas) and AED 46.5M (Fairway Vistas), per Dubai Land Department data. These are a benchmark, not Dubai Mansions prices."],
            ["Where are Dubai Mansions?", "Within Emaar Hills, adjacent to Dubai Hills Estate and close to Dubai Hills Mall, according to Emaar."],
          ]} />
        </div>
      </section>

      <Keep keys={["index", "price", "location"]} />
      <Register />
      <Sources ids={[1, 2, 3, 6, 8, 13]} />
    </>
  );
}
