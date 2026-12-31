import type { Metadata } from "next";
import FourthGradeTutorsPageClient from "@/components/FourthGradeTutorsPageClient";

export const metadata: Metadata = {
  title: "Online 4th Grade Tutoring — Math, Reading, Writing & Homework Help | Tuitioned",
  description: "Personalized 1:1 online 4th Grade tutoring to strengthen foundational Math, Reading, and Language Arts skills before middle school. Diagnostic assessment included. 4.9/5 parent rating.",
  keywords: ["Online 4th Grade Tutoring", "Math", "Reading", "Writing & Homework Help", "Multi-Digit Operations", "Fractions", "Reading & Writing", "Why Parents Choose Tuitioned for 4th Grade Tutoring", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/k-12-tutoring/4th-grade-tutoring-online",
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
    title: "Online 4th Grade Tutoring — Math, Reading, Writing & Homework Help | Tuitioned",
    description: "Personalized 1:1 online 4th Grade tutoring to strengthen foundational Math, Reading, and Language Arts skills before middle school. Diagnostic assessment included. 4.9/5 parent rating.",
    url: "https://tuition-ed.com/k-12-tutoring/4th-grade-tutoring-online",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Online 4th Grade Tutoring — Math, Reading, Writing & Homework Help | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online 4th Grade Tutoring — Math, Reading, Writing & Homework Help | Tuitioned",
    description: "Personalized 1:1 online 4th Grade tutoring to strengthen foundational Math, Reading, and Language Arts skills before middle school. Diagnostic assessment included. 4.9/5 parent rating.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Online 4th Grade Tutoring — Math, Reading, Writing & Homework Help | Tuitioned",
    "headline": "Online 4th Grade Tutoring",
    "description": "Personalized 1:1 online 4th Grade tutoring to strengthen foundational Math, Reading, and Language Arts skills before middle school. Diagnostic assessment included. 4.9/5 parent rating.",
    "url": "https://tuition-ed.com/k-12-tutoring/4th-grade-tutoring-online",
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
        "name": "Online 4th Grade Tutoring",
        "item": "https://tuition-ed.com/k-12-tutoring/4th-grade-tutoring-online"
      }
    ]
  }
];

export default function FourthGradeTutorsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <FourthGradeTutorsPageClient />
    </>
  );
}
