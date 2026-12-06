import type { Metadata } from "next";
import UkTutorsPageClient from "@/components/UkTutorsPageClient";

export const metadata: Metadata = {
  title: "Online Tutors from India to UK Students | Tuitioned",
  description:
    "Live one-to-one online tuition from India to UK students in Maths, English, and Science across KS1, KS2, KS3, GCSE, A-Level, IGCSE, CBSE, and ICSE. Book a free trial lesson today.",
};

export default function OnlineTutorsFromIndiaToUkPage() {
  return <UkTutorsPageClient />;
}
