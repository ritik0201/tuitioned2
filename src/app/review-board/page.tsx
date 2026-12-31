import type { Metadata } from "next";
import ReviewBoardPageClient from "@/components/ReviewBoardPageClient";

export const metadata: Metadata = {
  title: "Academic Review Board | Tuitioned",
  description: "Meet Tuitioned's Academic Review Board — educators and STEM specialists reviewing our educational resources and blog articles for accuracy, clarity, and trust.",
  keywords: ["Academic Review Board", "Meet Our Academic Review Board", "Review Board Members", "Our Review Standards", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/review-board",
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
    title: "Academic Review Board | Tuitioned",
    description: "Meet Tuitioned's Academic Review Board — educators and STEM specialists reviewing our educational resources and blog articles for accuracy, clarity, and trust.",
    url: "https://tuition-ed.com/review-board",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Academic Review Board | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Academic Review Board | Tuitioned",
    description: "Meet Tuitioned's Academic Review Board — educators and STEM specialists reviewing our educational resources and blog articles for accuracy, clarity, and trust.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Academic Review Board | Tuitioned",
    "headline": "Meet Our Academic Review Board",
    "description": "Meet Tuitioned's Academic Review Board — educators and STEM specialists reviewing our educational resources and blog articles for accuracy, clarity, and trust.",
    "url": "https://tuition-ed.com/review-board",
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
        "name": "Meet Our Academic Review Board",
        "item": "https://tuition-ed.com/review-board"
      }
    ]
  }
];

export default function ReviewBoardPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ReviewBoardPageClient />
    </>
  );
}
