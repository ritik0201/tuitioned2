import type { Metadata } from "next";
import Grade2TutorsPageClient from "@/components/Grade2TutorsPageClient";

export const metadata: Metadata = {
  title:
    "Online Tutoring for Grade 2 — Math, English, Writing, Science & Homework | Tuitioned",
  description:
    "Live 1-on-1 online tutoring for Grade 2 students (ages 7–8) aligned with Common Core and US state standards. Math, Reading Fluency, Writing, Science, and Homework Help with weekly updates.",
};

export default function Grade2TutorsPage() {
  return <Grade2TutorsPageClient />;
}
