import type { Metadata } from "next";
import EnglishTutorsPageClient from "@/components/EnglishTutorsPageClient";

export const metadata: Metadata = {
  title: "Discover English with Tuitioned: Your Premier Online Tutoring Platform | Tuitioned",
  description: "One-to-one online English tutoring from Elementary to AP, College, Literature, Applied & SAT English. Aligned with US, UK, CBSE, ICSE, Cambridge, Australia, Canada, and Gulf curricula.",
  keywords: ["Discover English with Tuitioned", "Your Premier Online Tutoring Platform", "1-to-1 English Tutoring for Every Proficiency Level", "Accessible", "Engaging & Enjoyable English", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/english",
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
    title: "Discover English with Tuitioned: Your Premier Online Tutoring Platform | Tuitioned",
    description: "One-to-one online English tutoring from Elementary to AP, College, Literature, Applied & SAT English. Aligned with US, UK, CBSE, ICSE, Cambridge, Australia, Canada, and Gulf curricula.",
    url: "https://tuition-ed.com/english",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Discover English with Tuitioned: Your Premier Online Tutoring Platform | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Discover English with Tuitioned: Your Premier Online Tutoring Platform | Tuitioned",
    description: "One-to-one online English tutoring from Elementary to AP, College, Literature, Applied & SAT English. Aligned with US, UK, CBSE, ICSE, Cambridge, Australia, Canada, and Gulf curricula.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Discover English with Tuitioned: Your Premier Online Tutoring Platform | Tuitioned",
    "headline": "Discover English with Tuitioned: Your Premier Online Tutoring Platform",
    "description": "One-to-one online English tutoring from Elementary to AP, College, Literature, Applied & SAT English. Aligned with US, UK, CBSE, ICSE, Cambridge, Australia, Canada, and Gulf curricula.",
    "url": "https://tuition-ed.com/english",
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
        "name": "Discover English with Tuitioned: Your Premier Online Tutoring Platform",
        "item": "https://tuition-ed.com/english"
      }
    ]
  }
];

export default function EnglishTutorsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <EnglishTutorsPageClient />
    </>
  );
}
