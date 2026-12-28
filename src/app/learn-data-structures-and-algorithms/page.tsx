import type { Metadata } from "next";
import LearnDsaPageClient from "@/components/LearnDsaPageClient";

export const metadata: Metadata = {
  title:
    "Benefits of Choosing a Data Structures and Algorithms (DSA) Course | Tuitioned",
  description:
    "Master Data Structures and Algorithms online with Tuitioned — optimize time & space complexity (Big O), ace product-based coding interviews, and accelerate full-stack development.",
};

export default function LearnDsaPage() {
  return <LearnDsaPageClient />;
}
