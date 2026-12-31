import type { Metadata } from "next";
import ScienceSubjectPageClient from "@/components/ScienceSubjectPageClient";

export const metadata: Metadata = {
  title: "Discover Physics with Tuitioned — 1-on-1 Online Physics Tutors | Tuitioned",
  description: "Personalized 1-on-1 online Physics tutoring for Elementary, Middle School, High School, AP Physics, Quantum Physics, SAT Physics, and College students. Claim your free trial today.",
  keywords: ["Discover Physics with Tuitioned", "1-on-1 Online Physics Tutors", "Your Premier Online Tutoring Platform", "Mechanics", "Optics", "Electricity & AP Physics", "Key Features of Tuitioned's Online Physics Tutoring", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/k-12-tutoring/science/physics",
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
    title: "Discover Physics with Tuitioned — 1-on-1 Online Physics Tutors | Tuitioned",
    description: "Personalized 1-on-1 online Physics tutoring for Elementary, Middle School, High School, AP Physics, Quantum Physics, SAT Physics, and College students. Claim your free trial today.",
    url: "https://tuition-ed.com/k-12-tutoring/science/physics",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Discover Physics with Tuitioned — 1-on-1 Online Physics Tutors | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Discover Physics with Tuitioned — 1-on-1 Online Physics Tutors | Tuitioned",
    description: "Personalized 1-on-1 online Physics tutoring for Elementary, Middle School, High School, AP Physics, Quantum Physics, SAT Physics, and College students. Claim your free trial today.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Discover Physics with Tuitioned — 1-on-1 Online Physics Tutors | Tuitioned",
    "headline": "Discover Physics with Tuitioned: Your Premier Online Tutoring Platform",
    "description": "Personalized 1-on-1 online Physics tutoring for Elementary, Middle School, High School, AP Physics, Quantum Physics, SAT Physics, and College students. Claim your free trial today.",
    "url": "https://tuition-ed.com/k-12-tutoring/science/physics",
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
        "name": "Discover Physics with Tuitioned: Your Premier Online Tutoring Platform",
        "item": "https://tuition-ed.com/k-12-tutoring/science/physics"
      }
    ]
  }
];

export default function PhysicsTutorsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ScienceSubjectPageClient subject="physics" />
    </>
  );
}
