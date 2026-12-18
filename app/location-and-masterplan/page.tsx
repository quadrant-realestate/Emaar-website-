import type { Metadata } from "next";
import { C, Faq, Frame, Keep, PageHero, Pic, Register, Sources } from "@/components/ui";

export const metadata: Metadata = {
  title: "Emaar Hills Location and Masterplan",
  description: "Next to Dubai Hills Estate, on 33.4 million sq ft of land, with direct golf course access.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Emaar Hills location and masterplan" sub="Next to Dubai Hills Estate, on 33.4 million sq ft of land, with direct golf course access." img="g-gateway" crumb="Location and Masterplan" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Where it is</div><h2>Beside Dubai Hills Estate</h2></div>
          <div className="prose">
            <p className="lead">Emaar Hills sits next to Dubai Hills Estate, within walking distance of the community and close to Dubai Hills Mall, according to Emaar. <C n={[1]} /></p>
            <p>The land, now referred to by Emaar as “Dubai Estate”, covers 33.4 million sq ft. <C n={[6]} /> Emaar has not yet published a masterplan map or road access plan.</p>
            <dl className="facts" style={{ marginTop: 34 }}>
              <div className="fact"><dt>Neighbour</dt><dd>Adjacent to Dubai Hills Estate <C n={[1, 6]} /></dd></div>
              <div className="fact"><dt>Nearest mall</dt><dd>Dubai Hills Mall, which Emaar describes as “just a stroll” away <C n={[1]} /></dd></div>
              <div className="fact"><dt>Area</dt><dd>Press reports place the land directly behind Dubai Hills Estate, towards Global Village <C n={[8]} /></dd></div>
            </dl>
            <p className="note" style={{ marginTop: 20 }}>Quadrant does not publish drive times until they are measured from the site. Developer wording such as “walking distance” is shown as Emaar’s description.</p>
          </div>
        </div>
      </section>

      <section style={{ padding: 0 }} data-wipe>
        <div className="wipe-stage">
          <Pic name="g-fairways" alt="Aerial view of golf fairways at sunrise with soft mist" sizes="100vw" />
          <div className="frame r wipe-top"><Pic name="a2" alt="Golf course with the Dubai skyline in the distance" sizes="100vw" /></div>
        </div>
      </section>

      <section className="sec stone">
        <div className="wrap">
          <div className="head grid2" style={{ marginBottom: 46 }}>
            <div><div className="kicker">On the map</div><h2>Where the site sits</h2></div>
            <p className="lead">Two indicative maps prepared by the Quadrant team. They show the approximate site area, between Dubai Hills Estate and Global Village.</p>
          </div>
          <div className="grid2 eq" style={{ alignItems: "end" }}>
            <figure className="mapfig">
              <Frame name="map-site.png" alt="Satellite map with the approximate Emaar Hills site circled in red, between Dubai Hills Mall and Global Village" ratio="ratio-11" sizes="(max-width:1000px) 100vw, 600px" />
              <figcaption><b>Site area, circled</b>Satellite view with the approximate site circled in red, behind Dubai Hills Estate and towards Global Village.</figcaption>
            </figure>
            <figure className="mapfig">
              <Frame name="map-region.png" alt="Regional map of Dubai showing Emaar Hills against Dubai Marina, Downtown Dubai, Expo City and the airports" ratio="ratio-2" sizes="(max-width:1000px) 100vw, 600px" />
              <figcaption><b>Emaar Hills in the heart of Dubai</b>Regional map showing the site against Dubai Marina, Downtown Dubai, Expo City and the airports. Not to scale.</figcaption>
            </figure>
          </div>
          <p className="note" style={{ marginTop: 28 }}>Indicative only. Emaar has not yet published an official masterplan map, exact boundaries or road access plan; these maps are not from Emaar and will be replaced when it does.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">The masterplan</div><h2>Key figures</h2></div>
          <dl className="facts" style={{ margin: 0 }}>
            <div className="fact"><dt>Gross land area</dt><dd>33.4M sq ft (about 3.1 km²) <C n={[6]} /></dd></div>
            <div className="fact"><dt>Homes</dt><dd>40,000 <C n={[1]} /></dd></div>
            <div className="fact"><dt>Golf</dt><dd>Direct access to a championship golf course <C n={[1]} /></dd></div>
            <div className="fact"><dt>Amenities</dt><dd>Wellness and leisure, premium retail, landscaped parks <C n={[1]} /></dd></div>
            <div className="fact"><dt>Phases, unit mix, roads</dt><dd><span className="tag">Not yet published</span></dd></div>
            <div className="fact"><dt>Transport</dt><dd>The Dubai Metro Gold Line was approved on 22 April 2026: 42 km, 18 stations, opening 9 September 2032, serving areas including MBR City, Mohammed bin Rashid Gardens and Al Barsha South. <C n={[12]} /> No station has been named for Emaar Hills.</dd></div>
          </dl>
        </div>
      </section>

      <section className="sec green">
        <div className="wrap grid2">
          <div><div className="kicker">Why it matters</div><h2>The location</h2></div>
          <p className="lead">Dubai Hills Estate is one of Emaar’s most established communities, and its mansions are among the highest-value homes registered in Dubai in 2026. <C n={[13]} /> Emaar Hills extends that address with a new, larger masterplan.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Questions</div><h2>Location FAQ</h2></div>
          <Faq items={[
            ["Where is Emaar Hills located?", "Emaar Hills is adjacent to Dubai Hills Estate, close to Dubai Hills Mall, according to Emaar. Emaar has not yet published a masterplan map with exact boundaries."],
            ["How big is Emaar Hills?", "Emaar’s Q1 2026 investor presentation gives a gross land area of 33.4 million sq ft for Dubai Estate (formerly Emaar Estate), the land behind Emaar Hills."],
            ["Does Emaar Hills have a golf course?", "Emaar says residents will have direct access to a championship golf course. It has not said whether this is the existing Dubai Hills golf course or a new one."],
            ["Will the Dubai Metro reach Emaar Hills?", "The Dubai Metro Gold Line, approved in April 2026 and due to open in September 2032, will serve areas including MBR City and Al Barsha South. No station has been confirmed for Emaar Hills."],
          ]} />
        </div>
      </section>

      <Keep keys={["index", "vs", "news"]} />
      <Register />
      <Sources ids={[1, 6, 7, 8, 12, 13]} />
    </>
  );
}
