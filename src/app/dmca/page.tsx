import type { Metadata } from "next";
import DmcaPageClient from "@/components/DmcaPageClient";

export const metadata: Metadata = {
  title: "DMCA Policy for Tuitioned (tuition-ed.com) | Tuitioned",
  description: "DMCA Policy for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024. Content ownership, watermarking and safeguards, DMCA takedown notice requirements, and copyright compliance.",
  keywords: ["DMCA Policy for Tuitioned (tuition-ed.com)", "Our Commitment to Protecting Intellectual Property", "Understanding Content Ownership on Tuitioned", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/dmca",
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
    title: "DMCA Policy for Tuitioned (tuition-ed.com) | Tuitioned",
    description: "DMCA Policy for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024. Content ownership, watermarking and safeguards, DMCA takedown notice requirements, and copyright compliance.",
    url: "https://tuition-ed.com/dmca",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "DMCA Policy for Tuitioned (tuition-ed.com) | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DMCA Policy for Tuitioned (tuition-ed.com) | Tuitioned",
    description: "DMCA Policy for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024. Content ownership, watermarking and safeguards, DMCA takedown notice requirements, and copyright compliance.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "DMCA Policy for Tuitioned (tuition-ed.com) | Tuitioned",
    "headline": "DMCA Policy for Tuitioned (tuition-ed.com)",
    "description": "DMCA Policy for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024. Content ownership, watermarking and safeguards, DMCA takedown notice requirements, and copyright compliance.",
    "url": "https://tuition-ed.com/dmca",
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
        "name": "DMCA Policy for Tuitioned (tuition-ed.com)",
        "item": "https://tuition-ed.com/dmca"
      }
    ]
  }
];

export default function DmcaPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <DmcaPageClient />
    </>
  );
}
