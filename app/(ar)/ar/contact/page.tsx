import type { Metadata } from "next";
import { PageHero, Register } from "@/components/ui";

export const metadata: Metadata = {
  title: "سجّل اهتمامك: إعمار هيلز",
  description: "سجّل اهتمامك بإعمار هيلز واحصل من مستشار أول على قائمة الأسعار وخطة السداد والمخططات.",
};

export default function Page() {
  return (
    <>
      <PageHero lang="ar" title="سجّل اهتمامك" sub="اترك بياناتك وسيرسل لك مستشار أول قائمة الأسعار وخطة السداد والمخططات." img="d-night-reflect" crumb="اتصل بنا" />
      <Register lang="ar" />
    </>
  );
}
