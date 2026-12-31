import type { Metadata } from "next";
import CodingServiceCourseClient from "@/components/CodingServiceCourseClient";

export const metadata: Metadata = {
  title: "Online CSS Tutoring Service by Tuitioned | Tuitioned",
  description: "Master CSS online with live 1-on-1 Tuitioned tutors. Learn selectors, Flexbox, Grid, responsive media queries, transitions, animations, and hands-on web projects.",
  keywords: ["Online CSS Tutoring Service by Tuitioned", "Live 1-on-1 CSS coding sessions with immediate feedback", "Personalized Online Coding Tuition", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/online-coding-tutors/css",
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
    title: "Online CSS Tutoring Service by Tuitioned | Tuitioned",
    description: "Master CSS online with live 1-on-1 Tuitioned tutors. Learn selectors, Flexbox, Grid, responsive media queries, transitions, animations, and hands-on web projects.",
    url: "https://tuition-ed.com/online-coding-tutors/css",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Online CSS Tutoring Service by Tuitioned | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online CSS Tutoring Service by Tuitioned | Tuitioned",
    description: "Master CSS online with live 1-on-1 Tuitioned tutors. Learn selectors, Flexbox, Grid, responsive media queries, transitions, animations, and hands-on web projects.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Online CSS Tutoring Service by Tuitioned | Tuitioned",
    "headline": "Online CSS Tutoring Service by Tuitioned",
    "description": "Master CSS online with live 1-on-1 Tuitioned tutors. Learn selectors, Flexbox, Grid, responsive media queries, transitions, animations, and hands-on web projects.",
    "url": "https://tuition-ed.com/online-coding-tutors/css",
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
        "name": "Learn with Ease: Coding Mastery Starts Here",
        "item": "https://tuition-ed.com/online-coding-tutors"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Online CSS Tutoring Service by Tuitioned",
        "item": "https://tuition-ed.com/online-coding-tutors/css"
      }
    ]
  }
];

export default function CssCoursePage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <CodingServiceCourseClient courseKey="css" />
    </>
  );
}
