import type { Metadata } from "next";
import TutorsPageClient from "@/components/TutorsPageClient";

export const metadata: Metadata = {
  title: "Our Tutors — Meet Tuitioned Online K-12 Educators | Tuitioned",
  description:
    "Meet the verified Tuitioned online tutors across Mathematics, Physics, Chemistry, Biology, English, German, French, Spanish, Arabic, Humanities, and Guitar.",
};

export default function TutorsPage() {
  return <TutorsPageClient />;
}
