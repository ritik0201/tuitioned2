import type { Metadata } from "next";
import TermsPageClient from "@/components/TermsPageClient";

export const metadata: Metadata = {
  title: "Terms of Service | Tuitioned",
  description:
    "Terms of Service for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024, Last Updated: 26 March 2026. Review eligibility, trial lessons, fees, 24-hour cancellation, refunds, and governing law.",
};

export default function TermsPage() {
  return <TermsPageClient />;
}
