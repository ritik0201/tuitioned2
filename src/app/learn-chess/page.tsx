import type { Metadata } from "next";
import LearnChessPageClient from "@/components/LearnChessPageClient";

export const metadata: Metadata = {
  title: "Tuitioned: Master Chess with Expert Online Tutoring | Tuitioned",
  description: "Live 1-on-1 online Chess tutoring from Beginner checkmate patterns to Intermediate openings/endgames and Advanced tournament preparation. Claim your free trial class today.",
  keywords: ["Tuitioned", "Master Chess with Expert Online Tutoring", "Board Basics", "Openings", "Pawn Structure", "Endgames & Tactics", "Memory", "Concentration & Logical Strategy"],
  alternates: {
    canonical: "https://tuition-ed.com/learn-chess",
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
    title: "Tuitioned: Master Chess with Expert Online Tutoring | Tuitioned",
    description: "Live 1-on-1 online Chess tutoring from Beginner checkmate patterns to Intermediate openings/endgames and Advanced tournament preparation. Claim your free trial class today.",
    url: "https://tuition-ed.com/learn-chess",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Tuitioned: Master Chess with Expert Online Tutoring | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tuitioned: Master Chess with Expert Online Tutoring | Tuitioned",
    description: "Live 1-on-1 online Chess tutoring from Beginner checkmate patterns to Intermediate openings/endgames and Advanced tournament preparation. Claim your free trial class today.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Tuitioned: Master Chess with Expert Online Tutoring | Tuitioned",
    "headline": "Tuitioned: Master Chess with Expert Online Tutoring",
    "description": "Live 1-on-1 online Chess tutoring from Beginner checkmate patterns to Intermediate openings/endgames and Advanced tournament preparation. Claim your free trial class today.",
    "url": "https://tuition-ed.com/learn-chess",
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
        "name": "Tuitioned: Master Chess with Expert Online Tutoring",
        "item": "https://tuition-ed.com/learn-chess"
      }
    ]
  }
];

export default function LearnChessPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <LearnChessPageClient />
    </>
  );
}
