import type { Metadata } from "next";
import BiologyTutorsPageClient from "@/components/BiologyTutorsPageClient";

export const metadata: Metadata = {
  title:
    "Explore Biology with Tuitioned — 1-on-1 Online Biology Tutors | Tuitioned",
  description:
    "Personalized 1-on-1 online Biology tutoring for Elementary, Middle School, High School, AP Biology, Molecular Biology, SAT Biology, and College students. Claim your free trial class today.",
};

export default function BiologyTutorsPage() {
  return <BiologyTutorsPageClient />;
}
