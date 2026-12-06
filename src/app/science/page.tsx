import type { Metadata } from "next";
import ScienceTutorsPageClient from "@/components/ScienceTutorsPageClient";

export const metadata: Metadata = {
  title: "Expert Online Science Tutors for K-12 Students | Tuitioned",
  description:
    "Affordable 1-on-1 online science tutoring for US K-12 students. Explore Physics, Chemistry, and Biology programs from middle school earth science to high school chemistry.",
};

export default function ScienceTutorsPage() {
  return <ScienceTutorsPageClient />;
}
