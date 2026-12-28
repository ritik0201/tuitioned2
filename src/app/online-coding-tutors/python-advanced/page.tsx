import type { Metadata } from "next";
import PythonAdvancedPageClient from "@/components/PythonAdvancedPageClient";

export const metadata: Metadata = {
  title:
    "10 Benefits of Enrolling in a Python Language Online Course | Tuitioned",
  description:
    "Master Python Basics & Advanced with Tuitioned — covering OOP, decorators, generators, context managers, heaps/queues, and debugging in live 1-on-1 classes.",
};

export default function PythonAdvancedCoursePage() {
  return <PythonAdvancedPageClient />;
}
