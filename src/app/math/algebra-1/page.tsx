import type { Metadata } from "next";
import Algebra1TutorsPageClient from "@/components/Algebra1TutorsPageClient";

export const metadata: Metadata = {
  title: "Online Algebra 1 Tutoring with a Dedicated Tutor | Tuitioned",
  description: "Personalized one-on-one Algebra 1 tutoring with a dedicated STEM tutor for middle and high school students. Equations, linear functions, systems, quadratics, custom worksheets, and parent progress updates.",
  keywords: ["Online Algebra 1 Tutoring with a Dedicated Tutor", "Dedicated 1-on-1 Algebra 1 Tutor", "Why Students Struggle with Algebra 1", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/math/algebra-1",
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
    title: "Online Algebra 1 Tutoring with a Dedicated Tutor | Tuitioned",
    description: "Personalized one-on-one Algebra 1 tutoring with a dedicated STEM tutor for middle and high school students. Equations, linear functions, systems, quadratics, custom worksheets, and parent progress updates.",
    url: "https://tuition-ed.com/math/algebra-1",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Online Algebra 1 Tutoring with a Dedicated Tutor | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Algebra 1 Tutoring with a Dedicated Tutor | Tuitioned",
    description: "Personalized one-on-one Algebra 1 tutoring with a dedicated STEM tutor for middle and high school students. Equations, linear functions, systems, quadratics, custom worksheets, and parent progress updates.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Online Algebra 1 Tutoring with a Dedicated Tutor | Tuitioned",
    "headline": "Online Algebra 1 Tutoring with a Dedicated Tutor",
    "description": "Personalized one-on-one Algebra 1 tutoring with a dedicated STEM tutor for middle and high school students. Equations, linear functions, systems, quadratics, custom worksheets, and parent progress updates.",
    "url": "https://tuition-ed.com/math/algebra-1",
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
        "name": "Online Math Tutor 1-to-1 Online Math Tutoring for Elementary, Middle, and High School Students",
        "item": "https://tuition-ed.com/math"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Online Algebra 1 Tutoring with a Dedicated Tutor",
        "item": "https://tuition-ed.com/math/algebra-1"
      }
    ]
  }
];

export default function Algebra1TutorsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <Algebra1TutorsPageClient />
    </>
  );
}
