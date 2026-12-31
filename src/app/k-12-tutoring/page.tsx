import type { Metadata } from "next";
import K12TutoringPageClient from "@/components/K12TutoringPageClient";

export const metadata: Metadata = {
  title: "Affordable K-12 Online Tutoring — Elite 1-on-1 Tutors for US Students | Tuitioned",
  description: "Personalized 1-on-1 online tutoring for US K-12 students aligned with Common Core State Standards. Top 3% STEM-educated tutors across Math, Science, and English starting at $8 to $20 per hour.",
  keywords: ["Affordable K-12 Online Tutoring", "Elite 1-on-1 Tutors for US Students", "Elite 1-on-1 Educators for US Students", "Elementary", "Middle & High School 1-on-1", "Personalized Tutoring for Every K-12 Grade Level", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/k-12-tutoring",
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
    title: "Affordable K-12 Online Tutoring — Elite 1-on-1 Tutors for US Students | Tuitioned",
    description: "Personalized 1-on-1 online tutoring for US K-12 students aligned with Common Core State Standards. Top 3% STEM-educated tutors across Math, Science, and English starting at $8 to $20 per hour.",
    url: "https://tuition-ed.com/k-12-tutoring",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Affordable K-12 Online Tutoring — Elite 1-on-1 Tutors for US Students | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Affordable K-12 Online Tutoring — Elite 1-on-1 Tutors for US Students | Tuitioned",
    description: "Personalized 1-on-1 online tutoring for US K-12 students aligned with Common Core State Standards. Top 3% STEM-educated tutors across Math, Science, and English starting at $8 to $20 per hour.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Affordable K-12 Online Tutoring — Elite 1-on-1 Tutors for US Students | Tuitioned",
    "headline": "Affordable K-12 Online Tutoring: Elite 1-on-1 Educators for US Students",
    "description": "Personalized 1-on-1 online tutoring for US K-12 students aligned with Common Core State Standards. Top 3% STEM-educated tutors across Math, Science, and English starting at $8 to $20 per hour.",
    "url": "https://tuition-ed.com/k-12-tutoring",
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
      }
    ]
  }
];

export default function K12TutoringPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <K12TutoringPageClient />
    </>
  );
}
