import type { Metadata } from "next";
import LearnKeyboardPageClient from "@/components/LearnKeyboardPageClient";

export const metadata: Metadata = {
  title:
    "Mastering the Keyboard with Tuitioned: Online Music Education | Tuitioned",
  description:
    "Live 1-on-1 online Keyboard tutoring for Kids, Teens, and Adults. Explore Classical (Bach, Mozart, Beethoven, Chopin), Jazz improvisation, Pop play-by-ear, and sight-reading courses.",
};

export default function LearnKeyboardPage() {
  return <LearnKeyboardPageClient />;
}
