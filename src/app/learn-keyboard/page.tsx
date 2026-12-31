import type { Metadata } from "next";
import LearnKeyboardPageClient from "@/components/LearnKeyboardPageClient";

export const metadata: Metadata = {
  title: "Mastering the Keyboard with Tuitioned: Online Music Education | Tuitioned",
  description: "Live 1-on-1 online Keyboard tutoring for Kids, Teens, and Adults. Explore Classical (Bach, Mozart, Beethoven, Chopin), Jazz improvisation, Pop play-by-ear, and sight-reading courses.",
  keywords: ["Mastering the Keyboard with Tuitioned", "Online Music Education", "Virtual Keyboard", "Real-Time Feedback & Personalized Plans", "Foundation of Scales", "Chords", "Intervals & Focus", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/learn-keyboard",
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
    title: "Mastering the Keyboard with Tuitioned: Online Music Education | Tuitioned",
    description: "Live 1-on-1 online Keyboard tutoring for Kids, Teens, and Adults. Explore Classical (Bach, Mozart, Beethoven, Chopin), Jazz improvisation, Pop play-by-ear, and sight-reading courses.",
    url: "https://tuition-ed.com/learn-keyboard",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Mastering the Keyboard with Tuitioned: Online Music Education | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mastering the Keyboard with Tuitioned: Online Music Education | Tuitioned",
    description: "Live 1-on-1 online Keyboard tutoring for Kids, Teens, and Adults. Explore Classical (Bach, Mozart, Beethoven, Chopin), Jazz improvisation, Pop play-by-ear, and sight-reading courses.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Mastering the Keyboard with Tuitioned: Online Music Education | Tuitioned",
    "headline": "Mastering the Keyboard With Tuitioned",
    "description": "Live 1-on-1 online Keyboard tutoring for Kids, Teens, and Adults. Explore Classical (Bach, Mozart, Beethoven, Chopin), Jazz improvisation, Pop play-by-ear, and sight-reading courses.",
    "url": "https://tuition-ed.com/learn-keyboard",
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
        "name": "Mastering the Keyboard With Tuitioned",
        "item": "https://tuition-ed.com/learn-keyboard"
      }
    ]
  }
];

export default function LearnKeyboardPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <LearnKeyboardPageClient />
    </>
  );
}
