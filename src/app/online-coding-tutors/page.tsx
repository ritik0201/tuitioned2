import type { Metadata } from "next";
import OnlineCodingTutorsPageClient from "@/components/OnlineCodingTutorsPageClient";

export const metadata: Metadata = {
  title:
    "Learn with Ease: Coding Mastery Starts Here — Online Coding Tutors | Tuitioned",
  description:
    "Master HTML, CSS, JavaScript, Python, C, C++, Java, Web & App Development, DS & Algorithms, Machine Learning, and AI with live 1-on-1 online coding tutors at Tuitioned.",
};

export default function OnlineCodingTutorsPage() {
  return <OnlineCodingTutorsPageClient />;
}
