import type { Metadata } from "next";
import UsCurriculumKindergartenPageClient from "@/components/UsCurriculumKindergartenPageClient";

export const metadata: Metadata = {
  title: "Kindergarten Curriculum — Subject-by-Subject Common Core Guide | Tuitioned",
  description: "Subject-by-subject guide to the Kindergarten Common Core curriculum (Age 5–6, 6 subjects, full-year Q1–Q4 coverage) across ELA, Math, Science, Social Studies, Arts & PE, and SEL.",
  keywords: ["Kindergarten Curriculum", "Subject-by-Subject Common Core Guide", "ELA", "Math", "Science", "Social Studies", "Arts/PE & SEL", "Subject-by-Subject Syllabus Breakdown", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/us-curriculum/kindergarten",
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
    title: "Kindergarten Curriculum — Subject-by-Subject Common Core Guide | Tuitioned",
    description: "Subject-by-subject guide to the Kindergarten Common Core curriculum (Age 5–6, 6 subjects, full-year Q1–Q4 coverage) across ELA, Math, Science, Social Studies, Arts & PE, and SEL.",
    url: "https://tuition-ed.com/us-curriculum/kindergarten",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Kindergarten Curriculum — Subject-by-Subject Common Core Guide | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kindergarten Curriculum — Subject-by-Subject Common Core Guide | Tuitioned",
    description: "Subject-by-subject guide to the Kindergarten Common Core curriculum (Age 5–6, 6 subjects, full-year Q1–Q4 coverage) across ELA, Math, Science, Social Studies, Arts & PE, and SEL.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Kindergarten Curriculum — Subject-by-Subject Common Core Guide | Tuitioned",
    "headline": "Kindergarten Curriculum",
    "description": "Subject-by-subject guide to the Kindergarten Common Core curriculum (Age 5–6, 6 subjects, full-year Q1–Q4 coverage) across ELA, Math, Science, Social Studies, Arts & PE, and SEL.",
    "url": "https://tuition-ed.com/us-curriculum/kindergarten",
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
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Kindergarten Curriculum",
        "item": "https://tuition-ed.com/us-curriculum/kindergarten"
      }
    ]
  }
];

export default function UsCurriculumKindergartenPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <UsCurriculumKindergartenPageClient />
    </>
  );
}
