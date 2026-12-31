import type { Metadata } from "next";
import LearnGuitarPageClient from "@/components/LearnGuitarPageClient";

export const metadata: Metadata = {
  title: "Strum Your Way to Success with Tuitioned: Online Guitar Tutoring | Tuitioned",
  description: "Live 1-on-1 online Guitar tutoring from Beginner chords & strumming to Intermediate fingerpicking/tabs, Advanced improvisation, and Blues, Jazz & Rock styles. Claim your free trial class.",
  keywords: ["Strum Your Way to Success with Tuitioned", "Online Guitar Tutoring", "Strum Your Way to Success", "Chords", "Strumming", "Fingerpicking", "Tabs", "Blues", "Jazz & Rock", "Flexibility"],
  alternates: {
    canonical: "https://tuition-ed.com/learn-guitar",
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
    title: "Strum Your Way to Success with Tuitioned: Online Guitar Tutoring | Tuitioned",
    description: "Live 1-on-1 online Guitar tutoring from Beginner chords & strumming to Intermediate fingerpicking/tabs, Advanced improvisation, and Blues, Jazz & Rock styles. Claim your free trial class.",
    url: "https://tuition-ed.com/learn-guitar",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Strum Your Way to Success with Tuitioned: Online Guitar Tutoring | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Strum Your Way to Success with Tuitioned: Online Guitar Tutoring | Tuitioned",
    description: "Live 1-on-1 online Guitar tutoring from Beginner chords & strumming to Intermediate fingerpicking/tabs, Advanced improvisation, and Blues, Jazz & Rock styles. Claim your free trial class.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Strum Your Way to Success with Tuitioned: Online Guitar Tutoring | Tuitioned",
    "headline": "Strum Your Way to Success: Online Guitar Tutoring",
    "description": "Live 1-on-1 online Guitar tutoring from Beginner chords & strumming to Intermediate fingerpicking/tabs, Advanced improvisation, and Blues, Jazz & Rock styles. Claim your free trial class.",
    "url": "https://tuition-ed.com/learn-guitar",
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
        "name": "Strum Your Way to Success: Online Guitar Tutoring",
        "item": "https://tuition-ed.com/learn-guitar"
      }
    ]
  }
];

export default function LearnGuitarPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <LearnGuitarPageClient />
    </>
  );
}
