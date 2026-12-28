import type { Metadata } from "next";
import IeltsToeflPageClient from "@/components/IeltsToeflPageClient";

export const metadata: Metadata = {
  title:
    "Tuitioned: Personalized Online English (IELTS & TOEFL) Tutoring | Tuitioned",
  description:
    "Prepare for IELTS & TOEFL online with qualified Tuitioned tutors. Master Listening, Reading, Writing, and Speaking with AI speech practice, mock exams, instant scoring, and personalized study plans.",
};

export default function IeltsToeflPage() {
  return <IeltsToeflPageClient />;
}
