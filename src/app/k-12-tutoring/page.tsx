import type { Metadata } from "next";
import K12TutoringPageClient from "@/components/K12TutoringPageClient";

export const metadata: Metadata = {
  title: "Affordable K-12 Online Tutoring — Elite 1-on-1 Tutors for US Students | Tuitioned",
  description:
    "Personalized 1-on-1 online tutoring for US K-12 students aligned with Common Core State Standards. Top 3% STEM-educated tutors across Math, Science, and English starting at $8 to $20 per hour.",
};

export default function K12TutoringPage() {
  return <K12TutoringPageClient />;
}
