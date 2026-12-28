import type { Metadata } from "next";
import ReviewsPageClient from "@/components/ReviewsPageClient";

export const metadata: Metadata = {
  title: "Tuitioned Reviews — Parent Testimonials & Student Feedback | Tuitioned",
  description:
    "Read verified Trustindex reviews and parent testimonials for Tuitioned live 1-on-1 K-12 online tutoring across the US, UK, Canada, Australia, and UAE.",
};

export default function ReviewsPage() {
  return <ReviewsPageClient />;
}
