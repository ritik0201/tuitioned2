import type { Metadata } from "next";
import UsCurriculumKindergartenPageClient from "@/components/UsCurriculumKindergartenPageClient";

export const metadata: Metadata = {
  title:
    "Kindergarten Curriculum — Subject-by-Subject Common Core Guide | Tuitioned",
  description:
    "Subject-by-subject guide to the Kindergarten Common Core curriculum (Age 5–6, 6 subjects, full-year Q1–Q4 coverage) across ELA, Math, Science, Social Studies, Arts & PE, and SEL.",
};

export default function UsCurriculumKindergartenPage() {
  return <UsCurriculumKindergartenPageClient />;
}
