import type { Metadata } from "next";
import AustraliaTutorsPageClient from "@/components/AustraliaTutorsPageClient";

export const metadata: Metadata = {
  title: "Online Tutors From India to Australia | Tuitioned",
  description: "Affordable one-to-one online tuition from India to Australia in Math, English, and Science starting at $12 AUD/hr. B.Ed/M.Ed certified tutors trained in Australian Curriculum, VCE, HSC, QCE, WACE, SACE, NAPLAN, and ATAR.",
  keywords: ["Online Tutors From India to Australia", "Affordable Online Tuition in Math", "English and Science for Australian Students", "Built for Australian School Pathways", "What Are Online Tutors from India?", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/online-tutors-from-india-to-australia",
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
    title: "Online Tutors From India to Australia | Tuitioned",
    description: "Affordable one-to-one online tuition from India to Australia in Math, English, and Science starting at $12 AUD/hr. B.Ed/M.Ed certified tutors trained in Australian Curriculum, VCE, HSC, QCE, WACE, SACE, NAPLAN, and ATAR.",
    url: "https://tuition-ed.com/online-tutors-from-india-to-australia",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Online Tutors From India to Australia | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Tutors From India to Australia | Tuitioned",
    description: "Affordable one-to-one online tuition from India to Australia in Math, English, and Science starting at $12 AUD/hr. B.Ed/M.Ed certified tutors trained in Australian Curriculum, VCE, HSC, QCE, WACE, SACE, NAPLAN, and ATAR.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Online Tutors From India to Australia | Tuitioned",
    "headline": "Affordable Online Tuition in Math, English and Science for Australian Students",
    "description": "Affordable one-to-one online tuition from India to Australia in Math, English, and Science starting at $12 AUD/hr. B.Ed/M.Ed certified tutors trained in Australian Curriculum, VCE, HSC, QCE, WACE, SACE, NAPLAN, and ATAR.",
    "url": "https://tuition-ed.com/online-tutors-from-india-to-australia",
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
        "name": "Affordable Online Tuition in Math, English and Science for Australian Students",
        "item": "https://tuition-ed.com/online-tutors-from-india-to-australia"
      }
    ]
  }
];

export default function OnlineTutorsFromIndiaToAustraliaPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <AustraliaTutorsPageClient />
    </>
  );
}
