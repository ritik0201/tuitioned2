import type { Metadata } from "next";
import SchoolTimeCourseClient from "@/components/SchoolTimeCourseClient";

export const metadata: Metadata = {
  title:
    "Discover Accounting with Tuitioned: Online Accounts Tutoring | Tuitioned",
  description:
    "Personalized 1-on-1 online Accounting tutoring across Elementary, Middle School, High School, AP Accounting, College Accounting, Financial Analysis, and SAT Accounting. Claim your free trial today.",
};

export default function LearnAccountsPage() {
  return <SchoolTimeCourseClient courseKey="accounts" />;
}
