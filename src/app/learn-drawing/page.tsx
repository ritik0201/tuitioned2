import type { Metadata } from "next";
import LearnDrawingPageClient from "@/components/LearnDrawingPageClient";

export const metadata: Metadata = {
  title: "Tuitioned: Your Partner in Online Drawing Tutoring | Tuitioned",
  description: "Live 1-on-1 online drawing classes at Tuitioned covering shapes & lines, shading, perspective, proportions, figure drawing, portraiture, and conceptual art. Claim a free trial class.",
  keywords: ["Tuitioned", "Your Partner in Online Drawing Tutoring", "Shapes", "Lines", "Shading", "Perspective", "Portraiture & Figure Drawing", "Communication", "Observation & Creative Expression"],
  alternates: {
    canonical: "https://tuition-ed.com/learn-drawing",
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
    title: "Tuitioned: Your Partner in Online Drawing Tutoring | Tuitioned",
    description: "Live 1-on-1 online drawing classes at Tuitioned covering shapes & lines, shading, perspective, proportions, figure drawing, portraiture, and conceptual art. Claim a free trial class.",
    url: "https://tuition-ed.com/learn-drawing",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Tuitioned: Your Partner in Online Drawing Tutoring | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tuitioned: Your Partner in Online Drawing Tutoring | Tuitioned",
    description: "Live 1-on-1 online drawing classes at Tuitioned covering shapes & lines, shading, perspective, proportions, figure drawing, portraiture, and conceptual art. Claim a free trial class.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Tuitioned: Your Partner in Online Drawing Tutoring | Tuitioned",
    "headline": "Tuitioned: Your Partner in Online Drawing Tutoring",
    "description": "Live 1-on-1 online drawing classes at Tuitioned covering shapes & lines, shading, perspective, proportions, figure drawing, portraiture, and conceptual art. Claim a free trial class.",
    "url": "https://tuition-ed.com/learn-drawing",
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
        "name": "Tuitioned: Your Partner in Online Drawing Tutoring",
        "item": "https://tuition-ed.com/learn-drawing"
      }
    ]
  }
];

export default function LearnDrawingPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <LearnDrawingPageClient />
    </>
  );
}
