import type { Metadata } from "next";
import IgcseTutorsPageClient from "@/components/IgcseTutorsPageClient";

export const metadata: Metadata = {
  title: "Online IGCSE Tutors — Cambridge CAIE & Edexcel 1-on-1 | Tuitioned",
  description: "Expert live 1-on-1 online IGCSE tutors for Cambridge CAIE and Pearson Edexcel across 20+ subjects including Maths (0580/0606), Physics, Chemistry, Biology, English, and Economics. Book a free trial session.",
  keywords: ["Online IGCSE Tutors", "Cambridge CAIE & Edexcel 1-on-1", "Expert IGCSE Online Tutors", "Live & 1-on-1 Tuition", "Exam-Focused 1-on-1 Coaching", "What is the IGCSE?", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/igcse-tutors",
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
    title: "Online IGCSE Tutors — Cambridge CAIE & Edexcel 1-on-1 | Tuitioned",
    description: "Expert live 1-on-1 online IGCSE tutors for Cambridge CAIE and Pearson Edexcel across 20+ subjects including Maths (0580/0606), Physics, Chemistry, Biology, English, and Economics. Book a free trial session.",
    url: "https://tuition-ed.com/igcse-tutors",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Online IGCSE Tutors — Cambridge CAIE & Edexcel 1-on-1 | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online IGCSE Tutors — Cambridge CAIE & Edexcel 1-on-1 | Tuitioned",
    description: "Expert live 1-on-1 online IGCSE tutors for Cambridge CAIE and Pearson Edexcel across 20+ subjects including Maths (0580/0606), Physics, Chemistry, Biology, English, and Economics. Book a free trial session.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Online IGCSE Tutors — Cambridge CAIE & Edexcel 1-on-1 | Tuitioned",
    "headline": "Expert IGCSE Online Tutors— Live & 1-on-1 Tuition",
    "description": "Expert live 1-on-1 online IGCSE tutors for Cambridge CAIE and Pearson Edexcel across 20+ subjects including Maths (0580/0606), Physics, Chemistry, Biology, English, and Economics. Book a free trial session.",
    "url": "https://tuition-ed.com/igcse-tutors",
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
        "name": "Expert IGCSE Online Tutors— Live & 1-on-1 Tuition",
        "item": "https://tuition-ed.com/igcse-tutors"
      }
    ]
  }
];

export default function IgcseTutorsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <IgcseTutorsPageClient />
    </>
  );
}
