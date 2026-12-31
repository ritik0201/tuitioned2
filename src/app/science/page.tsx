import type { Metadata } from "next";
import ScienceTutorsPageClient from "@/components/ScienceTutorsPageClient";

export const metadata: Metadata = {
  title: "Expert Online Science Tutors for K-12 Students | Tuitioned",
  description: "Affordable 1-on-1 online science tutoring for US K-12 students. Explore Physics, Chemistry, and Biology programs from middle school earth science to high school chemistry.",
  keywords: ["Expert Online Science Tutors for K-12 Students", "Physics", "Chemistry", "Biology", "Science Subjects", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/science",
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
    title: "Expert Online Science Tutors for K-12 Students | Tuitioned",
    description: "Affordable 1-on-1 online science tutoring for US K-12 students. Explore Physics, Chemistry, and Biology programs from middle school earth science to high school chemistry.",
    url: "https://tuition-ed.com/science",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Expert Online Science Tutors for K-12 Students | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Expert Online Science Tutors for K-12 Students | Tuitioned",
    description: "Affordable 1-on-1 online science tutoring for US K-12 students. Explore Physics, Chemistry, and Biology programs from middle school earth science to high school chemistry.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Expert Online Science Tutors for K-12 Students | Tuitioned",
    "headline": "Expert Online Science Tutors for K-12 Students",
    "description": "Affordable 1-on-1 online science tutoring for US K-12 students. Explore Physics, Chemistry, and Biology programs from middle school earth science to high school chemistry.",
    "url": "https://tuition-ed.com/science",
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
        "name": "Expert Online Science Tutors for K-12 Students",
        "item": "https://tuition-ed.com/science"
      }
    ]
  }
];

export default function ScienceTutorsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ScienceTutorsPageClient />
    </>
  );
}
