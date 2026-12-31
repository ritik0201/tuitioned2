import type { Metadata } from "next";
import KindergartenTutorsPageClient from "@/components/KindergartenTutorsPageClient";

export const metadata: Metadata = {
  title: "Online Tutoring For Kindergarten — Certified Early Childhood Tutors | Tuitioned",
  description: "Play-based 40–50 minute live online kindergarten tutoring aligned with US State Standards. Foundational Math, Reading, Phonics, and Writing for ages 4–6. Claim a free 15-minute trial.",
  keywords: ["Online Tutoring For Kindergarten", "Certified Early Childhood Tutors", "Foundational Math", "Reading & Writing Skills", "Why Parents Choose Tuitioned Tutoring Services for Kindergarten", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/k-12-tutoring/kindergarten",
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
    title: "Online Tutoring For Kindergarten — Certified Early Childhood Tutors | Tuitioned",
    description: "Play-based 40–50 minute live online kindergarten tutoring aligned with US State Standards. Foundational Math, Reading, Phonics, and Writing for ages 4–6. Claim a free 15-minute trial.",
    url: "https://tuition-ed.com/k-12-tutoring/kindergarten",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Online Tutoring For Kindergarten — Certified Early Childhood Tutors | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Tutoring For Kindergarten — Certified Early Childhood Tutors | Tuitioned",
    description: "Play-based 40–50 minute live online kindergarten tutoring aligned with US State Standards. Foundational Math, Reading, Phonics, and Writing for ages 4–6. Claim a free 15-minute trial.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Online Tutoring For Kindergarten — Certified Early Childhood Tutors | Tuitioned",
    "headline": "Online Tutoring For Kindergarten",
    "description": "Play-based 40–50 minute live online kindergarten tutoring aligned with US State Standards. Foundational Math, Reading, Phonics, and Writing for ages 4–6. Claim a free 15-minute trial.",
    "url": "https://tuition-ed.com/k-12-tutoring/kindergarten",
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
        "name": "Online Tutoring For Kindergarten",
        "item": "https://tuition-ed.com/k-12-tutoring/kindergarten"
      }
    ]
  }
];

export default function KindergartenTutorsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <KindergartenTutorsPageClient />
    </>
  );
}
