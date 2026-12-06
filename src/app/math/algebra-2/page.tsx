import type { Metadata } from "next";
import Algebra2TutorsPageClient from "@/components/Algebra2TutorsPageClient";

export const metadata: Metadata = {
  title: "Online Algebra 2 Tutoring | Tuitioned",
  description:
    "Online Algebra 2 tutoring by qualified STEM Algebra tutors. 1:1 private tutoring and small group classes covering Functions, Quadratics, Polynomials, Logarithms, Sequences, Matrices, Complex Numbers, and Trigonometry.",
};

export default function Algebra2TutorsPage() {
  return <Algebra2TutorsPageClient />;
}
