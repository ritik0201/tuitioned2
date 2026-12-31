import type { Metadata } from "next";
import UsCurriculumSecondGradePageClient from "@/components/UsCurriculumSecondGradePageClient";

export const metadata: Metadata = {
  title: "Grade 2 Curriculum — Subject-by-Subject Common Core & NGSS Guide | Tuitioned",
  description: "Subject-by-subject guide to the Grade 2 Common Core curriculum (Age 7–8, full-year coverage) across English Language Arts, Mathematics, and NGSS Science.",
  keywords: ["Grade 2 Curriculum", "Subject-by-Subject Common Core & NGSS Guide", "English Language Arts", "Mathematics & Science", "Subject-by-Subject Curriculum Guide", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/us-curriculum/2nd-grade",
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
    title: "Grade 2 Curriculum — Subject-by-Subject Common Core & NGSS Guide | Tuitioned",
    description: "Subject-by-subject guide to the Grade 2 Common Core curriculum (Age 7–8, full-year coverage) across English Language Arts, Mathematics, and NGSS Science.",
    url: "https://tuition-ed.com/us-curriculum/2nd-grade",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Grade 2 Curriculum — Subject-by-Subject Common Core & NGSS Guide | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Grade 2 Curriculum — Subject-by-Subject Common Core & NGSS Guide | Tuitioned",
    description: "Subject-by-subject guide to the Grade 2 Common Core curriculum (Age 7–8, full-year coverage) across English Language Arts, Mathematics, and NGSS Science.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Grade 2 Curriculum — Subject-by-Subject Common Core & NGSS Guide | Tuitioned",
    "headline": "Grade 2 Curriculum",
    "description": "Subject-by-subject guide to the Grade 2 Common Core curriculum (Age 7–8, full-year coverage) across English Language Arts, Mathematics, and NGSS Science.",
    "url": "https://tuition-ed.com/us-curriculum/2nd-grade",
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
        "name": "Grade 2 Curriculum",
        "item": "https://tuition-ed.com/us-curriculum/2nd-grade"
      }
    ]
  }
];

export default function UsCurriculumSecondGradePage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <UsCurriculumSecondGradePageClient />
    </>
  );
}
