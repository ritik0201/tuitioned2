import type { Metadata } from "next";
import ContactUsPageClient from "@/components/ContactUsPageClient";

export const metadata: Metadata = {
  title: "Contact Us | Tuitioned",
  description:
    "Let's talk: drop us a line at Tuitioned. Reach our India office (Dwarka, Delhi) or US office (1178 Broadway, New York, NY 10001) at contact@tuition-ed.com or +91 9211493190.",
};

export default function ContactUsPage() {
  return <ContactUsPageClient />;
}
