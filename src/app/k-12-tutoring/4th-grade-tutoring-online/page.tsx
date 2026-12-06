import type { Metadata } from "next";
import FourthGradeTutorsPageClient from "@/components/FourthGradeTutorsPageClient";

export const metadata: Metadata = {
  title:
    "Online 4th Grade Tutoring — Math, Reading, Writing & Homework Help | Tuitioned",
  description:
    "Personalized 1:1 online 4th Grade tutoring to strengthen foundational Math, Reading, and Language Arts skills before middle school. Diagnostic assessment included. 4.9/5 parent rating.",
};

export default function FourthGradeTutorsPage() {
  return <FourthGradeTutorsPageClient />;
}
