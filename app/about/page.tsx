import type { Metadata } from "next";
import Link from "next/link";
import { Frame, Band, Mosaic, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Emaar Hills",
  description: "The vision behind Emaar’s AED 100 billion community of 40,000 ultra-luxury homes beside Dubai Hills Estate.",
};

export default function Page() {
  return (
    <>
      <PageHero title="The vision behind Emaar Hills" sub="An AED 100 billion community of 40,000 ultra-luxury homes, beside Dubai Hills Estate." img="p-skyline-bridge" crumb="About" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">The project</div><h2>What is Emaar Hills</h2><Frame name="p-villas-aerial" alt="Aerial view of a landscaped villa community with tree-lined streets" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" /></div>
          <div className="prose">
            <p className="lead">Emaar Hills is a new master community beside Dubai Hills Estate, unveiled by Emaar in October 2025 as an AED 100 billion development of 40,000 ultra-luxury homes.</p>
            <p>Its first release is Dubai Mansions, a limited collection of homes from 10,000 sq ft, set within landscaped parks, with direct access to a championship golf course, wellness and leisure facilities and premium retail.</p>
            <div className="acts"><Link className="btn solid" href="/contact#register">Register interest</Link><Link className="link" href="/dubai-mansions">Dubai Mansions</Link></div>
          </div>
        </div>
      </section>

      <Band kicker="The setting" title="Luxury living in Dubai" cols={2} shots={[
        { name: "p-mansion-lawn", alt: "Grand villa with a manicured lawn and a driveway", cap: "Ultra-luxury family homes on generous plots" },
        { name: "p-villa-cube", alt: "Contemporary villa with a pool in warm light", cap: "Contemporary villa architecture" },
      ]} />

      <section className="sec stone">
        <div className="wrap grid2">
          <div><div className="kicker">Your adviser</div><h2>Guidance at every step</h2><Frame name="d-team-3" alt="Team reviewing documents around a table" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" /></div>
          <div className="prose">
            <p className="lead">This website is an independent presentation of Emaar Hills, run by a team of Dubai property advisers. Emaar is the developer.</p>
            <p>We help local and overseas buyers understand the project, compare it with neighbouring communities and reserve with confidence, from the first conversation to handover.</p>
            <ul className="ck">
              <li>Private briefings, in person or online.</li>
              <li>Clear guidance on payment plans and registration.</li>
              <li>Support for overseas buyers, including remote reservation.</li>
            </ul>
          </div>
        </div>
      </section>

      <Mosaic shots={[
        { name: "d-mosque-blue", alt: "Sheikh Zayed Grand Mosque in Abu Dhabi at dusk", cap: "The UAE: Sheikh Zayed Grand Mosque, Abu Dhabi" },
        { name: "d-lobby-grand", alt: "Grand hotel lobby with a chandelier", cap: "Hospitality at a high standard" },
        { name: "d-cafe-1", alt: "Shaded cafe terrace in a landscaped plaza", cap: "Cafe terraces and plazas" },
      ]} />
    </>
  );
}
