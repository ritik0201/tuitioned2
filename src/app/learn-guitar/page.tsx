import type { Metadata } from "next";
import LearnGuitarPageClient from "@/components/LearnGuitarPageClient";

export const metadata: Metadata = {
  title:
    "Strum Your Way to Success with Tuitioned: Online Guitar Tutoring | Tuitioned",
  description:
    "Live 1-on-1 online Guitar tutoring from Beginner chords & strumming to Intermediate fingerpicking/tabs, Advanced improvisation, and Blues, Jazz & Rock styles. Claim your free trial class.",
};

export default function LearnGuitarPage() {
  return <LearnGuitarPageClient />;
}
