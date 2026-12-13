import type { Metadata } from "next";
import UsCurriculumSecondGradePageClient from "@/components/UsCurriculumSecondGradePageClient";

export const metadata: Metadata = {
  title:
    "Grade 2 Curriculum — Subject-by-Subject Common Core & NGSS Guide | Tuitioned",
  description:
    "Subject-by-subject guide to the Grade 2 Common Core curriculum (Age 7–8, full-year coverage) across English Language Arts, Mathematics, and NGSS Science.",
};

export default function UsCurriculumSecondGradePage() {
  return <UsCurriculumSecondGradePageClient />;
}
