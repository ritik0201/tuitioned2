import type { Metadata } from "next";
import GermanLanguagePageClient from "@/components/GermanLanguagePageClient";

export const metadata: Metadata = {
  title:
    "Tuitioned: Your Online German Language Tutoring Platform | Tuitioned",
  description:
    "Learn German online with qualified Tuitioned tutors. CEFR-aligned A1 to C2 courses preparing you for Goethe-Zertifikat, TestDaF, ÖSD, telc, DSD, and DTZ exams. Claim your free trial today.",
};

export default function GermanLanguagePage() {
  return <GermanLanguagePageClient />;
}
