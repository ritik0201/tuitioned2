import type { Metadata } from "next";
import DmcaPageClient from "@/components/DmcaPageClient";

export const metadata: Metadata = {
  title: "DMCA Policy for Tuitioned (tuition-ed.com) | Tuitioned",
  description:
    "DMCA Policy for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024. Content ownership, watermarking and safeguards, DMCA takedown notice requirements, and copyright compliance.",
};

export default function DmcaPage() {
  return <DmcaPageClient />;
}
