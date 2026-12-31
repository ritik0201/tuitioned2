import type { Metadata } from "next";
import UaeMathTutorsPageClient from "@/components/UaeMathTutorsPageClient";

export const metadata: Metadata = {
  title: "Online Math Tutors From India to UAE | Tuitioned",
  description: "Live one-to-one online math classes from India to K-12 students in Dubai, Abu Dhabi, Sharjah, and Ajman starting from 37 AED/hr. CBSE, ICSE, IGCSE, IB, American, and UAE Ministry of Education curricula.",
  keywords: ["Online Math Tutors From India to UAE", "1-on-1 Classes Tailored to Your School", "Why an Indian Math Tutor Is the Smart Choice for UAE Students", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/online-math-tutors-from-india-to-uae",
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
    title: "Online Math Tutors From India to UAE | Tuitioned",
    description: "Live one-to-one online math classes from India to K-12 students in Dubai, Abu Dhabi, Sharjah, and Ajman starting from 37 AED/hr. CBSE, ICSE, IGCSE, IB, American, and UAE Ministry of Education curricula.",
    url: "https://tuition-ed.com/online-math-tutors-from-india-to-uae",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Online Math Tutors From India to UAE | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Math Tutors From India to UAE | Tuitioned",
    description: "Live one-to-one online math classes from India to K-12 students in Dubai, Abu Dhabi, Sharjah, and Ajman starting from 37 AED/hr. CBSE, ICSE, IGCSE, IB, American, and UAE Ministry of Education curricula.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Online Math Tutors From India to UAE | Tuitioned",
    "headline": "Online Math Tutors From India to UAE",
    "description": "Live one-to-one online math classes from India to K-12 students in Dubai, Abu Dhabi, Sharjah, and Ajman starting from 37 AED/hr. CBSE, ICSE, IGCSE, IB, American, and UAE Ministry of Education curricula.",
    "url": "https://tuition-ed.com/online-math-tutors-from-india-to-uae",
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
        "name": "Online Math Tutors From India to UAE",
        "item": "https://tuition-ed.com/online-math-tutors-from-india-to-uae"
      }
    ]
  }
];

export default function OnlineMathTutorsFromIndiaToUaePage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <UaeMathTutorsPageClient />
    </>
  );
}
