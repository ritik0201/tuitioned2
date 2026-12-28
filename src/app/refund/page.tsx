import type { Metadata } from "next";
import RefundPageClient from "@/components/RefundPageClient";

export const metadata: Metadata = {
  title: "Refund Policy | Tuitioned",
  description:
    "Tuitioned Refund Policy (Effective Date: 5 March 2024). Learn about eligibility for refunds, non-refundable circumstances, the 7-day refund request procedure, and refund timelines.",
};

export default function RefundPage() {
  return <RefundPageClient />;
}
