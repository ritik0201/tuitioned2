import type { Metadata } from "next";
import MathTutorsPageClient from "@/components/MathTutorsPageClient";

export const metadata: Metadata = {
  title:
    "Online Math Tutor — 1-to-1 K-12 Math Tutoring for US Students | Tuitioned",
  description:
    "Connect with a dedicated 1-to-1 online math tutor for Elementary, Middle, and High School students. US Common Core & TEKS aligned live sessions via Zoom and Google Meet ($20–$30/hr).",
};

export default function MathTutorsPage() {
  return <MathTutorsPageClient />;
}
