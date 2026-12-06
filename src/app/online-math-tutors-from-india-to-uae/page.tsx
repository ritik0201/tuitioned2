import type { Metadata } from "next";
import UaeMathTutorsPageClient from "@/components/UaeMathTutorsPageClient";

export const metadata: Metadata = {
  title: "Online Math Tutors From India to UAE | Tuitioned",
  description:
    "Live one-to-one online math classes from India to K-12 students in Dubai, Abu Dhabi, Sharjah, and Ajman starting from 37 AED/hr. CBSE, ICSE, IGCSE, IB, American, and UAE Ministry of Education curricula.",
};

export default function OnlineMathTutorsFromIndiaToUaePage() {
  return <UaeMathTutorsPageClient />;
}
