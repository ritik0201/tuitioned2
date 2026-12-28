import type { Metadata } from "next";
import LearnDrumsPageClient from "@/components/LearnDrumsPageClient";

export const metadata: Metadata = {
  title: "Tuitioned: Your Gateway to Mastering the Drums Online | Tuitioned",
  description:
    "Live 1-on-1 online drum lessons at Tuitioned from Beginner beats and fills to Intermediate flams/rolls and Advanced performance training. Claim your free trial class today.",
};

export default function LearnDrumsPage() {
  return <LearnDrumsPageClient />;
}
