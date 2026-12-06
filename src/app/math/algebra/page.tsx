import type { Metadata } from "next";
import AlgebraTutorsPageClient from "@/components/AlgebraTutorsPageClient";

export const metadata: Metadata = {
  title:
    "Online Algebra Tutors: Get 1-on-1 Private Algebra Lessons | Tuitioned",
  description:
    "Learn Pre-Algebra, Algebra I, and Algebra II with expert 1-on-1 online algebra tutors starting at $15/hr. US Common Core & State Standards aligned live sessions with interactive whiteboards and session recordings.",
};

export default function AlgebraTutorsPage() {
  return <AlgebraTutorsPageClient />;
}
