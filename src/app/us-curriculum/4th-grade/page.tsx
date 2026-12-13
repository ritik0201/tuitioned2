import type { Metadata } from "next";
import UsCurriculumFourthGradePageClient from "@/components/UsCurriculumFourthGradePageClient";

export const metadata: Metadata = {
  title:
    "4th Grade Curriculum — Subject-by-Subject Common Core & NGSS Guide | Tuitioned",
  description:
    "Subject-by-subject guide to the Grade 4 Common Core curriculum (Age 9–10, full-year coverage) across English Language Arts, Mathematics, and NGSS Science.",
};

export default function UsCurriculumFourthGradePage() {
  return <UsCurriculumFourthGradePageClient />;
}
