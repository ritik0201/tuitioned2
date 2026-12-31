import type { Metadata } from "next";
import Grade2TutorsPageClient from "@/components/Grade2TutorsPageClient";

export const metadata: Metadata = {
  title: "Online Tutoring for Grade 2 — Math, English, Writing, Science & Homework | Tuitioned",
  description: "Live 1-on-1 online tutoring for Grade 2 students (ages 7–8) aligned with Common Core and US state standards. Math, Reading Fluency, Writing, Science, and Homework Help with weekly updates.",
  keywords: ["Online Tutoring for Grade 2", "Math", "English", "Writing", "Science & Homework", "Why Choose Tuitioned", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/k-12-tutoring/grade-2",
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
    title: "Online Tutoring for Grade 2 — Math, English, Writing, Science & Homework | Tuitioned",
    description: "Live 1-on-1 online tutoring for Grade 2 students (ages 7–8) aligned with Common Core and US state standards. Math, Reading Fluency, Writing, Science, and Homework Help with weekly updates.",
    url: "https://tuition-ed.com/k-12-tutoring/grade-2",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Online Tutoring for Grade 2 — Math, English, Writing, Science & Homework | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Tutoring for Grade 2 — Math, English, Writing, Science & Homework | Tuitioned",
    description: "Live 1-on-1 online tutoring for Grade 2 students (ages 7–8) aligned with Common Core and US state standards. Math, Reading Fluency, Writing, Science, and Homework Help with weekly updates.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Online Tutoring for Grade 2 — Math, English, Writing, Science & Homework | Tuitioned",
    "headline": "Online Tutoring for Grade 2",
    "description": "Live 1-on-1 online tutoring for Grade 2 students (ages 7–8) aligned with Common Core and US state standards. Math, Reading Fluency, Writing, Science, and Homework Help with weekly updates.",
    "url": "https://tuition-ed.com/k-12-tutoring/grade-2",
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
        "name": "Affordable K-12 Online Tutoring: Elite 1-on-1 Educators for US Students",
        "item": "https://tuition-ed.com/k-12-tutoring"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Online Tutoring for Grade 2",
        "item": "https://tuition-ed.com/k-12-tutoring/grade-2"
      }
    ]
  }
];

export default function Grade2TutorsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <Grade2TutorsPageClient />
    </>
  );
}
