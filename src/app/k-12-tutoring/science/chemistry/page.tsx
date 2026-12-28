import type { Metadata } from "next";
import ScienceSubjectPageClient from "@/components/ScienceSubjectPageClient";

export const metadata: Metadata = {
  title:
    "Discover Chemistry with Tuitioned — 1-on-1 Online Chemistry Tutors | Tuitioned",
  description:
    "Personalized 1-on-1 online Chemistry tutoring for Elementary, Middle School, High School, AP Chemistry, Quantum Chemistry, SAT Chemistry, and College students. Claim your free trial today.",
};

export default function ChemistryTutorsPage() {
  return <ScienceSubjectPageClient subject="chemistry" />;
}
