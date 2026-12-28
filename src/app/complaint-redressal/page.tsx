import type { Metadata } from "next";
import ComplaintRedressalPageClient from "@/components/ComplaintRedressalPageClient";

export const metadata: Metadata = {
  title: "Complaint Redressal Policy | Tuitioned",
  description:
    "Tuitioned Complaint Redressal Policy (Effective Date: 5 March 2024). Learn how to submit a complaint, our 48-hour acknowledgment and 15-business-day resolution process, escalation procedures, and privacy safeguards.",
};

export default function ComplaintRedressalPage() {
  return <ComplaintRedressalPageClient />;
}
