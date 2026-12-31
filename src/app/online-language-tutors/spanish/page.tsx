import type { Metadata } from "next";
import SpanishLanguagePageClient from "@/components/SpanishLanguagePageClient";

export const metadata: Metadata = {
  title: "Master Spanish with Tuitioned: Your Passport to Global Opportunities! | Tuitioned",
  description: "Learn Spanish online with qualified Tuitioned tutors. CEFR Beginner, Intermediate & Advanced courses preparing you for DELE, SIELE, and CELU exams. Claim your free trial today.",
  keywords: ["Master Spanish with Tuitioned", "Your Passport to Global Opportunities!", "DELE", "SIELE", "CELU Certification Preparation", "Who We Are & Our Spanish Program", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/online-language-tutors/spanish",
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
    title: "Master Spanish with Tuitioned: Your Passport to Global Opportunities! | Tuitioned",
    description: "Learn Spanish online with qualified Tuitioned tutors. CEFR Beginner, Intermediate & Advanced courses preparing you for DELE, SIELE, and CELU exams. Claim your free trial today.",
    url: "https://tuition-ed.com/online-language-tutors/spanish",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Master Spanish with Tuitioned: Your Passport to Global Opportunities! | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Master Spanish with Tuitioned: Your Passport to Global Opportunities! | Tuitioned",
    description: "Learn Spanish online with qualified Tuitioned tutors. CEFR Beginner, Intermediate & Advanced courses preparing you for DELE, SIELE, and CELU exams. Claim your free trial today.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Master Spanish with Tuitioned: Your Passport to Global Opportunities! | Tuitioned",
    "headline": "Master Spanish with Tuitioned: Your Passport to Global Opportunities!",
    "description": "Learn Spanish online with qualified Tuitioned tutors. CEFR Beginner, Intermediate & Advanced courses preparing you for DELE, SIELE, and CELU exams. Claim your free trial today.",
    "url": "https://tuition-ed.com/online-language-tutors/spanish",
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
        "name": "Language Mastery: Explore Our Diverse Language Courses",
        "item": "https://tuition-ed.com/online-language-tutors"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Master Spanish with Tuitioned: Your Passport to Global Opportunities!",
        "item": "https://tuition-ed.com/online-language-tutors/spanish"
      }
    ]
  }
];

export default function SpanishLanguagePage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <SpanishLanguagePageClient />
    </>
  );
}
