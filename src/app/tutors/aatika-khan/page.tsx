import type { Metadata } from "next";
import TutorDetailPageClient, {
  type TutorDetailData,
} from "@/components/TutorDetailPageClient";

const AATIKA_KHAN: TutorDetailData = {
  slug: "aatika-khan",
  name: "Aatika Khan",
  role: "Spanish Tutor",
  initials: "AK",
  bio: "I am a friendly and skilled Spanish tutor with over 3 years of teaching experience. I have C1 level in Spanish, showing strong language skills. I give one-on-one lessons that are personalized to each student’s goals—whether you’re learning Spanish for school, travel, work, or just for fun. I make learning easy and enjoyable.",
  subjects: ["Spanish"],
  experience: "3 years",
  education: "C1 level Spanish",
  speaks: ["Spanish", "English", "Hindi"],
  specialization: [
    "School Spanish",
    "Travel & Everyday Conversation",
    "Workplace Spanish",
    "1-on-1 Personalized Lessons",
  ],
  trialHref: "https://tuition-ed.com/book-a-free-trial/?Alka",
  rating: "4.9",
  reviewCountLabel: "Based on 120 reviews",
};

export const metadata: Metadata = {
  title: "Aatika Khan — Spanish Tutor (C1 Level) | Tuitioned",
  description:
    "Book 1-on-1 personalized Spanish lessons with Aatika Khan, a C1-level Spanish tutor with 3+ years of teaching experience for school, travel, work, and conversational fluency.",
};

export default function AatikaKhanProfilePage() {
  return <TutorDetailPageClient tutor={AATIKA_KHAN} />;
}
