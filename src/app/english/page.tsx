import type { Metadata } from "next";
import EnglishTutorsPageClient from "@/components/EnglishTutorsPageClient";

export const metadata: Metadata = {
  title:
    "Discover English with Tuitioned: Your Premier Online Tutoring Platform | Tuitioned",
  description:
    "One-to-one online English tutoring from Elementary to AP, College, Literature, Applied & SAT English. Aligned with US, UK, CBSE, ICSE, Cambridge, Australia, Canada, and Gulf curricula.",
};

export default function EnglishTutorsPage() {
  return <EnglishTutorsPageClient />;
}
