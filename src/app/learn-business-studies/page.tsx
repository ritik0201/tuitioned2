import type { Metadata } from "next";
import SchoolTimeCourseClient from "@/components/SchoolTimeCourseClient";

export const metadata: Metadata = {
  title:
    "Discover Business Studies with Tuitioned: Online Tutoring | Tuitioned",
  description:
    "Personalized 1-on-1 online Business Studies tutoring across Elementary, Middle School, High School, AP Business Studies, College, Applied Business Analytics & Law, and SAT prep.",
};

export default function LearnBusinessStudiesPage() {
  return <SchoolTimeCourseClient courseKey="business-studies" />;
}
