import type { Metadata } from "next";
import KindergartenTutorsPageClient from "@/components/KindergartenTutorsPageClient";

export const metadata: Metadata = {
  title:
    "Online Tutoring For Kindergarten — Certified Early Childhood Tutors | Tuitioned",
  description:
    "Play-based 40–50 minute live online kindergarten tutoring aligned with US State Standards. Foundational Math, Reading, Phonics, and Writing for ages 4–6. Claim a free 15-minute trial.",
};

export default function KindergartenTutorsPage() {
  return <KindergartenTutorsPageClient />;
}
