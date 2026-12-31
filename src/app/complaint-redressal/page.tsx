import type { Metadata } from "next";
import ComplaintRedressalPageClient from "@/components/ComplaintRedressalPageClient";

export const metadata: Metadata = {
  title: "Complaint Redressal Policy | Tuitioned",
  description: "Tuitioned Complaint Redressal Policy (Effective Date: 5 March 2024). Learn how to submit a complaint, our 48-hour acknowledgment and 15-business-day resolution process, escalation procedures, and privacy safeguards.",
  keywords: ["Complaint Redressal Policy", "Tuitioned Complaint Redressal Policy", "Scope of the Complaint Redressal Mechanism", "How to Submit a Complaint", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/complaint-redressal",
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
    title: "Complaint Redressal Policy | Tuitioned",
    description: "Tuitioned Complaint Redressal Policy (Effective Date: 5 March 2024). Learn how to submit a complaint, our 48-hour acknowledgment and 15-business-day resolution process, escalation procedures, and privacy safeguards.",
    url: "https://tuition-ed.com/complaint-redressal",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Complaint Redressal Policy | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Complaint Redressal Policy | Tuitioned",
    description: "Tuitioned Complaint Redressal Policy (Effective Date: 5 March 2024). Learn how to submit a complaint, our 48-hour acknowledgment and 15-business-day resolution process, escalation procedures, and privacy safeguards.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Complaint Redressal Policy | Tuitioned",
    "headline": "Tuitioned Complaint Redressal Policy",
    "description": "Tuitioned Complaint Redressal Policy (Effective Date: 5 March 2024). Learn how to submit a complaint, our 48-hour acknowledgment and 15-business-day resolution process, escalation procedures, and privacy safeguards.",
    "url": "https://tuition-ed.com/complaint-redressal",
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
        "name": "Tuitioned Complaint Redressal Policy",
        "item": "https://tuition-ed.com/complaint-redressal"
      }
    ]
  }
];

export default function ComplaintRedressalPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ComplaintRedressalPageClient />
    </>
  );
}
