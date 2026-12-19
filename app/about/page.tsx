import type { Metadata } from "next";
import Link from "next/link";
import { Band, C, Full, Keep, Mosaic, PageHero, Register, Sources, Split } from "@/components/ui";
import { UPDATED } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Emaar Hills and Quadrant Properties",
  description: "What Emaar Hills is, what has been announced, and who is behind this guide.",
};

export default function Page() {
  return (
    <>
      <PageHero title="About Emaar Hills and this guide" sub="What Emaar Hills is, what has been announced, and who is behind this guide." img="p-skyline-bridge" crumb="About" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">The project</div><h2>What is Emaar Hills</h2></div>
          <div className="prose">
            <p className="lead">Emaar Hills is a new master community beside Dubai Hills Estate, announced by Emaar on 23 October 2025 as an AED 100 billion community of 40,000 ultra-luxury homes. <C n={[1]} /></p>
            <p>Its first release is Dubai Mansions, a limited collection of 10,000 sq ft+ homes. <C n={[1, 3]} /> Emaar has not yet published prices, a payment plan or a handover date (checked {UPDATED}).</p>
            <Link className="link" href="/dubai-mansions">Dubai Mansions: sizes and status</Link>
          </div>
        </div>
      </section>

      <Band kicker="The setting" title="Luxury living in Dubai" cols={2} shots={[
        { name: "p-mansion-lawn", alt: "Grand villa with a manicured lawn and a driveway", cap: "Ultra-luxury family homes on generous plots" },
        { name: "p-villa-cube", alt: "Contemporary villa with a pool in warm light", cap: "Contemporary villa architecture" },
      ]} />

      <section className="sec stone">
        <div className="wrap grid2">
          <div><div className="kicker">The guide</div><h2>Who we are</h2></div>
          <div className="prose">
            <p className="lead">Quadrant Properties is an independent, RERA-licensed real estate broker in Dubai. We are not Emaar and we do not speak for Emaar.</p>
            <p>This guide only publishes figures that are released by Emaar or registered with the Dubai Land Department, and every figure shows its source. Where Emaar has not released something, we say so rather than guess.</p>
            <ul className="ck">
              <li>No invented prices or payment plans.</li>
              <li>Sources and dates on every page.</li>
              <li>Updated as soon as Emaar releases official figures.</li>
            </ul>
          </div>
        </div>
      </section>

      <Full img="d-sunset-3" alt="Dubai skyline at sunset over the water" title="Dubai, built for living" line="The city where Emaar Hills will sit." />

      <Split img="d-team-1" alt="Advisers talking around a table in a bright office" kicker="Who is behind this guide" title="Quadrant Properties">
        <p className="lead" style={{ marginTop: 28 }}>This guide is researched and published by Quadrant Properties, an independent RERA-licensed broker. Quadrant is not Emaar, and the guide keeps what Emaar has announced separate from what it has not.</p>
      </Split>

      <Mosaic shots={[
        { name: "d-mosque-blue", alt: "Sheikh Zayed Grand Mosque in Abu Dhabi at dusk", cap: "The UAE: Sheikh Zayed Grand Mosque, Abu Dhabi" },
        { name: "d-lobby-grand", alt: "Grand hotel lobby with a chandelier", cap: "Hospitality at a high standard" },
        { name: "d-cafe-1", alt: "Shaded cafe terrace in a landscaped plaza", cap: "Cafe terraces and plazas" },
      ]} />

      <Split img="d-office-1" alt="Bright open-plan office with large windows" kicker="How the guide stays current" title="Checked and dated" flip>
        <p className="lead" style={{ marginTop: 28 }}>Figures are checked against Emaar filings and Dubai Land Department data and dated on every page. When Emaar publishes new information, the guide is updated.</p>
      </Split>

      <Keep keys={["index", "buy", "contact"]} />
      <Register />
      <Sources ids={[1, 3]} />
    </>
  );
}
