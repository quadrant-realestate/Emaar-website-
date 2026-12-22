import type { Metadata } from "next";
import Link from "next/link";
import { Full, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "عن إعمار هيلز",
  description: "الرؤية وراء مجتمع بقيمة 100 مليار درهم يضم 40,000 مسكن فائق الفخامة بجوار دبي هيلز إستيت.",
};

export default function Page() {
  return (
    <>
      <PageHero lang="ar" title="الرؤية وراء إعمار هيلز" sub="مجتمع بقيمة 100 مليار درهم يضم 40,000 مسكن فائق الفخامة، بجوار دبي هيلز إستيت." img="d-sunset-4" crumb="من نحن" />

      <section className="sec">
        <div className="wrap grid2">
          <div><div className="kicker">المشروع</div><h2>عنوان جديد لدبي</h2></div>
          <div className="prose">
            <p className="lead">إعمار هيلز مجتمع سكني متكامل جديد بجوار دبي هيلز إستيت: 33.4 مليون قدم مربع من الحدائق المنسقة والغولف والتجزئة والمساكن، صُمم لمن يتوقعون المزيد من المكان الذي يعيشون فيه.</p>
            <p>إصداره الأول، قصور دبي، مجموعة محدودة من المنازل تبدأ من 10,000 قدم مربع، على قطع أراضٍ واسعة مع وصول مباشر إلى ملعب غولف عالمي ومرافق للعافية والترفيه ومتاجر تجزئة راقية.</p>
            <div className="acts"><Link className="btn solid" href="/ar/contact#register">سجّل اهتمامك</Link><Link className="link" href="/ar/dubai-mansions">قصور دبي</Link></div>
          </div>
        </div>
      </section>

      <Full img="p-spa-pool" alt="مسبح سبا داخلي خاص بحواجز خشبية وإضاءة هادئة" title="حياة فاخرة في دبي" line="منازل عائلية فائقة الفخامة على قطع أراضٍ واسعة." />

      <section className="sec stone">
        <div className="wrap grid2">
          <div><div className="kicker">مستشارك</div><h2>إرشاد في كل خطوة</h2></div>
          <div className="prose">
            <p className="lead">من المحادثة الأولى حتى التسليم، يتولى مستشار أول كل تفاصيل عملية الشراء.</p>
            <p>نساعد المشترين المحليين والمقيمين خارج الدولة على فهم المخطط العام واختيار المنزل المناسب والحجز بثقة.</p>
            <ul className="ck">
              <li>جلسات خاصة، حضوريًا أو عبر الإنترنت.</li>
              <li>إرشاد واضح بشأن خطط السداد والتسجيل.</li>
              <li>دعم للمشترين من خارج الدولة، بما في ذلك الحجز عن بُعد.</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
