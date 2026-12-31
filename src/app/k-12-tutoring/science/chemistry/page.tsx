import type { Metadata } from "next";
import ScienceSubjectPageClient from "@/components/ScienceSubjectPageClient";

export const metadata: Metadata = {
  title: "Discover Chemistry with Tuitioned — 1-on-1 Online Chemistry Tutors | Tuitioned",
  description: "Personalized 1-on-1 online Chemistry tutoring for Elementary, Middle School, High School, AP Chemistry, Quantum Chemistry, SAT Chemistry, and College students. Claim your free trial today.",
  keywords: ["Discover Chemistry with Tuitioned", "1-on-1 Online Chemistry Tutors", "Your Premier Online Tutoring Platform", "Organic", "Inorganic", "Physical & AP Chemistry", "Key Features of Tuitioned's Online Chemistry Tutoring", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/k-12-tutoring/science/chemistry",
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
    title: "Discover Chemistry with Tuitioned — 1-on-1 Online Chemistry Tutors | Tuitioned",
    description: "Personalized 1-on-1 online Chemistry tutoring for Elementary, Middle School, High School, AP Chemistry, Quantum Chemistry, SAT Chemistry, and College students. Claim your free trial today.",
    url: "https://tuition-ed.com/k-12-tutoring/science/chemistry",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Discover Chemistry with Tuitioned — 1-on-1 Online Chemistry Tutors | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Discover Chemistry with Tuitioned — 1-on-1 Online Chemistry Tutors | Tuitioned",
    description: "Personalized 1-on-1 online Chemistry tutoring for Elementary, Middle School, High School, AP Chemistry, Quantum Chemistry, SAT Chemistry, and College students. Claim your free trial today.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Discover Chemistry with Tuitioned — 1-on-1 Online Chemistry Tutors | Tuitioned",
    "headline": "Discover Chemistry with Tuitioned: Your Premier Online Tutoring Platform",
    "description": "Personalized 1-on-1 online Chemistry tutoring for Elementary, Middle School, High School, AP Chemistry, Quantum Chemistry, SAT Chemistry, and College students. Claim your free trial today.",
    "url": "https://tuition-ed.com/k-12-tutoring/science/chemistry",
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
        "name": "science",
        "item": "https://tuition-ed.com/k-12-tutoring/science"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Discover Chemistry with Tuitioned: Your Premier Online Tutoring Platform",
        "item": "https://tuition-ed.com/k-12-tutoring/science/chemistry"
      }
    ]
  }
];

export default function ChemistryTutorsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ScienceSubjectPageClient subject="chemistry" />
    </>
  );
}
