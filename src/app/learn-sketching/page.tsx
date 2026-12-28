import type { Metadata } from "next";
import LearnSketchingPageClient from "@/components/LearnSketchingPageClient";

export const metadata: Metadata = {
  title: "Tuitioned: Online Sketching Tutoring | Tuitioned",
  description:
    "Live online sketching tutoring with Tuitioned. Master line drawing, shading, 1-2-3 point perspective, facial proportions & portraiture, and surface textures across 6 structured modules.",
};

export default function LearnSketchingPage() {
  return <LearnSketchingPageClient />;
}
