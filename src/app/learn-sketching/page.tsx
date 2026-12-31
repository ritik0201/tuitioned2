import type { Metadata } from "next";
import LearnSketchingPageClient from "@/components/LearnSketchingPageClient";

export const metadata: Metadata = {
  title: "Tuitioned: Online Sketching Tutoring | Tuitioned",
  description: "Live online sketching tutoring with Tuitioned. Master line drawing, shading, 1-2-3 point perspective, facial proportions & portraiture, and surface textures across 6 structured modules.",
  keywords: ["Tuitioned", "Online Sketching Tutoring", "Line drawing", "light & shadow", "1-2-3 point perspective", "portraiture & textures", "Sharpen Observation", "Creativity & Visual Communication"],
  alternates: {
    canonical: "https://tuition-ed.com/learn-sketching",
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
    title: "Tuitioned: Online Sketching Tutoring | Tuitioned",
    description: "Live online sketching tutoring with Tuitioned. Master line drawing, shading, 1-2-3 point perspective, facial proportions & portraiture, and surface textures across 6 structured modules.",
    url: "https://tuition-ed.com/learn-sketching",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Tuitioned: Online Sketching Tutoring | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tuitioned: Online Sketching Tutoring | Tuitioned",
    description: "Live online sketching tutoring with Tuitioned. Master line drawing, shading, 1-2-3 point perspective, facial proportions & portraiture, and surface textures across 6 structured modules.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Tuitioned: Online Sketching Tutoring | Tuitioned",
    "headline": "Tuitioned: Online Sketching Tutoring",
    "description": "Live online sketching tutoring with Tuitioned. Master line drawing, shading, 1-2-3 point perspective, facial proportions & portraiture, and surface textures across 6 structured modules.",
    "url": "https://tuition-ed.com/learn-sketching",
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
        "name": "Tuitioned: Online Sketching Tutoring",
        "item": "https://tuition-ed.com/learn-sketching"
      }
    ]
  }
];

export default function LearnSketchingPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <LearnSketchingPageClient />
    </>
  );
}
