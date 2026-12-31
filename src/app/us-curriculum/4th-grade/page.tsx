import type { Metadata } from "next";
import UsCurriculumFourthGradePageClient from "@/components/UsCurriculumFourthGradePageClient";

export const metadata: Metadata = {
  title: "4th Grade Curriculum — Subject-by-Subject Common Core & NGSS Guide | Tuitioned",
  description: "Subject-by-subject guide to the Grade 4 Common Core curriculum (Age 9–10, full-year coverage) across English Language Arts, Mathematics, and NGSS Science.",
  keywords: ["4th Grade Curriculum", "Subject-by-Subject Common Core & NGSS Guide", "ELA", "Numbers to 1", "000", "000 & NGSS Science", "Subject-by-Subject Curriculum Guide", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/us-curriculum/4th-grade",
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
    title: "4th Grade Curriculum — Subject-by-Subject Common Core & NGSS Guide | Tuitioned",
    description: "Subject-by-subject guide to the Grade 4 Common Core curriculum (Age 9–10, full-year coverage) across English Language Arts, Mathematics, and NGSS Science.",
    url: "https://tuition-ed.com/us-curriculum/4th-grade",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "4th Grade Curriculum — Subject-by-Subject Common Core & NGSS Guide | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "4th Grade Curriculum — Subject-by-Subject Common Core & NGSS Guide | Tuitioned",
    description: "Subject-by-subject guide to the Grade 4 Common Core curriculum (Age 9–10, full-year coverage) across English Language Arts, Mathematics, and NGSS Science.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "4th Grade Curriculum — Subject-by-Subject Common Core & NGSS Guide | Tuitioned",
    "headline": "4th Grade Curriculum",
    "description": "Subject-by-subject guide to the Grade 4 Common Core curriculum (Age 9–10, full-year coverage) across English Language Arts, Mathematics, and NGSS Science.",
    "url": "https://tuition-ed.com/us-curriculum/4th-grade",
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
        "name": "4th Grade Curriculum",
        "item": "https://tuition-ed.com/us-curriculum/4th-grade"
      }
    ]
  }
];

export default function UsCurriculumFourthGradePage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <UsCurriculumFourthGradePageClient />
    </>
  );
}
