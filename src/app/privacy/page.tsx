import type { Metadata } from "next";
import PrivacyPageClient from "@/components/PrivacyPageClient";

export const metadata: Metadata = {
  title: "Privacy Policy | Tuitioned",
  description: "Privacy Policy for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024, Last Updated: 26 March 2026. Learn how we collect, use, protect, and store personal data.",
  keywords: ["Privacy Policy", "Privacy Policy for Tuitioned", "Who We Are", "Scope of This Policy", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/privacy",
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
    title: "Privacy Policy | Tuitioned",
    description: "Privacy Policy for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024, Last Updated: 26 March 2026. Learn how we collect, use, protect, and store personal data.",
    url: "https://tuition-ed.com/privacy",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Privacy Policy | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Tuitioned",
    description: "Privacy Policy for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024, Last Updated: 26 March 2026. Learn how we collect, use, protect, and store personal data.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Privacy Policy | Tuitioned",
    "headline": "Privacy Policy for Tuitioned",
    "description": "Privacy Policy for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024, Last Updated: 26 March 2026. Learn how we collect, use, protect, and store personal data.",
    "url": "https://tuition-ed.com/privacy",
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
        "name": "Privacy Policy for Tuitioned",
        "item": "https://tuition-ed.com/privacy"
      }
    ]
  }
];

export default function PrivacyPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <PrivacyPageClient />
    </>
  );
}
