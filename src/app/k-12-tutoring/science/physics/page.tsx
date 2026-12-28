import type { Metadata } from "next";
import ScienceSubjectPageClient from "@/components/ScienceSubjectPageClient";

export const metadata: Metadata = {
  title:
    "Discover Physics with Tuitioned — 1-on-1 Online Physics Tutors | Tuitioned",
  description:
    "Personalized 1-on-1 online Physics tutoring for Elementary, Middle School, High School, AP Physics, Quantum Physics, SAT Physics, and College students. Claim your free trial today.",
};

export default function PhysicsTutorsPage() {
  return <ScienceSubjectPageClient subject="physics" />;
}
