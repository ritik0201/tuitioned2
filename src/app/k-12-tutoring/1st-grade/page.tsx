import type { Metadata } from "next";
import FirstGradeTutorsPageClient from "@/components/FirstGradeTutorsPageClient";

export const metadata: Metadata = {
  title:
    "Online Tutoring for 1st Graders — Math, English, Reading & Writing | Tuitioned",
  description:
    "Private, live online tutoring for 1st graders (ages 6–7) aligned with CCSS, TEKS, SOL, NGSS, and IB PYP. COPPA & FERPA compliant with pediatric-friendly early elementary tutors.",
};

export default function FirstGradeTutorsPage() {
  return <FirstGradeTutorsPageClient />;
}
