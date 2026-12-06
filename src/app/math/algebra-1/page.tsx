import type { Metadata } from "next";
import Algebra1TutorsPageClient from "@/components/Algebra1TutorsPageClient";

export const metadata: Metadata = {
  title: "Online Algebra 1 Tutoring with a Dedicated Tutor | Tuitioned",
  description:
    "Personalized one-on-one Algebra 1 tutoring with a dedicated STEM tutor for middle and high school students. Equations, linear functions, systems, quadratics, custom worksheets, and parent progress updates.",
};

export default function Algebra1TutorsPage() {
  return <Algebra1TutorsPageClient />;
}
