import type { Metadata } from "next";
import IeltsToeflPageClient from "@/components/IeltsToeflPageClient";

export const metadata: Metadata = {
  title: "Tuitioned: Personalized Online English (IELTS & TOEFL) Tutoring | Tuitioned",
  description: "Prepare for IELTS & TOEFL online with qualified Tuitioned tutors. Master Listening, Reading, Writing, and Speaking with AI speech practice, mock exams, instant scoring, and personalized study plans.",
  keywords: ["Tuitioned", "Personalized Online English (IELTS & TOEFL) Tutoring", "Personalized Online IELTS & TOEFL Success", "Listening", "Reading", "Writing", "AI-Powered Speaking", "Built for Target Score Breakthroughs"],
  alternates: {
    canonical: "https://tuition-ed.com/online-language-tutors/ielts-toefl",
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
    title: "Tuitioned: Personalized Online English (IELTS & TOEFL) Tutoring | Tuitioned",
    description: "Prepare for IELTS & TOEFL online with qualified Tuitioned tutors. Master Listening, Reading, Writing, and Speaking with AI speech practice, mock exams, instant scoring, and personalized study plans.",
    url: "https://tuition-ed.com/online-language-tutors/ielts-toefl",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Tuitioned: Personalized Online English (IELTS & TOEFL) Tutoring | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tuitioned: Personalized Online English (IELTS & TOEFL) Tutoring | Tuitioned",
    description: "Prepare for IELTS & TOEFL online with qualified Tuitioned tutors. Master Listening, Reading, Writing, and Speaking with AI speech practice, mock exams, instant scoring, and personalized study plans.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Tuitioned: Personalized Online English (IELTS & TOEFL) Tutoring | Tuitioned",
    "headline": "Tuitioned: Personalized Online IELTS & TOEFL Success",
    "description": "Prepare for IELTS & TOEFL online with qualified Tuitioned tutors. Master Listening, Reading, Writing, and Speaking with AI speech practice, mock exams, instant scoring, and personalized study plans.",
    "url": "https://tuition-ed.com/online-language-tutors/ielts-toefl",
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
        "name": "Tuitioned: Personalized Online IELTS & TOEFL Success",
        "item": "https://tuition-ed.com/online-language-tutors/ielts-toefl"
      }
    ]
  }
];

export default function IeltsToeflPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <IeltsToeflPageClient />
    </>
  );
}
