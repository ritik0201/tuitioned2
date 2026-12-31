import type { Metadata } from "next";
import KoreanLanguagePageClient from "@/components/KoreanLanguagePageClient";

export const metadata: Metadata = {
  title: "Welcome to Tuitioned: Online Tutoring Platform for Korean Language Mastery | Tuitioned",
  description: "Learn Korean online with qualified Tuitioned tutors. Master Hangul, conversational Korean, and prepare for TOPIK, KLPT, KSLAT, and KAT certification exams.",
  keywords: ["Welcome to Tuitioned", "Online Tutoring Platform for Korean Language Mastery", "Online Korean Language Mastery", "TOPIK", "KLPT", "KSLAT", "KAT Exam Preparation", "Discover the Tuitioned Difference", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/online-language-tutors/korean",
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
    title: "Welcome to Tuitioned: Online Tutoring Platform for Korean Language Mastery | Tuitioned",
    description: "Learn Korean online with qualified Tuitioned tutors. Master Hangul, conversational Korean, and prepare for TOPIK, KLPT, KSLAT, and KAT certification exams.",
    url: "https://tuition-ed.com/online-language-tutors/korean",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Welcome to Tuitioned: Online Tutoring Platform for Korean Language Mastery | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Welcome to Tuitioned: Online Tutoring Platform for Korean Language Mastery | Tuitioned",
    description: "Learn Korean online with qualified Tuitioned tutors. Master Hangul, conversational Korean, and prepare for TOPIK, KLPT, KSLAT, and KAT certification exams.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Welcome to Tuitioned: Online Tutoring Platform for Korean Language Mastery | Tuitioned",
    "headline": "Welcome to Tuitioned: Online Korean Language Mastery",
    "description": "Learn Korean online with qualified Tuitioned tutors. Master Hangul, conversational Korean, and prepare for TOPIK, KLPT, KSLAT, and KAT certification exams.",
    "url": "https://tuition-ed.com/online-language-tutors/korean",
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
        "name": "Welcome to Tuitioned: Online Korean Language Mastery",
        "item": "https://tuition-ed.com/online-language-tutors/korean"
      }
    ]
  }
];

export default function KoreanLanguagePage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <KoreanLanguagePageClient />
    </>
  );
}
