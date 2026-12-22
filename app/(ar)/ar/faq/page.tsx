import type { Metadata } from "next";
import Link from "next/link";
import { Faq, Frame, PageHero } from "@/components/ui";
import { ALL_FAQ_AR } from "@/lib/content";

export const metadata: Metadata = {
  title: "الأسئلة الشائعة عن إعمار هيلز",
  description: "إجابات عن كل ما يسأل عنه المشترون بشأن إطلاق إعمار بقيمة 100 مليار درهم.",
};

export default function Page() {
  return (
    <>
      <PageHero lang="ar" title="الأسئلة الشائعة عن إعمار هيلز" sub="إجابات عن كل ما يسأل عنه المشترون بشأن إطلاق إعمار بقيمة 100 مليار درهم." img="p-golf-aerial" crumb="الأسئلة الشائعة" />

      <section className="sec">
        <div className="wrap grid2">
          <div>
            <div className="kicker">إجابات مباشرة</div>
            <h2>أكثر الأسئلة بحثًا</h2>
            <p className="lead" style={{ marginTop: 26 }}>إجابات واضحة عن المشروع والأسعار والشراء والتملك. ولأي استفسار آخر، مستشارك على بعد رسالة واحدة.</p>
            <div className="acts" style={{ marginTop: 30 }}><Link className="btn solid" href="/ar/contact#register">اسأل مستشارًا</Link></div>
            <Frame name="p-golf-bunker" alt="حاجز رملي وممر أخضر في ملعب غولف عند الشروق" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" />
          </div>
          <Faq items={ALL_FAQ_AR} />
        </div>
      </section>
    </>
  );
}
