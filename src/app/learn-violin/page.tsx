import type { Metadata } from "next";
import LearnViolinPageClient from "@/components/LearnViolinPageClient";

export const metadata: Metadata = {
  title: "Tuitioned: Master the Art of Violin from Anywhere | Tuitioned",
  description: "Live 1-on-1 online violin tutoring with qualified music-degree violinists at Tuitioned. Beginner bowing & simple tunes to intermediate styles, improvisation, and exam prep. Claim a free trial.",
  keywords: ["Tuitioned", "Master the Art of Violin from Anywhere", "Bowing fundamentals", "simple tunes", "ensemble playing & exam readiness", "Rich Expressive Tone", "Focus & Cognitive Growth"],
  alternates: {
    canonical: "https://tuition-ed.com/learn-violin",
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
    title: "Tuitioned: Master the Art of Violin from Anywhere | Tuitioned",
    description: "Live 1-on-1 online violin tutoring with qualified music-degree violinists at Tuitioned. Beginner bowing & simple tunes to intermediate styles, improvisation, and exam prep. Claim a free trial.",
    url: "https://tuition-ed.com/learn-violin",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Tuitioned: Master the Art of Violin from Anywhere | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tuitioned: Master the Art of Violin from Anywhere | Tuitioned",
    description: "Live 1-on-1 online violin tutoring with qualified music-degree violinists at Tuitioned. Beginner bowing & simple tunes to intermediate styles, improvisation, and exam prep. Claim a free trial.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Tuitioned: Master the Art of Violin from Anywhere | Tuitioned",
    "headline": "Tuitioned: Master the Art of Violin from Anywhere",
    "description": "Live 1-on-1 online violin tutoring with qualified music-degree violinists at Tuitioned. Beginner bowing & simple tunes to intermediate styles, improvisation, and exam prep. Claim a free trial.",
    "url": "https://tuition-ed.com/learn-violin",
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
        "name": "Tuitioned: Master the Art of Violin from Anywhere",
        "item": "https://tuition-ed.com/learn-violin"
      }
    ]
  }
];

export default function LearnViolinPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <LearnViolinPageClient />
    </>
  );
}
