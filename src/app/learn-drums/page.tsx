import type { Metadata } from "next";
import LearnDrumsPageClient from "@/components/LearnDrumsPageClient";

export const metadata: Metadata = {
  title: "Tuitioned: Your Gateway to Mastering the Drums Online | Tuitioned",
  description: "Live 1-on-1 online drum lessons at Tuitioned from Beginner beats and fills to Intermediate flams/rolls and Advanced performance training. Claim your free trial class today.",
  keywords: ["Tuitioned", "Your Gateway to Mastering the Drums Online", "Drum Set Basics", "Beats", "Fills", "Flams", "Rolls & Live Grooves", "Founded by Drummers Who Love Teaching"],
  alternates: {
    canonical: "https://tuition-ed.com/learn-drums",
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
    title: "Tuitioned: Your Gateway to Mastering the Drums Online | Tuitioned",
    description: "Live 1-on-1 online drum lessons at Tuitioned from Beginner beats and fills to Intermediate flams/rolls and Advanced performance training. Claim your free trial class today.",
    url: "https://tuition-ed.com/learn-drums",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Tuitioned: Your Gateway to Mastering the Drums Online | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tuitioned: Your Gateway to Mastering the Drums Online | Tuitioned",
    description: "Live 1-on-1 online drum lessons at Tuitioned from Beginner beats and fills to Intermediate flams/rolls and Advanced performance training. Claim your free trial class today.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Tuitioned: Your Gateway to Mastering the Drums Online | Tuitioned",
    "headline": "Tuitioned: Your Gateway to Mastering the Drums Online",
    "description": "Live 1-on-1 online drum lessons at Tuitioned from Beginner beats and fills to Intermediate flams/rolls and Advanced performance training. Claim your free trial class today.",
    "url": "https://tuition-ed.com/learn-drums",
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
        "name": "Tuitioned: Your Gateway to Mastering the Drums Online",
        "item": "https://tuition-ed.com/learn-drums"
      }
    ]
  }
];

export default function LearnDrumsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <LearnDrumsPageClient />
    </>
  );
}
