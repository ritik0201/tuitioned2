import type { Metadata } from "next";
import CodingServiceCourseClient from "@/components/CodingServiceCourseClient";

export const metadata: Metadata = {
  title: "Online HTML 5 Tutoring Service by Tuitioned | Tuitioned",
  description:
    "Learn HTML 5 online with live 1-on-1 Tuitioned tutors. Master syntax, document structure, forms, semantic tags, multimedia, and HTML5 APIs with hands-on projects.",
};

export default function HtmlCoursePage() {
  return <CodingServiceCourseClient courseKey="html" />;
}
