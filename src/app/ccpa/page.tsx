import type { Metadata } from "next";
import CcpaPageClient from "@/components/CcpaPageClient";

export const metadata: Metadata = {
  title: "CCPA Privacy Notice for Tuitioned | Tuitioned",
  description: "CCPA Privacy Notice for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024. Understand California consumer privacy rights: Right to Know, Delete, Opt-Out of Sale, and Non-Discrimination.",
  keywords: ["CCPA Privacy Notice for Tuitioned", "Understanding Your Privacy Rights", "Definitions", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/ccpa",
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
    title: "CCPA Privacy Notice for Tuitioned | Tuitioned",
    description: "CCPA Privacy Notice for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024. Understand California consumer privacy rights: Right to Know, Delete, Opt-Out of Sale, and Non-Discrimination.",
    url: "https://tuition-ed.com/ccpa",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "CCPA Privacy Notice for Tuitioned | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CCPA Privacy Notice for Tuitioned | Tuitioned",
    description: "CCPA Privacy Notice for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024. Understand California consumer privacy rights: Right to Know, Delete, Opt-Out of Sale, and Non-Discrimination.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "CCPA Privacy Notice for Tuitioned | Tuitioned",
    "headline": "CCPA Privacy Notice for Tuitioned",
    "description": "CCPA Privacy Notice for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024. Understand California consumer privacy rights: Right to Know, Delete, Opt-Out of Sale, and Non-Discrimination.",
    "url": "https://tuition-ed.com/ccpa",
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
        "name": "CCPA Privacy Notice for Tuitioned",
        "item": "https://tuition-ed.com/ccpa"
      }
    ]
  }
];

export default function CcpaPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <CcpaPageClient />
    </>
  );
}
