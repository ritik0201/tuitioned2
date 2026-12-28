import type { Metadata } from "next";
import CodingServiceCourseClient from "@/components/CodingServiceCourseClient";

export const metadata: Metadata = {
  title: "Online CSS Tutoring Service by Tuitioned | Tuitioned",
  description:
    "Master CSS online with live 1-on-1 Tuitioned tutors. Learn selectors, Flexbox, Grid, responsive media queries, transitions, animations, and hands-on web projects.",
};

export default function CssCoursePage() {
  return <CodingServiceCourseClient courseKey="css" />;
}
