import type { Metadata } from "next";
import SchoolTimeCourseClient from "@/components/SchoolTimeCourseClient";

export const metadata: Metadata = {
  title:
    "Discover Economics with Tuitioned: Online Tutoring Platform | Tuitioned",
  description:
    "Personalized 1-on-1 online Economics tutoring across Elementary, Middle School, High School, AP Economics, College, Behavioral Economics, Game Theory, Econometrics, and SAT prep.",
};

export default function LearnEconomicsPage() {
  return <SchoolTimeCourseClient courseKey="economics" />;
}
