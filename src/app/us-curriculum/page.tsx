import type { Metadata } from "next";
import UsCurriculumPageClient from "@/components/UsCurriculumPageClient";

export const metadata: Metadata = {
  title: "US K-12 Curriculum Guide — Common Core, TEKS, B.E.S.T. & SOL | Tuitioned",
  description: "Complete 3-tier breakdown of the US K-12 curriculum (Kindergarten to 12th Grade), Common Core vs. TEKS, B.E.S.T., SOL, high school graduation requirements, and standardized testing.",
  keywords: ["US K-12 Curriculum Guide", "Common Core", "TEKS", "B.E.S.T. & SOL", "3-Tier US Curriculum", "Graduation & Testing Guide", "Gradewise K-12 Curriculum", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/us-curriculum",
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
    title: "US K-12 Curriculum Guide — Common Core, TEKS, B.E.S.T. & SOL | Tuitioned",
    description: "Complete 3-tier breakdown of the US K-12 curriculum (Kindergarten to 12th Grade), Common Core vs. TEKS, B.E.S.T., SOL, high school graduation requirements, and standardized testing.",
    url: "https://tuition-ed.com/us-curriculum",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "US K-12 Curriculum Guide — Common Core, TEKS, B.E.S.T. & SOL | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "US K-12 Curriculum Guide — Common Core, TEKS, B.E.S.T. & SOL | Tuitioned",
    description: "Complete 3-tier breakdown of the US K-12 curriculum (Kindergarten to 12th Grade), Common Core vs. TEKS, B.E.S.T., SOL, high school graduation requirements, and standardized testing.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "US K-12 Curriculum Guide — Common Core, TEKS, B.E.S.T. & SOL | Tuitioned",
    "headline": "US K-12 Curriculum Guide",
    "description": "Complete 3-tier breakdown of the US K-12 curriculum (Kindergarten to 12th Grade), Common Core vs. TEKS, B.E.S.T., SOL, high school graduation requirements, and standardized testing.",
    "url": "https://tuition-ed.com/us-curriculum",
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
        "name": "US K-12 Curriculum Guide",
        "item": "https://tuition-ed.com/us-curriculum"
      }
    ]
  }
];

export default function UsCurriculumPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <UsCurriculumPageClient />
    </>
  );
}
