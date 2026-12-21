import type { Metadata } from "next";
import { Full, Mosaic, PageHero, Register } from "@/components/ui";

export const metadata: Metadata = {
  title: "Register Interest: Emaar Hills",
  description: "Register your interest in Emaar Hills and receive the price list, payment plan and floor plans from a senior adviser.",
};

export default function Page() {
  return (
    <>
      <PageHero title="Register your interest" sub="Leave your details and a senior adviser will send you the price list, payment plan and floor plans." img="p-mansion-terrace" crumb="Contact" />

      <Mosaic shots={[
        { name: "d-consult", alt: "Adviser reviewing a document with a client", cap: "Straight answers from an adviser" },
        { name: "d-keys-hand", alt: "Hand holding house keys", cap: "From enquiry to keys" },
        { name: "d-viewing", alt: "Two people walking through a bright new home", cap: "Viewings and walk-throughs" },
      ]} />

      <Full img="d-sunset-1" alt="Dubai skyline at sunset above the highways" title="Register your interest" line="Receive the price list and a private briefing." />

      <Register />
    </>
  );
}
