import type { Metadata } from "next";
import LearnDrawingPageClient from "@/components/LearnDrawingPageClient";

export const metadata: Metadata = {
  title: "Tuitioned: Your Partner in Online Drawing Tutoring | Tuitioned",
  description:
    "Live 1-on-1 online drawing classes at Tuitioned covering shapes & lines, shading, perspective, proportions, figure drawing, portraiture, and conceptual art. Claim a free trial class.",
};

export default function LearnDrawingPage() {
  return <LearnDrawingPageClient />;
}
