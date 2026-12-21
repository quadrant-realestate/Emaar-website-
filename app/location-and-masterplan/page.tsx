import type { Metadata } from "next";
import Link from "next/link";
import { Band, Faq, Frame, Full, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Emaar Hills Location and Masterplan",
  description: "Next to Dubai Hills Estate, on 33.4 million sq ft of land, with direct golf course access.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Emaar Hills location and masterplan" sub="Next to Dubai Hills Estate, on 33.4 million sq ft of land, with direct golf course access." img="p-skyline-dawn" crumb="Location and Masterplan" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Where it is</div><h2>Beside Dubai Hills Estate</h2><Frame name="p-villa-garden" alt="Landscaped garden with a lawn and stepping stones" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" /></div>
          <div className="prose">
            <p className="lead">Emaar Hills sits next to Dubai Hills Estate, within walking distance of the community and close to Dubai Hills Mall, in one of the most connected parts of new Dubai.</p>
            <p>The land covers 33.4 million sq ft, giving the masterplan room for generous plots, parks, golf and retail.</p>
            <dl className="facts" style={{ marginTop: 34 }}>
              <div className="fact"><dt>Neighbour</dt><dd>Adjacent to Dubai Hills Estate</dd></div>
              <div className="fact"><dt>Nearest mall</dt><dd>Dubai Hills Mall, “just a stroll” away</dd></div>
              <div className="fact"><dt>Area</dt><dd>Directly behind Dubai Hills Estate, towards Global Village</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <Band kicker="Around the city" title="Dubai within reach" cols={3} shots={[
        { name: "p-palm-aerial", alt: "Aerial view of Palm Jumeirah and the Dubai coastline", cap: "Dubai coast and the Palm" },
        { name: "p-marina-aerial", alt: "Dubai Marina from above with yachts", cap: "Dubai Marina from above" },
        { name: "p-marina-dusk", alt: "Dubai Marina towers at sunset", cap: "Dubai Marina at sunset" },
      ]} />

      <section className="sec stone">
        <div className="wrap">
          <div className="head grid2" style={{ marginBottom: 46 }}>
            <div><div className="kicker">On the map</div><h2>Where the site sits</h2></div>
            <p className="lead">Two indicative maps showing the approximate site, between Dubai Hills Estate and Global Village, and its position across Dubai.</p>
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
          <p className="note" style={{ marginTop: 28 }}>Maps are indicative. Ask an adviser for the masterplan and exact plot locations.</p>
        </div>
      </section>

      <Full img="d-downtown-burj" alt="Burj Khalifa rising above Downtown Dubai" title="Dubai, close by" line="Downtown Dubai, Dubai Marina and Expo City appear on the regional map above." />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">The masterplan</div><h2>Key figures</h2><Frame name="d-dunes-1" alt="Desert dunes under a clear sky" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" /></div>
          <div>
            <dl className="facts" style={{ margin: 0 }}>
              <div className="fact"><dt>Gross land area</dt><dd>33.4M sq ft (about 3.1 km²)</dd></div>
              <div className="fact"><dt>Homes</dt><dd>40,000 ultra-luxury residences</dd></div>
              <div className="fact"><dt>Golf</dt><dd>Direct access to a championship golf course</dd></div>
              <div className="fact"><dt>Amenities</dt><dd>Wellness and leisure, premium retail, landscaped parks</dd></div>
              <div className="fact"><dt>Transport</dt><dd>The Dubai Metro Gold Line, approved in April 2026 and due to open in 2032, will serve neighbouring areas including MBR City and Al Barsha South.</dd></div>
            </dl>
            <div className="acts" style={{ marginTop: 30 }}><Link className="btn solid" href="/contact#register">Request the masterplan</Link></div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">Questions</div><h2>Location FAQ</h2><Frame name="d-burj-arab-aerial" alt="Aerial view of the Dubai coastline and Burj Al Arab" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" /></div>
          <Faq items={[
            ["How big is Emaar Hills?", "The land covers 33.4 million sq ft, home to 40,000 residences, a championship golf course, parks, retail and leisure."],
            ["Does Emaar Hills have a golf course?", "Yes. Residents will have direct access to a championship golf course."],
            ["How far is Emaar Hills from Downtown Dubai and the airports?", "Your adviser will share drive times from the site to Downtown Dubai, Dubai Marina and both airports in your private briefing."],
          ]} />
        </div>
      </section>
    </>
  );
}
