import type { Metadata } from "next";
import PrivacyPageClient from "@/components/PrivacyPageClient";

export const metadata: Metadata = {
  title: "Privacy Policy | Tuitioned",
  description:
    "Privacy Policy for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024, Last Updated: 26 March 2026. Learn how we collect, use, protect, and store personal data.",
};

export default function PrivacyPage() {
  return <PrivacyPageClient />;
}
