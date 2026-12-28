import type { Metadata } from "next";
import LearnFlutePageClient from "@/components/LearnFlutePageClient";

export const metadata: Metadata = {
  title: "Tuitioned: Your Online Destination for Mastering the Flute | Tuitioned",
  description:
    "Live 1-on-1 online Flute lessons at Tuitioned from Beginner posture, note reading, and simple melodies to Intermediate scales/articulation and Advanced vibrato, interpretation, and audition prep.",
};

export default function LearnFlutePage() {
  return <LearnFlutePageClient />;
}
