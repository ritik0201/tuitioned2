import type { Metadata } from "next";
import OnlineLanguageTutorsPageClient from "@/components/OnlineLanguageTutorsPageClient";

export const metadata: Metadata = {
  title: "Language Mastery: Online Language Courses & Tutors | Tuitioned",
  description: "Explore Tuitioned's live 1-on-1 online language courses in English (IELTS & TOEFL), French, German, Japanese, Korean, Spanish, and Hindi. Book a free trial session.",
  keywords: ["Language Mastery", "Online Language Courses & Tutors", "Explore Our Diverse Language Courses", "Live 1-on-1 Speaking", "Grammar & Culture Immersion", "Diverse Language Courses", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/online-language-tutors",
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
    title: "Language Mastery: Online Language Courses & Tutors | Tuitioned",
    description: "Explore Tuitioned's live 1-on-1 online language courses in English (IELTS & TOEFL), French, German, Japanese, Korean, Spanish, and Hindi. Book a free trial session.",
    url: "https://tuition-ed.com/online-language-tutors",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Language Mastery: Online Language Courses & Tutors | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Language Mastery: Online Language Courses & Tutors | Tuitioned",
    description: "Explore Tuitioned's live 1-on-1 online language courses in English (IELTS & TOEFL), French, German, Japanese, Korean, Spanish, and Hindi. Book a free trial session.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Language Mastery: Online Language Courses & Tutors | Tuitioned",
    "headline": "Language Mastery: Explore Our Diverse Language Courses",
    "description": "Explore Tuitioned's live 1-on-1 online language courses in English (IELTS & TOEFL), French, German, Japanese, Korean, Spanish, and Hindi. Book a free trial session.",
    "url": "https://tuition-ed.com/online-language-tutors",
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
      }
    ]
  }
];

export default function OnlineLanguageTutorsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <OnlineLanguageTutorsPageClient />
    </>
  );
}
