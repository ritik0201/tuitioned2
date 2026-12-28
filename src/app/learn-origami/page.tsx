import type { Metadata } from "next";
import LearnOrigamiPageClient from "@/components/LearnOrigamiPageClient";

export const metadata: Metadata = {
  title:
    "Master the Art of Origami with Tuitioned: Online Tutoring at Its Best | Tuitioned",
  description:
    "Live 1-on-1 online Origami classes with experienced tutors at Tuitioned. Explore Traditional, Modular, Wet-folding, Kirigami, Pureland, Action Origami, and Tessellations. Claim a free trial.",
};

export default function LearnOrigamiPage() {
  return <LearnOrigamiPageClient />;
}
