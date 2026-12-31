import type { Metadata } from "next";
import UsCurriculumFirstGradePageClient from "@/components/UsCurriculumFirstGradePageClient";

export const metadata: Metadata = {
  title: "Grade 1 Curriculum - USA — CCSS, NGSS & C3 Framework | Tuitioned",
  description: "Grade 1 US curriculum guide aligned with Common Core (CCSS), NGSS, and C3 Social Studies Framework across ELA, Math, Science, Social Studies, Creative Arts, PE, and SEL.",
  keywords: ["Grade 1 Curriculum - USA", "CCSS", "NGSS & C3 Framework", "ELA", "Math", "Science", "Social Studies", "Arts", "PE & SEL", "Core Subjects"],
  alternates: {
    canonical: "https://tuition-ed.com/us-curriculum/1st-grade",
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
    title: "Grade 1 Curriculum - USA — CCSS, NGSS & C3 Framework | Tuitioned",
    description: "Grade 1 US curriculum guide aligned with Common Core (CCSS), NGSS, and C3 Social Studies Framework across ELA, Math, Science, Social Studies, Creative Arts, PE, and SEL.",
    url: "https://tuition-ed.com/us-curriculum/1st-grade",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Grade 1 Curriculum - USA — CCSS, NGSS & C3 Framework | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Grade 1 Curriculum - USA — CCSS, NGSS & C3 Framework | Tuitioned",
    description: "Grade 1 US curriculum guide aligned with Common Core (CCSS), NGSS, and C3 Social Studies Framework across ELA, Math, Science, Social Studies, Creative Arts, PE, and SEL.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Grade 1 Curriculum - USA — CCSS, NGSS & C3 Framework | Tuitioned",
    "headline": "Grade 1 Curriculum - USA",
    "description": "Grade 1 US curriculum guide aligned with Common Core (CCSS), NGSS, and C3 Social Studies Framework across ELA, Math, Science, Social Studies, Creative Arts, PE, and SEL.",
    "url": "https://tuition-ed.com/us-curriculum/1st-grade",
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
        "name": "Grade 1 Curriculum - USA",
        "item": "https://tuition-ed.com/us-curriculum/1st-grade"
      }
    ]
  }
];

export default function UsCurriculumFirstGradePage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <UsCurriculumFirstGradePageClient />
    </>
  );
}
