import type { Metadata } from "next";
import LearnAppDevelopmentPageClient from "@/components/LearnAppDevelopmentPageClient";

export const metadata: Metadata = {
  title: "Explore the Advantages of Enrolling in an App Development Course | Tuitioned",
  description: "Master web and mobile app development online at Tuitioned. Explore top career roles, entrepreneurial opportunities, game dev, freelancing flexibility, and global developer demand.",
  keywords: ["Explore the Advantages of Enrolling in an App Development Course", "Explore the Advantages of an App Development Course", "iOS", "Android", "Cross-Platform", "Full-Stack Web Apps", "1. Diverse Job Opportunities", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/learn-app-development",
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
    title: "Explore the Advantages of Enrolling in an App Development Course | Tuitioned",
    description: "Master web and mobile app development online at Tuitioned. Explore top career roles, entrepreneurial opportunities, game dev, freelancing flexibility, and global developer demand.",
    url: "https://tuition-ed.com/learn-app-development",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Explore the Advantages of Enrolling in an App Development Course | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Explore the Advantages of Enrolling in an App Development Course | Tuitioned",
    description: "Master web and mobile app development online at Tuitioned. Explore top career roles, entrepreneurial opportunities, game dev, freelancing flexibility, and global developer demand.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Explore the Advantages of Enrolling in an App Development Course | Tuitioned",
    "headline": "Explore the Advantages of an App Development Course",
    "description": "Master web and mobile app development online at Tuitioned. Explore top career roles, entrepreneurial opportunities, game dev, freelancing flexibility, and global developer demand.",
    "url": "https://tuition-ed.com/learn-app-development",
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
        "name": "Explore the Advantages of an App Development Course",
        "item": "https://tuition-ed.com/learn-app-development"
      }
    ]
  }
];

export default function LearnAppDevelopmentPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <LearnAppDevelopmentPageClient />
    </>
  );
}
