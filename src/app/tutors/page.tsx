import type { Metadata } from "next";
import TutorsPageClient from "@/components/TutorsPageClient";

export const metadata: Metadata = {
  title: "Our Tutors — Meet Tuitioned Online K-12 Educators | Tuitioned",
  description: "Meet the verified Tuitioned online tutors across Mathematics, Physics, Chemistry, Biology, English, German, French, Spanish, Arabic, Humanities, and Guitar.",
  keywords: ["Our Tutors", "Meet Tuitioned Online K-12 Educators", "Alka Mishra", "Amrit", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/tutors",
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
    title: "Our Tutors — Meet Tuitioned Online K-12 Educators | Tuitioned",
    description: "Meet the verified Tuitioned online tutors across Mathematics, Physics, Chemistry, Biology, English, German, French, Spanish, Arabic, Humanities, and Guitar.",
    url: "https://tuition-ed.com/tutors",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Our Tutors — Meet Tuitioned Online K-12 Educators | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Tutors — Meet Tuitioned Online K-12 Educators | Tuitioned",
    description: "Meet the verified Tuitioned online tutors across Mathematics, Physics, Chemistry, Biology, English, German, French, Spanish, Arabic, Humanities, and Guitar.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Our Tutors — Meet Tuitioned Online K-12 Educators | Tuitioned",
    "headline": "Our Tutors",
    "description": "Meet the verified Tuitioned online tutors across Mathematics, Physics, Chemistry, Biology, English, German, French, Spanish, Arabic, Humanities, and Guitar.",
    "url": "https://tuition-ed.com/tutors",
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
        "name": "Our Tutors",
        "item": "https://tuition-ed.com/tutors"
      }
    ]
  }
];

export default function TutorsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <TutorsPageClient />
    </>
  );
}
