import type { Metadata } from "next";
import OnlineLanguageTutorsPageClient from "@/components/OnlineLanguageTutorsPageClient";

export const metadata: Metadata = {
  title:
    "Language Mastery: Online Language Courses & Tutors | Tuitioned",
  description:
    "Explore Tuitioned's live 1-on-1 online language courses in English (IELTS & TOEFL), French, German, Japanese, Korean, Spanish, and Hindi. Book a free trial session.",
};

export default function OnlineLanguageTutorsPage() {
  return <OnlineLanguageTutorsPageClient />;
}
