import type { Metadata } from "next";
import { Band, C, Faq, Full, Keep, Mosaic, PageHero, Register, Sources, Split } from "@/components/ui";

export const metadata: Metadata = {
  title: "Emaar Hills vs Dubai Hills Estate",
  description: "Next door, but not the same. How the new AED 100bn community compares with Dubai Hills Estate.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Emaar Hills vs Dubai Hills Estate" sub="Next door, but not the same. How the new AED 100bn community compares with Dubai Hills Estate." img="p-lagoon-homes" crumb="Emaar Hills vs Dubai Hills Estate" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">The short answer</div><h2>Two communities, side by side</h2></div>
          <p className="lead">Emaar Hills is a new community next to Dubai Hills Estate, not part of it. The two are developed by different Emaar joint ventures. <C n={[4, 5]} /> And Emaar Hills is not Emirates Hills, the older villa community near the Emirates Golf Club.</p>
        </div>
      </section>

      <Full img="d-fountain-wide" alt="Dubai fountain show with towers behind" title="Next door, but not the same" line="How the new community compares with Dubai Hills Estate." />

      <Split img="d-tennis-clay" alt="Tennis player serving on a clay court" kicker="Active living" title="Courts, paths and clubs" flip>
        <p className="lead" style={{ marginTop: 28 }}>Courts, paths and clubs are part of everyday life in large Dubai master communities.</p>
      </Split>

      <Band kicker="The neighbourhood" title="What sits around both" cols={2} shots={[
        { name: "p-golf-lake", alt: "Golf course with lake and bunkers", cap: "Golf course landscape" },
        { name: "p-mall-curve", alt: "Curved mall atrium with shops", cap: "Retail and leisure" },
      ]} />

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

      <Band kicker="Golf" title="Fairways and clubhouses" cols={2} shots={[
        { name: "d-golfer", alt: "Golfer driving off the tee", cap: "A round before breakfast" },
        { name: "d-clubhouse", alt: "Golf clubhouse beside a lake", cap: "Clubhouse and lake" },
      ]} />

      <Band kicker="Outdoors" title="Parks, paths and cycling" cols={3} tone="stone" shots={[
        { name: "d-park-walk", alt: "Family walking along a tree-lined path", cap: "Family walks" },
        { name: "d-cycle-park", alt: "Cyclist on a park path", cap: "Cycling paths" },
        { name: "d-cycle-track", alt: "Red running track through greenery", cap: "Running tracks" },
      ]} />

      <Mosaic shots={[
        { name: "d-metro-train", alt: "Dubai Metro train on elevated track", cap: "The Metro" },
        { name: "d-metro-station", alt: "Bright Metro station concourse", cap: "Stations" },
        { name: "d-road-night", alt: "City road lit at night", cap: "Roads after dark" },
      ]} />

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
