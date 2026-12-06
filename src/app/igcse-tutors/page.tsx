import type { Metadata } from "next";
import IgcseTutorsPageClient from "@/components/IgcseTutorsPageClient";

export const metadata: Metadata = {
  title: "Online IGCSE Tutors — Cambridge CAIE & Edexcel 1-on-1 | Tuitioned",
  description:
    "Expert live 1-on-1 online IGCSE tutors for Cambridge CAIE and Pearson Edexcel across 20+ subjects including Maths (0580/0606), Physics, Chemistry, Biology, English, and Economics. Book a free trial session.",
};

export default function IgcseTutorsPage() {
  return <IgcseTutorsPageClient />;
}
