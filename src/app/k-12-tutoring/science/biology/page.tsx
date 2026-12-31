import type { Metadata } from "next";
import BiologyTutorsPageClient from "@/components/BiologyTutorsPageClient";

export const metadata: Metadata = {
  title: "Explore Biology with Tuitioned — 1-on-1 Online Biology Tutors | Tuitioned",
  description: "Personalized 1-on-1 online Biology tutoring for Elementary, Middle School, High School, AP Biology, Molecular Biology, SAT Biology, and College students. Claim your free trial class today.",
  keywords: ["Explore Biology with Tuitioned", "1-on-1 Online Biology Tutors", "Your Premier Online Tutoring Platform", "Elementary", "Middle", "High School & AP Biology", "Key Features of Tuitioned's Online Biology Tutoring", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/k-12-tutoring/science/biology",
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
    title: "Explore Biology with Tuitioned — 1-on-1 Online Biology Tutors | Tuitioned",
    description: "Personalized 1-on-1 online Biology tutoring for Elementary, Middle School, High School, AP Biology, Molecular Biology, SAT Biology, and College students. Claim your free trial class today.",
    url: "https://tuition-ed.com/k-12-tutoring/science/biology",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Explore Biology with Tuitioned — 1-on-1 Online Biology Tutors | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Explore Biology with Tuitioned — 1-on-1 Online Biology Tutors | Tuitioned",
    description: "Personalized 1-on-1 online Biology tutoring for Elementary, Middle School, High School, AP Biology, Molecular Biology, SAT Biology, and College students. Claim your free trial class today.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Explore Biology with Tuitioned — 1-on-1 Online Biology Tutors | Tuitioned",
    "headline": "Explore Biology with Tuitioned: Your Premier Online Tutoring Platform",
    "description": "Personalized 1-on-1 online Biology tutoring for Elementary, Middle School, High School, AP Biology, Molecular Biology, SAT Biology, and College students. Claim your free trial class today.",
    "url": "https://tuition-ed.com/k-12-tutoring/science/biology",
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
        "name": "Explore Biology with Tuitioned: Your Premier Online Tutoring Platform",
        "item": "https://tuition-ed.com/k-12-tutoring/science/biology"
      }
    ]
  }
];

export default function BiologyTutorsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <BiologyTutorsPageClient />
    </>
  );
}
