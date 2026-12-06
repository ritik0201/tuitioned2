import type { Metadata } from "next";
import ThirdGradeTutorsPageClient from "@/components/ThirdGradeTutorsPageClient";

export const metadata: Metadata = {
  title:
    "Online Tutoring for 3rd Grade — Math, Reading, Writing, Science & History | Tuitioned",
  description:
    "Personalized 1-on-1 online tutoring for 3rd graders in Math, Reading, Writing, English, Science, and History. 4.9/5 parent rating across 10+ countries. Book a free assessment.",
};

export default function ThirdGradeTutorsPage() {
  return <ThirdGradeTutorsPageClient />;
}
