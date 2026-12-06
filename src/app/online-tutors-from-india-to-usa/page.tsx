import type { Metadata } from "next";
import UsaMathTutorsPageClient from "@/components/UsaMathTutorsPageClient";

export const metadata: Metadata = {
  title: "Expert Online Math Tutors from India to USA | Tuitioned",
  description:
    "Live 1-on-1 online math classes from India to USA starting from $8/hour. Qualified STEM tutors teaching Elementary Math, Pre-Algebra, Algebra 1 & 2, Geometry, Trigonometry, and Calculus.",
};

export default function OnlineTutorsFromIndiaToUsaPage() {
  return <UsaMathTutorsPageClient />;
}
