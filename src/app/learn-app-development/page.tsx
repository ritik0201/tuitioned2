import type { Metadata } from "next";
import LearnAppDevelopmentPageClient from "@/components/LearnAppDevelopmentPageClient";

export const metadata: Metadata = {
  title:
    "Explore the Advantages of Enrolling in an App Development Course | Tuitioned",
  description:
    "Master web and mobile app development online at Tuitioned. Explore top career roles, entrepreneurial opportunities, game dev, freelancing flexibility, and global developer demand.",
};

export default function LearnAppDevelopmentPage() {
  return <LearnAppDevelopmentPageClient />;
}
