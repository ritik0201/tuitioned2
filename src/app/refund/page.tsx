import type { Metadata } from "next";
import RefundPageClient from "@/components/RefundPageClient";

export const metadata: Metadata = {
  title: "Refund Policy | Tuitioned",
  description: "Tuitioned Refund Policy (Effective Date: 5 March 2024). Learn about eligibility for refunds, non-refundable circumstances, the 7-day refund request procedure, and refund timelines.",
  keywords: ["Refund Policy", "Tuitioned Refund Policy", "Purpose", "Scope", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/refund",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-video-preview": -1,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    title: "Refund Policy | Tuitioned",
    description: "Tuitioned Refund Policy (Effective Date: 5 March 2024). Learn about eligibility for refunds, non-refundable circumstances, the 7-day refund request procedure, and refund timelines.",
    url: "https://tuition-ed.com/refund",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Refund Policy | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Refund Policy | Tuitioned",
    description: "Tuitioned Refund Policy (Effective Date: 5 March 2024). Learn about eligibility for refunds, non-refundable circumstances, the 7-day refund request procedure, and refund timelines.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Refund Policy | Tuitioned",
    "headline": "Tuitioned Refund Policy",
    "description": "Tuitioned Refund Policy (Effective Date: 5 March 2024). Learn about eligibility for refunds, non-refundable circumstances, the 7-day refund request procedure, and refund timelines.",
    "url": "https://tuition-ed.com/refund",
    "inLanguage": "en-US",
    "isPartOf": {
      "@type": "WebSite",
      "name": "Tuitioned",
      "url": "https://tuition-ed.com/"
    },
    "about": {
      "@type": "EducationalOrganization",
      "name": "Tuitioned",
      "url": "https://tuition-ed.com/"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://tuition-ed.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Tuitioned Refund Policy",
        "item": "https://tuition-ed.com/refund"
      }
    ]
  }
];

export default function RefundPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <RefundPageClient />
    </>
  );
}
