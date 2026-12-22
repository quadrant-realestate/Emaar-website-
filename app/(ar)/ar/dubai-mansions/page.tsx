import type { Metadata } from "next";
import Link from "next/link";
import Tiers from "@/components/Tiers";
import { Band, Brochure, Faq, Frame, Full, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "قصور دبي في إعمار هيلز: المساحات والتصميم",
  description: "مجموعة محدودة من القصور بمساحات 10,000 قدم مربع فأكثر في مجتمع بقيمة 100 مليار درهم بجوار دبي هيلز إستيت.",
};

export default function Page() {
  return (
    <>
      <PageHero lang="ar" title="قصور دبي في إعمار هيلز" sub="مجموعة محدودة من القصور بمساحات 10,000 قدم مربع فأكثر، بجوار دبي هيلز إستيت." img="p-villa-glass-dusk" crumb="قصور دبي" />

      <section className="sec">
        <div className="wrap grid2">
          <Frame name="p-villa-sunlit" alt="فيلا عصرية مشمسة بشرفة مكسوة بالخشب ومسبح لا متناهي" par />
          <div className="prose">
            <div className="kicker">المجموعة الأولى</div>
            <p className="lead">قصور دبي هي المجموعة الأولى داخل إعمار هيلز: مجموعة محدودة من القصور فائقة الفخامة بمساحات 10,000 و12,000 و+15,000 قدم مربع.</p>
            <h3 style={{ margin: "44px 0 18px" }}>التصميم ونمط الحياة</h3>
            <p>عمارة خالدة وقطع أراضٍ واسعة وواجهات مهيبة وتنسيق حدائق متكامل، مع تصميم داخلي عالمي المستوى في كل منزل.</p>
            <p>يتمتع السكان بوصول مباشر إلى ملعب غولف عالمي ومرافق للعافية والترفيه ومتاجر تجزئة راقية وشبكة من الحدائق المنسقة.</p>
            <div className="acts"><Link className="btn solid" href="/ar/contact#register">اطلب قائمة الأسعار</Link></div>
          </div>
        </div>
      </section>

      <Band kicker="في الداخل" title="تصاميم داخلية بهذا الحجم" cols={2} shots={[
        { name: "p-mansion-hall", alt: "صالة معيشة بارتفاع مزدوج مع مدفأة وشرفة داخلية", cap: "صالات معيشة بارتفاع مزدوج" },
        { name: "p-mansion-lounge", alt: "صالة قصر بثريا ونوافذ زجاجية من الأرض إلى السقف", cap: "صالات تحت نوافذ زجاجية من الأرض إلى السقف" },
      ]} />

      <Band kicker="في الخارج" title="مسابح وشرفات وعافية" cols={2} tone="stone" shots={[
        { name: "p-mansion-pool", alt: "شرفة فيلا عصرية مع مسبح", cap: "شرفات ومسابح" },
        { name: "p-spa-hammam", alt: "حمام تقليدي خاص بإضاءة دافئة", cap: "مساحات عافية خاصة" },
      ]} />

      <section className="sec green">
        <div className="wrap">
          <div className="plan">
            <Tiers
              sub="قصور دبي"
              photo={{ src: "p-villa-modern-pool", alt: "فيلا عصرية مع مسبح، تُظهر مقياس منزل عائلي كبير" }}
              after={<p className="note" style={{ marginTop: 22 }}>المساحات استرشادية. يشارك مستشارك أبعاد القطع والمخططات عند الطلب.</p>}
            >
              <div className="kicker">المساحات</div>
              <h2 style={{ marginBottom: 30 }}>ثلاث فئات</h2>
            </Tiers>
          </div>
        </div>
      </section>

      <Full img="d-clubhouse" alt="نادي غولف بجوار بحيرة وممرات مشذبة" title="الغولف عند عتبة بابك" line="ملعب عالمي بجوار منزلك." />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">جلسة خاصة</div><h2>ما ستحصل عليه عند التسجيل</h2></div>
          <div>
            <ul className="ck">
              <li>قائمة الأسعار وسعر القدم المربع</li><li>خيارات خطة السداد</li><li>جدول التسليم</li>
              <li>مساحات القطع وعدد الغرف والمخططات</li><li>كتيّب المشروع</li>
            </ul>
            <div className="acts" style={{ marginTop: 30 }}><Link className="btn solid" href="/ar/contact#register">سجّل اهتمامك</Link></div>
          </div>
        </div>
      </section>

      <section className="sec stone">
        <div className="wrap grid2">
          <div><div className="kicker">أسئلة</div><h2>أسئلة عن قصور دبي</h2></div>
          <Faq items={[
            ["ما مساحات قصور دبي؟", "تُطرح القصور في ثلاث فئات: نحو 10,000 قدم مربع، و12,000 قدم مربع، و15,000 قدم مربع فأكثر."],
            ["كم عدد قصور دبي؟", "قصور دبي مجموعة محدودة. يشارك مستشارك التوافر الحالي عند تسجيلك."],
            ["كيف أحصل على قائمة الأسعار؟", "سجّل عبر صفحة اتصل بنا وسيرسل لك مستشار قائمة الأسعار وخطة السداد والمخططات."],
          ]} />
        </div>
      </section>
      <Brochure lang="ar" />
    </>
  );
}
