import type { Metadata } from "next";
import LearnArtificialIntelligencePageClient from "@/components/LearnArtificialIntelligencePageClient";

export const metadata: Metadata = {
  title:
    "Online Artificial Intelligence Coding Tutoring Service by Tuitioned | Tuitioned",
  description:
    "Master Artificial Intelligence online with live 1-on-1 Tuitioned mentors. Cover AI basics, Machine Learning, Deep Learning, Neural Networks, NLP, Computer Vision, RL, and AI Ethics.",
};

export default function LearnArtificialIntelligencePage() {
  return <LearnArtificialIntelligencePageClient />;
}
