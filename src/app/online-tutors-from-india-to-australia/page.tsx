import type { Metadata } from "next";
import AustraliaTutorsPageClient from "@/components/AustraliaTutorsPageClient";

export const metadata: Metadata = {
  title: "Online Tutors From India to Australia | Tuitioned",
  description:
    "Affordable one-to-one online tuition from India to Australia in Math, English, and Science starting at $12 AUD/hr. B.Ed/M.Ed certified tutors trained in Australian Curriculum, VCE, HSC, QCE, WACE, SACE, NAPLAN, and ATAR.",
};

export default function OnlineTutorsFromIndiaToAustraliaPage() {
  return <AustraliaTutorsPageClient />;
}
