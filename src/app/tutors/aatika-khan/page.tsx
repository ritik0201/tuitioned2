import type { Metadata } from "next";
import TutorDetailPageClient, {
  type TutorDetailData,
} from "@/components/TutorDetailPageClient";

const AATIKA_KHAN: TutorDetailData = {
  slug: "aatika-khan",
  name: "Aatika Khan",
  role: "Spanish Tutor",
  initials: "AK",
  bio: "I am a friendly and skilled Spanish tutor with over 3 years of teaching experience. I have C1 level in Spanish, showing strong language skills. I give one-on-one lessons that are personalized to each student’s goals—whether you’re learning Spanish for school, travel, work, or just for fun. I make learning easy and enjoyable.",
  subjects: ["Spanish"],
  experience: "3 years",
  education: "C1 level Spanish",
  speaks: ["Spanish", "English", "Hindi"],
  specialization: [
    "School Spanish",
    "Travel & Everyday Conversation",
    "Workplace Spanish",
    "1-on-1 Personalized Lessons",
  ],
  trialHref: "https://tuition-ed.com/book-a-free-trial/?Alka",
  rating: "4.9",
  reviewCountLabel: "Based on 120 reviews",
};

export const metadata: Metadata = {
  title: "Aatika Khan — Spanish Tutor (C1 Level) | Tuitioned",
  description: "Book 1-on-1 personalized Spanish lessons with Aatika Khan, a C1-level Spanish tutor with 3+ years of teaching experience for school, travel, work, and conversational fluency.",
  keywords: ["Aatika Khan", "Spanish Tutor (C1 Level)", "Reviews ⭐ 4.9 (Based on 120 reviews)", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/tutors/aatika-khan",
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
    title: "Aatika Khan — Spanish Tutor (C1 Level) | Tuitioned",
    description: "Book 1-on-1 personalized Spanish lessons with Aatika Khan, a C1-level Spanish tutor with 3+ years of teaching experience for school, travel, work, and conversational fluency.",
    url: "https://tuition-ed.com/tutors/aatika-khan",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Aatika Khan — Spanish Tutor (C1 Level) | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aatika Khan — Spanish Tutor (C1 Level) | Tuitioned",
    description: "Book 1-on-1 personalized Spanish lessons with Aatika Khan, a C1-level Spanish tutor with 3+ years of teaching experience for school, travel, work, and conversational fluency.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Aatika Khan — Spanish Tutor (C1 Level) | Tuitioned",
    "headline": "Aatika Khan",
    "description": "Book 1-on-1 personalized Spanish lessons with Aatika Khan, a C1-level Spanish tutor with 3+ years of teaching experience for school, travel, work, and conversational fluency.",
    "url": "https://tuition-ed.com/tutors/aatika-khan",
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
        "name": "Our Tutors",
        "item": "https://tuition-ed.com/tutors"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Aatika Khan",
        "item": "https://tuition-ed.com/tutors/aatika-khan"
      }
    ]
  }
];

export default function AatikaKhanProfilePage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <TutorDetailPageClient tutor={AATIKA_KHAN} />
    </>
  );
}
