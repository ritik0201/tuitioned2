import type { Metadata } from "next";
import FrenchLanguagePageClient from "@/components/FrenchLanguagePageClient";

export const metadata: Metadata = {
  title:
    "Master French with Tuitioned — Live 1-on-1 Online French Classes | Tuitioned",
  description:
    "Learn French online with qualified Tuitioned tutors. CEFR-aligned Beginner, Intermediate & Advanced courses preparing you for TCF, TEF, DELF, and DALF exams. Claim your free trial today.",
};

export default function FrenchLanguagePage() {
  return <FrenchLanguagePageClient />;
}
