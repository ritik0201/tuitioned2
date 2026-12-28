import type { Metadata } from "next";
import KoreanLanguagePageClient from "@/components/KoreanLanguagePageClient";

export const metadata: Metadata = {
  title:
    "Welcome to Tuitioned: Online Tutoring Platform for Korean Language Mastery | Tuitioned",
  description:
    "Learn Korean online with qualified Tuitioned tutors. Master Hangul, conversational Korean, and prepare for TOPIK, KLPT, KSLAT, and KAT certification exams.",
};

export default function KoreanLanguagePage() {
  return <KoreanLanguagePageClient />;
}
