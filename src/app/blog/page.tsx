import type { Metadata } from "next";
import BlogPageClient from "@/components/BlogPageClient";

export const metadata: Metadata = {
  title: "Blog — Articles, Study Guides & Parent Resources | Tuitioned",
  description:
    "Explore Tuitioned's latest K-12 math, NAPLAN, IGCSE, coding, and online summer camp articles reviewed by our educators.",
};

export default function BlogPage() {
  return <BlogPageClient />;
}
