import type { Metadata } from "next";
import WebDevelopmentCoursePageClient from "@/components/WebDevelopmentCoursePageClient";

export const metadata: Metadata = {
  title:
    "Advanced Web Development Course at Tuitioned: Ultimate Guide | Tuitioned",
  description:
    "Master full-stack web development online at Tuitioned — HTML & CSS, JavaScript & DOM, React & Vue, Node.js & Express APIs, SQL & MongoDB databases, and Vercel/Netlify/Heroku CI/CD deployment.",
};

export default function WebDevelopmentCoursePage() {
  return <WebDevelopmentCoursePageClient />;
}
