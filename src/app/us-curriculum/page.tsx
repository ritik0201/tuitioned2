import type { Metadata } from "next";
import UsCurriculumPageClient from "@/components/UsCurriculumPageClient";

export const metadata: Metadata = {
  title: "US K-12 Curriculum Guide — Common Core, TEKS, B.E.S.T. & SOL | Tuitioned",
  description:
    "Complete 3-tier breakdown of the US K-12 curriculum (Kindergarten to 12th Grade), Common Core vs. TEKS, B.E.S.T., SOL, high school graduation requirements, and standardized testing.",
};

export default function UsCurriculumPage() {
  return <UsCurriculumPageClient />;
}
