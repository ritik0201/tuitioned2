import type { Metadata } from "next";
import UsCurriculumFirstGradePageClient from "@/components/UsCurriculumFirstGradePageClient";

export const metadata: Metadata = {
  title: "Grade 1 Curriculum - USA — CCSS, NGSS & C3 Framework | Tuitioned",
  description:
    "Grade 1 US curriculum guide aligned with Common Core (CCSS), NGSS, and C3 Social Studies Framework across ELA, Math, Science, Social Studies, Creative Arts, PE, and SEL.",
};

export default function UsCurriculumFirstGradePage() {
  return <UsCurriculumFirstGradePageClient />;
}
