import type { Metadata } from "next";
import Link from "next/link";
import { Frame, Band, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Emaar Hills",
  description: "The vision behind an AED 100 billion community of 40,000 ultra-luxury homes beside Dubai Hills Estate.",
};

export default function Page() {
  return (
    <>
      <PageHero title="The vision behind Emaar Hills" sub="An AED 100 billion community of 40,000 ultra-luxury homes, beside Dubai Hills Estate." img="d-sunset-4" crumb="About" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">The project</div><h2>A new address for Dubai</h2></div>
          <div className="prose">
            <p className="lead">Emaar Hills is a new master community beside Dubai Hills Estate: 33.4 million sq ft of landscaped parks, golf, retail and residences, planned for those who expect more from where they live.</p>
            <p>Its first release, Dubai Mansions, is a limited collection of homes from 10,000 sq ft, set on generous plots with direct access to a championship golf course, wellness and leisure facilities and premium retail.</p>
            <div className="acts"><Link className="btn solid" href="/contact#register">Register interest</Link><Link className="link" href="/dubai-mansions">Dubai Mansions</Link></div>
          </div>
        </div>
      </section>

      <Band kicker="The setting" title="Luxury living in Dubai" cols={1} shots={[
        { name: "p-pool-terrace", alt: "Contemporary villa terrace with a pool and glass walls", cap: "Ultra-luxury family homes on generous plots" },
      ]} />

      <section className="sec stone">
        <div className="wrap grid2">
          <div><div className="kicker">Your adviser</div><h2>Guidance at every step</h2></div>
          <div className="prose">
            <p className="lead">From the first conversation to handover, a senior adviser looks after every detail of your purchase.</p>
            <p>We help local and overseas buyers understand the masterplan, choose the right home and reserve with confidence.</p>
            <ul className="ck">
              <li>Private briefings, in person or online.</li>
              <li>Clear guidance on payment plans and registration.</li>
              <li>Support for overseas buyers, including remote reservation.</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
