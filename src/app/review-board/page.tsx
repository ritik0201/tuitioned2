import type { Metadata } from "next";
import ReviewBoardPageClient from "@/components/ReviewBoardPageClient";

export const metadata: Metadata = {
  title: "Academic Review Board | Tuitioned",
  description:
    "Meet Tuitioned's Academic Review Board — educators and STEM specialists reviewing our educational resources and blog articles for accuracy, clarity, and trust.",
};

export default function ReviewBoardPage() {
  return <ReviewBoardPageClient />;
}
