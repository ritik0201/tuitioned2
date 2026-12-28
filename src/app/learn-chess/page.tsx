import type { Metadata } from "next";
import LearnChessPageClient from "@/components/LearnChessPageClient";

export const metadata: Metadata = {
  title: "Tuitioned: Master Chess with Expert Online Tutoring | Tuitioned",
  description:
    "Live 1-on-1 online Chess tutoring from Beginner checkmate patterns to Intermediate openings/endgames and Advanced tournament preparation. Claim your free trial class today.",
};

export default function LearnChessPage() {
  return <LearnChessPageClient />;
}
