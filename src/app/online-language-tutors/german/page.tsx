import type { Metadata } from "next";
import GermanLanguagePageClient from "@/components/GermanLanguagePageClient";

export const metadata: Metadata = {
  title: "Tuitioned: Your Online German Language Tutoring Platform | Tuitioned",
  description: "Learn German online with qualified Tuitioned tutors. CEFR-aligned A1 to C2 courses preparing you for Goethe-Zertifikat, TestDaF, ÖSD, telc, DSD, and DTZ exams. Claim your free trial today.",
  keywords: ["Tuitioned", "Your Online German Language Tutoring Platform", "Goethe-Zertifikat", "TestDaF", "ÖSD", "telc Exam Prep", "Our Commitment to Excellence"],
  alternates: {
    canonical: "https://tuition-ed.com/online-language-tutors/german",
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
    title: "Tuitioned: Your Online German Language Tutoring Platform | Tuitioned",
    description: "Learn German online with qualified Tuitioned tutors. CEFR-aligned A1 to C2 courses preparing you for Goethe-Zertifikat, TestDaF, ÖSD, telc, DSD, and DTZ exams. Claim your free trial today.",
    url: "https://tuition-ed.com/online-language-tutors/german",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Tuitioned: Your Online German Language Tutoring Platform | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tuitioned: Your Online German Language Tutoring Platform | Tuitioned",
    description: "Learn German online with qualified Tuitioned tutors. CEFR-aligned A1 to C2 courses preparing you for Goethe-Zertifikat, TestDaF, ÖSD, telc, DSD, and DTZ exams. Claim your free trial today.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Tuitioned: Your Online German Language Tutoring Platform | Tuitioned",
    "headline": "Tuitioned: Your Online German Language Tutoring Platform",
    "description": "Learn German online with qualified Tuitioned tutors. CEFR-aligned A1 to C2 courses preparing you for Goethe-Zertifikat, TestDaF, ÖSD, telc, DSD, and DTZ exams. Claim your free trial today.",
    "url": "https://tuition-ed.com/online-language-tutors/german",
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
        "name": "Tuitioned: Your Online German Language Tutoring Platform",
        "item": "https://tuition-ed.com/online-language-tutors/german"
      }
    ]
  }
];

export default function GermanLanguagePage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <GermanLanguagePageClient />
    </>
  );
}
