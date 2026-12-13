import type { Metadata } from "next";
import UsCurriculumThirdGradePageClient from "@/components/UsCurriculumThirdGradePageClient";

export const metadata: Metadata = {
  title:
    "Grade 3rd Curriculum — Subject-by-Subject Common Core & NGSS Guide | Tuitioned",
  description:
    "Subject-by-subject guide to the Grade 3rd Common Core curriculum (Age 8–9, full-year coverage) across English Language Arts, Mathematics, and NGSS Science.",
};

export default function UsCurriculumThirdGradePage() {
  return <UsCurriculumThirdGradePageClient />;
}
