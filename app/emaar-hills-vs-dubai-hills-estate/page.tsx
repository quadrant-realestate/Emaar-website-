import type { Metadata } from "next";
import { C, Faq, Frame, Keep, PageHero, Register, Sources } from "@/components/ui";

export const metadata: Metadata = {
  title: "Emaar Hills vs Dubai Hills Estate",
  description: "Next door, but not the same. How the new AED 100bn community compares with Dubai Hills Estate.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Emaar Hills vs Dubai Hills Estate" sub="Next door, but not the same. How the new AED 100bn community compares with Dubai Hills Estate." img="g-avenue" crumb="Emaar Hills vs Dubai Hills Estate" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">The short answer</div><h2>Two communities, side by side</h2></div>
          <p className="lead">Emaar Hills is a new community next to Dubai Hills Estate, not part of it. The two are developed by different Emaar joint ventures. <C n={[4, 5]} /> And Emaar Hills is not Emirates Hills, the older villa community near the Emirates Golf Club.</p>
        </div>
      </section>

      <section className="sec stone">
        <div className="wrap">
          <div className="tbl-w">
            <table className="cmp">
              <thead><tr><th></th><th>Emaar Hills</th><th>Dubai Hills Estate</th></tr></thead>
              <tbody>
                <tr><td>Status</td><td>Unveiled Oct 2025; sales not opened <C n={[1]} /></td><td>Established, largely delivered</td></tr>
                <tr><td>Developer</td><td>Emaar Hills L.L.C, 50% Emaar Development JV <C n={[4]} /></td><td>Dubai Hills Estate LLC, Emaar–Meraas JV <C n={[5]} /></td></tr>
                <tr><td>Size</td><td>33.4M sq ft gross land; 40,000 homes <C n={[6, 1]} /></td><td>Existing master community</td></tr>
                <tr><td>Mansions</td><td>Dubai Mansions, 10K–15K+ sq ft <C n={[3]} /></td><td>Fairway Vistas, Majestic Vistas, Parkway Vistas</td></tr>
                <tr><td>Mansion prices</td><td>Not released</td><td>2026 medians AED 31M to 46.5M per home <C n={[13]} /></td></tr>
                <tr><td>Golf</td><td>Direct access to a championship course <C n={[1]} /></td><td>Dubai Hills golf course</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid2">
          <Frame name="g-lagoon" alt="Turquoise lagoon beach club beside villas" ratio="ratio-43" par />
          <div className="prose">
            <div className="kicker">Not Emirates Hills</div>
            <h3 style={{ marginBottom: 20 }}>A name that gets mixed up</h3>
            <p>Search results often mix these up. Emirates Hills is Emaar’s older villa enclave near the Emirates Golf Club. Emaar Hills is the new AED 100bn community beside Dubai Hills Estate. <C n={[1]} /></p>
          </div>
        </div>
      </section>

      <section className="sec green">
        <div className="wrap">
          <div className="head"><div className="kicker">Which suits you?</div><h2>Move in now, or buy at launch</h2></div>
          <div className="pair">
            <div style={{ borderColor: "var(--line-lt)" }}><h3>Move in now</h3><p style={{ color: "var(--muted)" }}>A ready Dubai Hills Estate villa or mansion, priced off registered sales.</p></div>
            <div style={{ borderColor: "var(--line-lt)" }}><h3>Buy at launch</h3><p style={{ color: "var(--muted)" }}>Emaar Hills, once Emaar releases prices and a payment plan; off-plan typically spreads payments over construction.</p></div>
          </div>
          <p className="lead" style={{ marginTop: 46 }}>Quadrant can compare both for your budget.</p>
          <a className="btn" href="#register">Ask for a comparison</a>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Questions</div><h2>Comparison FAQ</h2></div>
          <Faq items={[
            ["Is Emaar Hills part of Dubai Hills Estate?", "No. Emaar Hills is a separate community adjacent to Dubai Hills Estate. Dubai Hills Estate is an Emaar–Meraas joint venture; Emaar Hills is developed by a different joint venture company, Emaar Hills L.L.C."],
            ["Is Emaar Hills the same as Emirates Hills?", "No. Emirates Hills is Emaar’s established villa community near the Emirates Golf Club. Emaar Hills is the new AED 100bn community next to Dubai Hills Estate."],
            ["Which is better, Emaar Hills or Dubai Hills Estate?", "Dubai Hills Estate is established, with registered resale prices and finished amenities. Emaar Hills is new, with no prices or handover date yet. The choice depends on whether you want to move in now or buy at launch."],
          ]} />
        </div>
      </section>

      <Keep keys={["index", "location", "price"]} />
      <Register />
      <Sources ids={[1, 3, 4, 5, 6, 13]} />
    </>
  );
}
