import type { Metadata } from "next";
import FirstGradeTutorsPageClient from "@/components/FirstGradeTutorsPageClient";

export const metadata: Metadata = {
  title: "Online Tutoring for 1st Graders — Math, English, Reading & Writing | Tuitioned",
  description: "Private, live online tutoring for 1st graders (ages 6–7) aligned with CCSS, TEKS, SOL, NGSS, and IB PYP. COPPA & FERPA compliant with pediatric-friendly early elementary tutors.",
  keywords: ["Online Tutoring for 1st Graders", "Math", "English", "Reading & Writing", "Science", "What Our Tutors Teach", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/k-12-tutoring/1st-grade",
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
    title: "Online Tutoring for 1st Graders — Math, English, Reading & Writing | Tuitioned",
    description: "Private, live online tutoring for 1st graders (ages 6–7) aligned with CCSS, TEKS, SOL, NGSS, and IB PYP. COPPA & FERPA compliant with pediatric-friendly early elementary tutors.",
    url: "https://tuition-ed.com/k-12-tutoring/1st-grade",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Online Tutoring for 1st Graders — Math, English, Reading & Writing | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Tutoring for 1st Graders — Math, English, Reading & Writing | Tuitioned",
    description: "Private, live online tutoring for 1st graders (ages 6–7) aligned with CCSS, TEKS, SOL, NGSS, and IB PYP. COPPA & FERPA compliant with pediatric-friendly early elementary tutors.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Online Tutoring for 1st Graders — Math, English, Reading & Writing | Tuitioned",
    "headline": "Online Tutoring for 1st Graders",
    "description": "Private, live online tutoring for 1st graders (ages 6–7) aligned with CCSS, TEKS, SOL, NGSS, and IB PYP. COPPA & FERPA compliant with pediatric-friendly early elementary tutors.",
    "url": "https://tuition-ed.com/k-12-tutoring/1st-grade",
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
        "name": "Online Tutoring for 1st Graders",
        "item": "https://tuition-ed.com/k-12-tutoring/1st-grade"
      }
    ]
  }
];

export default function FirstGradeTutorsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <FirstGradeTutorsPageClient />
    </>
  );
}
