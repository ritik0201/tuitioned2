import type { Metadata } from "next";
import SpanishLanguagePageClient from "@/components/SpanishLanguagePageClient";

export const metadata: Metadata = {
  title:
    "Master Spanish with Tuitioned: Your Passport to Global Opportunities! | Tuitioned",
  description:
    "Learn Spanish online with qualified Tuitioned tutors. CEFR Beginner, Intermediate & Advanced courses preparing you for DELE, SIELE, and CELU exams. Claim your free trial today.",
};

export default function SpanishLanguagePage() {
  return <SpanishLanguagePageClient />;
}
