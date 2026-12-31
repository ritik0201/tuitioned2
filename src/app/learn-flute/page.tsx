import type { Metadata } from "next";
import LearnFlutePageClient from "@/components/LearnFlutePageClient";

export const metadata: Metadata = {
  title: "Tuitioned: Your Online Destination for Mastering the Flute | Tuitioned",
  description: "Live 1-on-1 online Flute lessons at Tuitioned from Beginner posture, note reading, and simple melodies to Intermediate scales/articulation and Advanced vibrato, interpretation, and audition prep.",
  keywords: ["Tuitioned", "Your Online Destination for Mastering the Flute", "Posture", "Note Reading", "Scales", "Tone Color", "Vibrato & Musicality", "Rich History", "Focus & Musical Expression"],
  alternates: {
    canonical: "https://tuition-ed.com/learn-flute",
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
    title: "Tuitioned: Your Online Destination for Mastering the Flute | Tuitioned",
    description: "Live 1-on-1 online Flute lessons at Tuitioned from Beginner posture, note reading, and simple melodies to Intermediate scales/articulation and Advanced vibrato, interpretation, and audition prep.",
    url: "https://tuition-ed.com/learn-flute",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Tuitioned: Your Online Destination for Mastering the Flute | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tuitioned: Your Online Destination for Mastering the Flute | Tuitioned",
    description: "Live 1-on-1 online Flute lessons at Tuitioned from Beginner posture, note reading, and simple melodies to Intermediate scales/articulation and Advanced vibrato, interpretation, and audition prep.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Tuitioned: Your Online Destination for Mastering the Flute | Tuitioned",
    "headline": "Tuitioned: Your Online Destination for Mastering the Flute",
    "description": "Live 1-on-1 online Flute lessons at Tuitioned from Beginner posture, note reading, and simple melodies to Intermediate scales/articulation and Advanced vibrato, interpretation, and audition prep.",
    "url": "https://tuition-ed.com/learn-flute",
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
        "name": "Tuitioned: Your Online Destination for Mastering the Flute",
        "item": "https://tuition-ed.com/learn-flute"
      }
    ]
  }
];

export default function LearnFlutePage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <LearnFlutePageClient />
    </>
  );
}
