import type { Metadata } from "next";
import CodingServiceCourseClient from "@/components/CodingServiceCourseClient";

export const metadata: Metadata = {
  title: "Online Python Basics Tutoring Service by Tuitioned | Tuitioned",
  description:
    "Start learning Python from scratch with live 1-on-1 Tuitioned tutors. Master variables, loops, functions, data structures, file I/O, and error handling with a 7-day free trial.",
};

export default function PythonBasicCoursePage() {
  return <CodingServiceCourseClient courseKey="python-basic" />;
}
