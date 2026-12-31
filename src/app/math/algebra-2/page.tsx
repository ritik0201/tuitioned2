import type { Metadata } from "next";
import Algebra2TutorsPageClient from "@/components/Algebra2TutorsPageClient";

export const metadata: Metadata = {
  title: "Online Algebra 2 Tutoring | Tuitioned",
  description: "Online Algebra 2 tutoring by qualified STEM Algebra tutors. 1:1 private tutoring and small group classes covering Functions, Quadratics, Polynomials, Logarithms, Sequences, Matrices, Complex Numbers, and Trigonometry.",
  keywords: ["Online Algebra 2 Tutoring", "1 Private & Small Group Algebra 2 Classes", "Why Choose Tuitioned for Algebra 2 Tutoring", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/math/algebra-2",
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
    title: "Online Algebra 2 Tutoring | Tuitioned",
    description: "Online Algebra 2 tutoring by qualified STEM Algebra tutors. 1:1 private tutoring and small group classes covering Functions, Quadratics, Polynomials, Logarithms, Sequences, Matrices, Complex Numbers, and Trigonometry.",
    url: "https://tuition-ed.com/math/algebra-2",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Online Algebra 2 Tutoring | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Algebra 2 Tutoring | Tuitioned",
    description: "Online Algebra 2 tutoring by qualified STEM Algebra tutors. 1:1 private tutoring and small group classes covering Functions, Quadratics, Polynomials, Logarithms, Sequences, Matrices, Complex Numbers, and Trigonometry.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Online Algebra 2 Tutoring | Tuitioned",
    "headline": "Online Algebra 2 Tutoring",
    "description": "Online Algebra 2 tutoring by qualified STEM Algebra tutors. 1:1 private tutoring and small group classes covering Functions, Quadratics, Polynomials, Logarithms, Sequences, Matrices, Complex Numbers, and Trigonometry.",
    "url": "https://tuition-ed.com/math/algebra-2",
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
        "name": "Online Algebra 2 Tutoring",
        "item": "https://tuition-ed.com/math/algebra-2"
      }
    ]
  }
];

export default function Algebra2TutorsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <Algebra2TutorsPageClient />
    </>
  );
}
