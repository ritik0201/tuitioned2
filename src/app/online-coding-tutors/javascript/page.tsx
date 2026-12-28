import type { Metadata } from "next";
import JavascriptCoursePageClient from "@/components/JavascriptCoursePageClient";

export const metadata: Metadata = {
  title: "Why Do You Enrol in a JavaScript Course: Top Reasons | Tuitioned",
  description:
    "Discover why learning JavaScript online with Tuitioned opens doors across front-end web, Node.js, React Native mobile apps, Electron desktop apps, and full-stack careers.",
};

export default function JavascriptCoursePage() {
  return <JavascriptCoursePageClient />;
}
