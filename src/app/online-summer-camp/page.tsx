import type { Metadata } from "next";
import OnlineSummerCampPageClient from "@/components/OnlineSummerCampPageClient";

export const metadata: Metadata = {
  title: "Online Summer Camps 2026 — Live Virtual Summer Camps for Kids | Tuitioned",
  description: "Live interactive 2026 online summer camps for kids ages 3–18 in Math, Reading, Coding, STEM, Chess, Art, and Languages. Small batches (8–12 students), flexible global timings, and official certificates.",
  keywords: ["Online Summer Camps 2026", "Live Virtual Summer Camps for Kids", "Why Choose Our Online Summer Camps in 2026?", "Popular Online Summer Camp Programs We Offer", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/online-summer-camp",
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
    title: "Online Summer Camps 2026 — Live Virtual Summer Camps for Kids | Tuitioned",
    description: "Live interactive 2026 online summer camps for kids ages 3–18 in Math, Reading, Coding, STEM, Chess, Art, and Languages. Small batches (8–12 students), flexible global timings, and official certificates.",
    url: "https://tuition-ed.com/online-summer-camp",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Online Summer Camps 2026 — Live Virtual Summer Camps for Kids | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Summer Camps 2026 — Live Virtual Summer Camps for Kids | Tuitioned",
    description: "Live interactive 2026 online summer camps for kids ages 3–18 in Math, Reading, Coding, STEM, Chess, Art, and Languages. Small batches (8–12 students), flexible global timings, and official certificates.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Online Summer Camps 2026 — Live Virtual Summer Camps for Kids | Tuitioned",
    "headline": "Online Summer Camps 2026",
    "description": "Live interactive 2026 online summer camps for kids ages 3–18 in Math, Reading, Coding, STEM, Chess, Art, and Languages. Small batches (8–12 students), flexible global timings, and official certificates.",
    "url": "https://tuition-ed.com/online-summer-camp",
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
        "name": "Online Summer Camps 2026",
        "item": "https://tuition-ed.com/online-summer-camp"
      }
    ]
  }
];

export default function OnlineSummerCampPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <OnlineSummerCampPageClient />
    </>
  );
}
