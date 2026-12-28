import type { Metadata } from "next";
import LearnMachineLearningPageClient from "@/components/LearnMachineLearningPageClient";

export const metadata: Metadata = {
  title:
    "Enroll in AI and Machine Learning Courses: Explore Benefits | Tuitioned",
  description:
    "Learn Python, TensorFlow, predictive modeling, NLP, Neural Networks, and AI Ethics with live 1-on-1 Tuitioned mentors. Explore top AI & ML career benefits and claim a free trial.",
};

export default function LearnMachineLearningPage() {
  return <LearnMachineLearningPageClient />;
}
