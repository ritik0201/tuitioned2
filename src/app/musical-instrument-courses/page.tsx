import type { Metadata } from "next";
import MusicalInstrumentCoursesPageClient from "@/components/MusicalInstrumentCoursesPageClient";

export const metadata: Metadata = {
  title: "Strings, Keys, and Beats: Musical Instruments Courses | Tuitioned",
  description: "Live 1-on-1 online music courses at Tuitioned in Guitar, Keyboard, Flute, Drums, and Violin for beginners to advanced musicians. Book a free trial class.",
  keywords: ["Strings", "Keys", "and Beats", "Musical Instruments Courses", "The Melodic Symphony of Musical Instruments", "Guitar", "Keyboard", "Flute", "Drums", "Violin"],
  alternates: {
    canonical: "https://tuition-ed.com/musical-instrument-courses",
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
    title: "Strings, Keys, and Beats: Musical Instruments Courses | Tuitioned",
    description: "Live 1-on-1 online music courses at Tuitioned in Guitar, Keyboard, Flute, Drums, and Violin for beginners to advanced musicians. Book a free trial class.",
    url: "https://tuition-ed.com/musical-instrument-courses",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Strings, Keys, and Beats: Musical Instruments Courses | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Strings, Keys, and Beats: Musical Instruments Courses | Tuitioned",
    description: "Live 1-on-1 online music courses at Tuitioned in Guitar, Keyboard, Flute, Drums, and Violin for beginners to advanced musicians. Book a free trial class.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Strings, Keys, and Beats: Musical Instruments Courses | Tuitioned",
    "headline": "Strings, Keys, and Beats: The Melodic Symphony of Musical Instruments",
    "description": "Live 1-on-1 online music courses at Tuitioned in Guitar, Keyboard, Flute, Drums, and Violin for beginners to advanced musicians. Book a free trial class.",
    "url": "https://tuition-ed.com/musical-instrument-courses",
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
        "name": "Strings, Keys, and Beats: The Melodic Symphony of Musical Instruments",
        "item": "https://tuition-ed.com/musical-instrument-courses"
      }
    ]
  }
];

export default function MusicalInstrumentCoursesPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <MusicalInstrumentCoursesPageClient />
    </>
  );
}
