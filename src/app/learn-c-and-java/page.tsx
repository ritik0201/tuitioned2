import type { Metadata } from "next";
import CodingServiceCourseClient from "@/components/CodingServiceCourseClient";

export const metadata: Metadata = {
  title:
    "Online C, C++, and Java Tutoring Service by Tuitioned | Tuitioned",
  description:
    "Master C, C++, and Java online with live 1-on-1 Tuitioned mentors. Cover pointers, C++ OOP & STL, Java Collections, Multithreading, and JDBC with free trial classes.",
};

export default function LearnCAndJavaPage() {
  return <CodingServiceCourseClient courseKey="c-and-java" />;
}
