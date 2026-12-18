import type { Metadata } from "next";
import { C, Faq, Frame, Keep, PageHero, Register, Sources } from "@/components/ui";
import { UPDATED } from "@/lib/content";

export const metadata: Metadata = {
  title: "Emaar Hills Launch Date and Latest News",
  description: "From the AED 100bn unveiling to “Dubai Estate”: every development, dated and sourced.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Emaar Hills launch date and latest news" sub="From the AED 100bn unveiling to “Dubai Estate”: every development, dated and sourced." img="g-pavilion" crumb="Launch Date and News" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Latest</div><h2>No sales launch date yet</h2></div>
          <p className="lead">Emaar unveiled Emaar Hills, its AED 100bn launch, on 23 October 2025. <C n={[1]} /> In 2026 Emaar began referring to the land as Dubai Estate (formerly Emaar Estate) <C n={[6]} />, and the press links it to Emaar’s AED 200bn masterplan announced in June 2026. <C n={[8, 7]} /> No sales launch date has been announced as of {UPDATED}.</p>
        </div>
      </section>

      <section className="sec stone">
        <div className="wrap grid2">
          <div><div className="kicker">Timeline</div><h2>Every development, dated</h2></div>
          <ol className="tl">
            <li><time>23 October 2025</time><h3>Emaar Hills unveiled</h3><p>Emaar announces Dubai Mansions at Emaar Hills, an AED 100 billion community of 40,000 ultra-luxury homes. <C n={[1]} /></p></li>
            <li><time>FY2025 accounts</time><h3>Emaar Estate</h3><p>The project company is Emaar Hills L.L.C (“Emaar Estate”), 50% owned by Emaar Development. <C n={[4]} /></p></li>
            <li><time>Q1 2026</time><h3>Dubai Estate</h3><p>Emaar’s investor presentation: “Dubai Estate (formerly ‘Emaar Estate’) located adjacent to Dubai Hills Estate”. <C n={[6]} /></p></li>
            <li><time>12 May 2026</time><h3>Dubai Holding becomes largest shareholder</h3><p>Dubai Holding holds 29.73% of Emaar Properties. <C n={[11]} /></p></li>
            <li><time>11 June 2026</time><h3>AED 200bn masterplan announced</h3><p>An unnamed masterplan for around 150,000 residents in five zones, including a gated villa and mansion enclave. <C n={[7]} /></p></li>
            <li><time>July 2026</time><h3>Press links the plan to Dubai Estate</h3><p>Reports say the AED 200bn plan is Dubai Estate plus remaining land in Dubai Hills. <C n={[8]} /></p></li>
            <li className="now"><time>{UPDATED}</time><h3>Sales have not opened</h3><p>No launch date. Emaar’s H1 and 9M 2026 results did not list an Emaar Hills launch. <C n={[9, 10]} /></p></li>
          </ol>
        </div>
      </section>

      <section className="sec tight">
        <div className="wrap">
          <div className="band c3">
            <Frame name="g-spa" alt="Wellness spa with a stone plunge pool" ratio="ratio-45" par />
            <Frame name="c2-bl" alt="Aerial view of a golf fairway among villas and towers" ratio="ratio-45" par />
            <Frame name="c1-br" alt="Golf fairway at sunset with the skyline" ratio="ratio-45" par />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head"><div className="kicker">One piece of land, three names</div><h2>Emaar Hills, Emaar Estate, Dubai Estate</h2></div>
          <div className="pair">
            <div><h3>The names</h3><p>All three names describe the same land. The final consumer brand may be confirmed at the sales launch.</p></div>
            <div><h3>AED 100bn vs AED 200bn</h3><p>The AED 100bn and 40,000 homes figures are Emaar’s, for Emaar Hills, from October 2025. <C n={[1]} /> In June 2026 Emaar announced an unnamed AED 200bn masterplan for around 150,000 residents in five zones. <C n={[7]} /> Press reports say it is Dubai Estate plus remaining land in Dubai Hills. <C n={[8]} /></p></div>
          </div>
          <div className="pair" style={{ marginTop: 40 }}>
            <div><h3>The joint venture</h3><p>Emaar Hills L.L.C is a joint venture company: Emaar Development holds 50% of the shares and runs the development; the partner contributed the land. <C n={[4]} /> The partner is not named in Emaar’s published filings.</p></div>
            <div><h3>Dubai Holding</h3><p>Dubai Holding became Emaar’s largest shareholder with 29.73% on 12 May 2026 <C n={[11]} />, and the press links Dubai Holding to the land. <C n={[8]} /> Quadrant will update this section when Emaar or Dubai Holding names the partner.</p></div>
          </div>
        </div>
      </section>

      <section className="sec stone">
        <div className="wrap grid2">
          <div><div className="kicker">Questions</div><h2>Launch FAQ</h2></div>
          <Faq items={[
            ["When is the Emaar Hills launch date?", "Emaar unveiled Emaar Hills and Dubai Mansions on 23 October 2025 but has not announced a sales launch date. Its H1 and 9M 2026 results did not list an Emaar Hills launch."],
            ["Is Emaar Hills the same as Dubai Estate?", "Yes, the land is the same. Emaar’s accounts name the company Emaar Hills L.L.C (“Emaar Estate”), and its Q1 2026 investor presentation calls the land “Dubai Estate (formerly ‘Emaar Estate’)”."],
            ["Is Emaar Hills the AED 200 billion project?", "Emaar announced an AED 200bn masterplan on 11 June 2026 without naming it; press reports link it to Dubai Estate, the land behind Emaar Hills."],
            ["Is Emaar Hills a joint venture with Dubai Holding?", "Emaar Hills L.L.C is a 50:50 joint venture, but Emaar has not named its partner. Dubai Holding is Emaar’s largest shareholder (29.73% since May 2026) and is one of Emaar’s joint venture partners on other projects."],
          ]} />
        </div>
      </section>

      <Keep keys={["index", "price", "faq"]} />
      <Register />
      <Sources ids={[1, 4, 5, 6, 7, 8, 9, 10, 11]} />
    </>
  );
}
