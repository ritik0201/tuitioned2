import type { Metadata } from "next";
import FrenchLanguagePageClient from "@/components/FrenchLanguagePageClient";

export const metadata: Metadata = {
  title: "Master French with Tuitioned — Live 1-on-1 Online French Classes | Tuitioned",
  description: "Learn French online with qualified Tuitioned tutors. CEFR-aligned Beginner, Intermediate & Advanced courses preparing you for TCF, TEF, DELF, and DALF exams. Claim your free trial today.",
  keywords: ["Master French with Tuitioned", "Live 1-on-1 Online French Classes", "Your Passport to Global Opportunities!", "Speaking", "Reading", "Writing & Listening Mastery", "Who We Are & Our French Program", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/online-language-tutors/french",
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
    title: "Master French with Tuitioned — Live 1-on-1 Online French Classes | Tuitioned",
    description: "Learn French online with qualified Tuitioned tutors. CEFR-aligned Beginner, Intermediate & Advanced courses preparing you for TCF, TEF, DELF, and DALF exams. Claim your free trial today.",
    url: "https://tuition-ed.com/online-language-tutors/french",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Master French with Tuitioned — Live 1-on-1 Online French Classes | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Master French with Tuitioned — Live 1-on-1 Online French Classes | Tuitioned",
    description: "Learn French online with qualified Tuitioned tutors. CEFR-aligned Beginner, Intermediate & Advanced courses preparing you for TCF, TEF, DELF, and DALF exams. Claim your free trial today.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Master French with Tuitioned — Live 1-on-1 Online French Classes | Tuitioned",
    "headline": "Master French with Tuitioned: Your Passport to Global Opportunities!",
    "description": "Learn French online with qualified Tuitioned tutors. CEFR-aligned Beginner, Intermediate & Advanced courses preparing you for TCF, TEF, DELF, and DALF exams. Claim your free trial today.",
    "url": "https://tuition-ed.com/online-language-tutors/french",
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
        "name": "Master French with Tuitioned: Your Passport to Global Opportunities!",
        "item": "https://tuition-ed.com/online-language-tutors/french"
      }
    ]
  }
];

export default function FrenchLanguagePage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <FrenchLanguagePageClient />
    </>
  );
}
