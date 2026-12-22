import type { Metadata } from "next";
import Link from "next/link";
import { Faq, Full, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "أسعار إعمار هيلز وخطة السداد",
  description: "اطلب من مستشار أول قائمة أسعار إعمار هيلز الخاصة وخطة السداد وجدول التسليم.",
};

export default function Page() {
  return (
    <>
      <PageHero lang="ar" title="أسعار إعمار هيلز وخطة السداد" sub="اطلب قائمة الأسعار الخاصة وخطة السداد وجدول التسليم." img="p-villa-lawn" crumb="الأسعار وخطة السداد" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">قائمة الأسعار</div><h2>احصل على التفاصيل الكاملة بشكل خاص</h2></div>
          <div className="prose">
            <p className="lead">يشارك مستشار أول أسعار قصور دبي معك مباشرة، مع خطة السداد وجدول التسليم المناسبين لخططك.</p>
            <ul className="ck"><li>قائمة الأسعار وسعر القدم المربع</li><li>خيارات خطة السداد</li><li>إجراءات الحجز</li><li>جدول التسليم</li></ul>
            <div className="acts" style={{ marginTop: 30 }}><Link className="btn solid" href="/ar/contact#register">اطلب قائمة الأسعار</Link></div>
          </div>
        </div>
      </section>

      <Full img="p-skyline-roads" alt="أفق دبي والطرق السريعة المتوهجة ليلًا" title="استثمر في دبي" line="من أكثر مدن العالم ديناميكية لمالكي العقارات." />

      <section className="sec">
        <div className="wrap">
          <div className="head"><div className="kicker">كيف تتم العملية</div><h2>ثلاث خطوات بسيطة</h2></div>
          <ol className="steps">
            <li><div><h3>سجّل اهتمامك</h3><p>شاركنا بياناتك ومساحة المنزل الذي تفكر فيه.</p></div></li>
            <li><div><h3>جلسة خاصة</h3><p>يعرض عليك مستشار أول قائمة الأسعار وخطة السداد والمخططات، حضوريًا أو عبر الإنترنت.</p></div></li>
            <li><div><h3>احجز بثقة</h3><p>يرشدك مستشارك خلال الحجز والتسجيل من أي مكان في العالم.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="sec stone">
        <div className="wrap grid2">
          <div><div className="kicker">أسئلة</div><h2>أسئلة الأسعار</h2></div>
          <Faq items={[
            ["ما سعر إعمار هيلز؟", "سجّل اهتمامك وسيرسل لك مستشار قائمة الأسعار الحالية لقصور دبي، مع سعر القدم المربع لكل فئة مساحة."],
            ["ما خطة السداد في إعمار هيلز؟", "تُرسل خطة السداد مع قائمة الأسعار. سيشرح لك مستشار الدفعات وإجراءات الحجز."],
            ["هل يمكن للمشترين من خارج الدولة الحجز عن بُعد؟", "نعم. يتولى مستشارك العملية من البداية إلى النهاية، بما في ذلك للعملاء المقيمين في الخارج."],
          ]} />
        </div>
      </section>
    </>
  );
}
