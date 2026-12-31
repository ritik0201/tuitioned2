import type { Metadata } from "next";
import MathTutorsPageClient from "@/components/MathTutorsPageClient";

export const metadata: Metadata = {
  title: "Online Math Tutor — 1-to-1 K-12 Math Tutoring for US Students | Tuitioned",
  description: "Connect with a dedicated 1-to-1 online math tutor for Elementary, Middle, and High School students. US Common Core & TEKS aligned live sessions via Zoom and Google Meet ($20–$30/hr).",
  keywords: ["Online Math Tutor", "1-to-1 K-12 Math Tutoring for US Students", "Online Math Tutor 1-to-1 Online Math Tutoring for Elementary", "Middle", "and High School Students", "100% Live 1-on-1 US K-12 Support", "Our Online Math Tutoring Services", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/math",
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
    title: "Online Math Tutor — 1-to-1 K-12 Math Tutoring for US Students | Tuitioned",
    description: "Connect with a dedicated 1-to-1 online math tutor for Elementary, Middle, and High School students. US Common Core & TEKS aligned live sessions via Zoom and Google Meet ($20–$30/hr).",
    url: "https://tuition-ed.com/math",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Online Math Tutor — 1-to-1 K-12 Math Tutoring for US Students | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Math Tutor — 1-to-1 K-12 Math Tutoring for US Students | Tuitioned",
    description: "Connect with a dedicated 1-to-1 online math tutor for Elementary, Middle, and High School students. US Common Core & TEKS aligned live sessions via Zoom and Google Meet ($20–$30/hr).",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Online Math Tutor — 1-to-1 K-12 Math Tutoring for US Students | Tuitioned",
    "headline": "Online Math Tutor 1-to-1 Online Math Tutoring for Elementary, Middle, and High School Students",
    "description": "Connect with a dedicated 1-to-1 online math tutor for Elementary, Middle, and High School students. US Common Core & TEKS aligned live sessions via Zoom and Google Meet ($20–$30/hr).",
    "url": "https://tuition-ed.com/math",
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
      }
    ]
  }
];

export default function MathTutorsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <MathTutorsPageClient />
    </>
  );
}
