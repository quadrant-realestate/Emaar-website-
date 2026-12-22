import type { Metadata } from "next";
import Link from "next/link";
import { Band, Faq, Frame, Full, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "موقع إعمار هيلز والمخطط العام",
  description: "بجوار دبي هيلز إستيت، على أرض مساحتها 33.4 مليون قدم مربع، مع وصول مباشر إلى ملعب الغولف.",
};

export default function Page() {
  return (
    <>
      <PageHero lang="ar" title="موقع إعمار هيلز والمخطط العام" sub="بجوار دبي هيلز إستيت، على أرض مساحتها 33.4 مليون قدم مربع، مع وصول مباشر إلى ملعب الغولف." img="p-skyline-dawn" crumb="الموقع والمخطط العام" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">أين يقع</div><h2>بجوار دبي هيلز إستيت</h2><Frame name="d-golfer" alt="لاعب غولف يضرب الكرة من نقطة الانطلاق على ممر مشذب" ratio="ratio-43" par style={{ marginTop: 36 }} sizes="(max-width:1000px) 100vw, 38vw" /></div>
          <div className="prose">
            <p className="lead">يقع إعمار هيلز بجوار دبي هيلز إستيت، على مسافة قريبة سيرًا من المجتمع ودبي هيلز مول، في واحدة من أكثر مناطق دبي الجديدة ترابطًا.</p>
            <p>تغطي الأرض 33.4 مليون قدم مربع، ما يمنح المخطط العام مساحة لقطع أراضٍ واسعة وحدائق وغولف وتجزئة.</p>
            <dl className="facts" style={{ marginTop: 34 }}>
              <div className="fact"><dt>الجار</dt><dd>بجوار دبي هيلز إستيت</dd></div>
              <div className="fact"><dt>أقرب مول</dt><dd>دبي هيلز مول، على بعد خطوات</dd></div>
              <div className="fact"><dt>المنطقة</dt><dd>خلف دبي هيلز إستيت مباشرة، باتجاه القرية العالمية</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <Band kicker="حول المدينة" title="دبي في متناول يدك" cols={3} shots={[
        { name: "d-downtown-burj", alt: "برج خليفة ووسط مدينة دبي تحت سماء مشرقة", cap: "وسط مدينة دبي" },
        { name: "d-metro-burj", alt: "قطار مترو دبي وبرج خليفة في البعيد", cap: "مترو دبي" },
        { name: "d-skyline-sunset-roads", alt: "أفق دبي والطرق السريعة عند الشروق", cap: "المدينة عند الشروق" },
      ]} />

      <section className="sec stone">
        <div className="wrap">
          <div className="head grid2" style={{ marginBottom: 46 }}>
            <div><div className="kicker">على الخريطة</div><h2>أين يقع الموقع</h2></div>
            <p className="lead">خريطة استرشادية تُظهر موقع المشروع في أنحاء دبي.</p>
          </div>
          <figure className="mapfig">
            <Frame name="map-region.svg" alt="خريطة إقليمية لدبي تُظهر إعمار هيلز مقابل مرسى دبي ووسط المدينة وإكسبو سيتي والمطارين" ratio="ratio-2" sizes="(max-width:1240px) 100vw, 1240px" hq />
            <figcaption><b>إعمار هيلز في قلب دبي</b>خريطة إقليمية تُظهر الموقع مقابل مرسى دبي ووسط المدينة وإكسبو سيتي والمطارين. ليست بمقياس رسم.</figcaption>
          </figure>
          <p className="note" style={{ marginTop: 28 }}>الخرائط استرشادية. اطلب من مستشار المخطط العام ومواقع القطع بدقة.</p>
        </div>
      </section>

      <Full img="p-skyline-museum" alt="أفق دبي بجوار متحف المستقبل" title="دبي قريبة" line="وسط المدينة ومرسى دبي وإكسبو سيتي على مسافة قريبة." />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">المخطط العام</div><h2>أرقام رئيسية</h2></div>
          <div>
            <dl className="facts" style={{ margin: 0 }}>
              <div className="fact"><dt>إجمالي مساحة الأرض</dt><dd>33.4 مليون قدم مربع (نحو 3.1 كم²)</dd></div>
              <div className="fact"><dt>المنازل</dt><dd>40,000 مسكن فائق الفخامة</dd></div>
              <div className="fact"><dt>الغولف</dt><dd>وصول مباشر إلى ملعب غولف عالمي</dd></div>
              <div className="fact"><dt>المرافق</dt><dd>العافية والترفيه وتجزئة راقية وحدائق منسقة</dd></div>
              <div className="fact"><dt>المواصلات</dt><dd>سيخدم الخط الذهبي لمترو دبي، المعتمد في أبريل 2026 والمقرر افتتاحه في 2032، المناطق المجاورة ومنها مدينة محمد بن راشد والبرشاء جنوب.</dd></div>
            </dl>
            <div className="acts" style={{ marginTop: 30 }}><Link className="btn solid" href="/ar/contact#register">اطلب المخطط العام</Link></div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">أسئلة</div><h2>أسئلة عن الموقع</h2></div>
          <Faq items={[
            ["ما مساحة إعمار هيلز؟", "تغطي الأرض 33.4 مليون قدم مربع، وتضم 40,000 مسكن وملعب غولف عالميًا وحدائق وتجزئة وترفيهًا."],
            ["هل في إعمار هيلز ملعب غولف؟", "نعم. سيتمتع السكان بوصول مباشر إلى ملعب غولف عالمي."],
            ["ما بُعد إعمار هيلز عن وسط مدينة دبي والمطارات؟", "سيشارك مستشارك أوقات القيادة من الموقع إلى وسط المدينة ومرسى دبي والمطارين خلال جلستك الخاصة."],
          ]} />
        </div>
      </section>
    </>
  );
}
