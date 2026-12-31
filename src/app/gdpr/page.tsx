import type { Metadata } from "next";
import GdprPageClient from "@/components/GdprPageClient";

export const metadata: Metadata = {
  title: "GDPR Notice | Tuitioned",
  description: "GDPR Notice for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024, Last Updated: 26 March 2026. Learn our lawful bases for processing, international safeguards, and GDPR / UK GDPR data rights.",
  keywords: ["GDPR Notice", "GDPR Compliance", "UK GDPR", "Tuitioned Privacy", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/gdpr",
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
    title: "GDPR Notice | Tuitioned",
    description: "GDPR Notice for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024, Last Updated: 26 March 2026. Learn our lawful bases for processing, international safeguards, and GDPR / UK GDPR data rights.",
    url: "https://tuition-ed.com/gdpr",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "GDPR Notice | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GDPR Notice | Tuitioned",
    description: "GDPR Notice for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024, Last Updated: 26 March 2026. Learn our lawful bases for processing, international safeguards, and GDPR / UK GDPR data rights.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "GDPR Notice | Tuitioned",
    "headline": "GDPR Notice",
    "description": "GDPR Notice for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024, Last Updated: 26 March 2026. Learn our lawful bases for processing, international safeguards, and GDPR / UK GDPR data rights.",
    "url": "https://tuition-ed.com/gdpr",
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
        "name": "GDPR Notice",
        "item": "https://tuition-ed.com/gdpr"
      }
    ]
  }
];

export default function GdprPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <GdprPageClient />
    </>
  );
}
