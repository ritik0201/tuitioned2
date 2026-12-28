import type { Metadata } from "next";
import OnlineSummerCampPageClient from "@/components/OnlineSummerCampPageClient";

export const metadata: Metadata = {
  title:
    "Online Summer Camps 2026 — Live Virtual Summer Camps for Kids | Tuitioned",
  description:
    "Live interactive 2026 online summer camps for kids ages 3–18 in Math, Reading, Coding, STEM, Chess, Art, and Languages. Small batches (8–12 students), flexible global timings, and official certificates.",
};

export default function OnlineSummerCampPage() {
  return <OnlineSummerCampPageClient />;
}
