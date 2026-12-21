import type { Metadata } from "next";
import { PageHero, Register } from "@/components/ui";

export const metadata: Metadata = {
  title: "Register Interest: Emaar Hills",
  description: "Register your interest in Emaar Hills and receive the price list, payment plan and floor plans from a senior adviser.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Register your interest" sub="Leave your details and a senior adviser will send you the price list, payment plan and floor plans." img="d-night-reflect" crumb="Contact" />



      <Register />
    </>
  );
}
