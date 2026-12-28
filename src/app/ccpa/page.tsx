import type { Metadata } from "next";
import CcpaPageClient from "@/components/CcpaPageClient";

export const metadata: Metadata = {
  title: "CCPA Privacy Notice for Tuitioned | Tuitioned",
  description:
    "CCPA Privacy Notice for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024. Understand California consumer privacy rights: Right to Know, Delete, Opt-Out of Sale, and Non-Discrimination.",
};

export default function CcpaPage() {
  return <CcpaPageClient />;
}
