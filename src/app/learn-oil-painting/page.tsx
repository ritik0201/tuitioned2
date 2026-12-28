import type { Metadata } from "next";
import LearnOilPaintingPageClient from "@/components/LearnOilPaintingPageClient";

export const metadata: Metadata = {
  title: "Tuitioned: Online Tutoring for Oil Painting | Tuitioned",
  description:
    "Live 1-on-1 online oil painting tutoring with professional artists at Tuitioned. Master color theory, brushwork, glazing, scumbling, fat over lean, and alla prima across 5 structured modules.",
};

export default function LearnOilPaintingPage() {
  return <LearnOilPaintingPageClient />;
}
