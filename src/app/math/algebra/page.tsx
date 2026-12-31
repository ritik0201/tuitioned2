import type { Metadata } from "next";
import AlgebraTutorsPageClient from "@/components/AlgebraTutorsPageClient";

export const metadata: Metadata = {
  title: "Online Algebra Tutors: Get 1-on-1 Private Algebra Lessons | Tuitioned",
  description: "Learn Pre-Algebra, Algebra I, and Algebra II with expert 1-on-1 online algebra tutors starting at $15/hr. US Common Core & State Standards aligned live sessions with interactive whiteboards and session recordings.",
  keywords: ["Online Algebra Tutors", "Get 1-on-1 Private Algebra Lessons", "Variables", "Equations & Functions", "Why Choose Tuitioned Algebra Tutors", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/math/algebra",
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
    title: "Online Algebra Tutors: Get 1-on-1 Private Algebra Lessons | Tuitioned",
    description: "Learn Pre-Algebra, Algebra I, and Algebra II with expert 1-on-1 online algebra tutors starting at $15/hr. US Common Core & State Standards aligned live sessions with interactive whiteboards and session recordings.",
    url: "https://tuition-ed.com/math/algebra",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Online Algebra Tutors: Get 1-on-1 Private Algebra Lessons | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Algebra Tutors: Get 1-on-1 Private Algebra Lessons | Tuitioned",
    description: "Learn Pre-Algebra, Algebra I, and Algebra II with expert 1-on-1 online algebra tutors starting at $15/hr. US Common Core & State Standards aligned live sessions with interactive whiteboards and session recordings.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Online Algebra Tutors: Get 1-on-1 Private Algebra Lessons | Tuitioned",
    "headline": "Online Algebra Tutors: Get 1-on-1 Private Algebra Lessons",
    "description": "Learn Pre-Algebra, Algebra I, and Algebra II with expert 1-on-1 online algebra tutors starting at $15/hr. US Common Core & State Standards aligned live sessions with interactive whiteboards and session recordings.",
    "url": "https://tuition-ed.com/math/algebra",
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
        "name": "Online Math Tutor 1-to-1 Online Math Tutoring for Elementary, Middle, and High School Students",
        "item": "https://tuition-ed.com/math"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Online Algebra Tutors: Get 1-on-1 Private Algebra Lessons",
        "item": "https://tuition-ed.com/math/algebra"
      }
    ]
  }
];

export default function AlgebraTutorsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <AlgebraTutorsPageClient />
    </>
  );
}
