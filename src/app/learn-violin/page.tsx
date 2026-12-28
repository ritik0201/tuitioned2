import type { Metadata } from "next";
import LearnViolinPageClient from "@/components/LearnViolinPageClient";

export const metadata: Metadata = {
  title: "Tuitioned: Master the Art of Violin from Anywhere | Tuitioned",
  description:
    "Live 1-on-1 online violin tutoring with qualified music-degree violinists at Tuitioned. Beginner bowing & simple tunes to intermediate styles, improvisation, and exam prep. Claim a free trial.",
};

export default function LearnViolinPage() {
  return <LearnViolinPageClient />;
}
