import type { Metadata } from "next";
import ThirdGradeTutorsPageClient from "@/components/ThirdGradeTutorsPageClient";

export const metadata: Metadata = {
  title: "Online Tutoring for 3rd Grade — Math, Reading, Writing, Science & History | Tuitioned",
  description: "Personalized 1-on-1 online tutoring for 3rd graders in Math, Reading, Writing, English, Science, and History. 4.9/5 parent rating across 10+ countries. Book a free assessment.",
  keywords: ["Online Tutoring for 3rd Grade", "Math", "Reading", "Writing", "Science & History", "English & Science", "Expert 3rd Grade Math Tutors", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/k-12-tutoring/online-tutoring-3rd-grade",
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
    title: "Online Tutoring for 3rd Grade — Math, Reading, Writing, Science & History | Tuitioned",
    description: "Personalized 1-on-1 online tutoring for 3rd graders in Math, Reading, Writing, English, Science, and History. 4.9/5 parent rating across 10+ countries. Book a free assessment.",
    url: "https://tuition-ed.com/k-12-tutoring/online-tutoring-3rd-grade",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Online Tutoring for 3rd Grade — Math, Reading, Writing, Science & History | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Tutoring for 3rd Grade — Math, Reading, Writing, Science & History | Tuitioned",
    description: "Personalized 1-on-1 online tutoring for 3rd graders in Math, Reading, Writing, English, Science, and History. 4.9/5 parent rating across 10+ countries. Book a free assessment.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Online Tutoring for 3rd Grade — Math, Reading, Writing, Science & History | Tuitioned",
    "headline": "Online Tutoring for 3rd Grade",
    "description": "Personalized 1-on-1 online tutoring for 3rd graders in Math, Reading, Writing, English, Science, and History. 4.9/5 parent rating across 10+ countries. Book a free assessment.",
    "url": "https://tuition-ed.com/k-12-tutoring/online-tutoring-3rd-grade",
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
        "name": "Online Tutoring for 3rd Grade",
        "item": "https://tuition-ed.com/k-12-tutoring/online-tutoring-3rd-grade"
      }
    ]
  }
];

export default function ThirdGradeTutorsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ThirdGradeTutorsPageClient />
    </>
  );
}
