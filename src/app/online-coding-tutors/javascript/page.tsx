import type { Metadata } from "next";
import JavascriptCoursePageClient from "@/components/JavascriptCoursePageClient";

export const metadata: Metadata = {
  title: "Why Do You Enrol in a JavaScript Course: Top Reasons | Tuitioned",
  description: "Discover why learning JavaScript online with Tuitioned opens doors across front-end web, Node.js, React Native mobile apps, Electron desktop apps, and full-stack careers.",
  keywords: ["Why Do You Enrol in a JavaScript Course", "Top Reasons", "Why Enrol in a JavaScript Course", "Front-End UI", "Node.js Back-End", "React Native & Electron", "Reasons Why You Should Learn JavaScript Online", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/online-coding-tutors/javascript",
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
    title: "Why Do You Enrol in a JavaScript Course: Top Reasons | Tuitioned",
    description: "Discover why learning JavaScript online with Tuitioned opens doors across front-end web, Node.js, React Native mobile apps, Electron desktop apps, and full-stack careers.",
    url: "https://tuition-ed.com/online-coding-tutors/javascript",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Why Do You Enrol in a JavaScript Course: Top Reasons | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Do You Enrol in a JavaScript Course: Top Reasons | Tuitioned",
    description: "Discover why learning JavaScript online with Tuitioned opens doors across front-end web, Node.js, React Native mobile apps, Electron desktop apps, and full-stack careers.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Why Do You Enrol in a JavaScript Course: Top Reasons | Tuitioned",
    "headline": "Why Enrol in a JavaScript Course: Top Reasons",
    "description": "Discover why learning JavaScript online with Tuitioned opens doors across front-end web, Node.js, React Native mobile apps, Electron desktop apps, and full-stack careers.",
    "url": "https://tuition-ed.com/online-coding-tutors/javascript",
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
        "name": "Why Enrol in a JavaScript Course: Top Reasons",
        "item": "https://tuition-ed.com/online-coding-tutors/javascript"
      }
    ]
  }
];

export default function JavascriptCoursePage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <JavascriptCoursePageClient />
    </>
  );
}
