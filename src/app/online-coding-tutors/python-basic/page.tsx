import type { Metadata } from "next";
import CodingServiceCourseClient from "@/components/CodingServiceCourseClient";

export const metadata: Metadata = {
  title: "Online Python Basics Tutoring Service by Tuitioned | Tuitioned",
  description: "Start learning Python from scratch with live 1-on-1 Tuitioned tutors. Master variables, loops, functions, data structures, file I/O, and error handling with a 7-day free trial.",
  keywords: ["Online Python Basics Tutoring Service by Tuitioned", "7 structured modules from Python syntax to Error Handling", "Personalized Online Coding Tuition", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/online-coding-tutors/python-basic",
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
    title: "Online Python Basics Tutoring Service by Tuitioned | Tuitioned",
    description: "Start learning Python from scratch with live 1-on-1 Tuitioned tutors. Master variables, loops, functions, data structures, file I/O, and error handling with a 7-day free trial.",
    url: "https://tuition-ed.com/online-coding-tutors/python-basic",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Online Python Basics Tutoring Service by Tuitioned | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Python Basics Tutoring Service by Tuitioned | Tuitioned",
    description: "Start learning Python from scratch with live 1-on-1 Tuitioned tutors. Master variables, loops, functions, data structures, file I/O, and error handling with a 7-day free trial.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Online Python Basics Tutoring Service by Tuitioned | Tuitioned",
    "headline": "Online Python Basics Tutoring Service by Tuitioned",
    "description": "Start learning Python from scratch with live 1-on-1 Tuitioned tutors. Master variables, loops, functions, data structures, file I/O, and error handling with a 7-day free trial.",
    "url": "https://tuition-ed.com/online-coding-tutors/python-basic",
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
        "name": "Online Python Basics Tutoring Service by Tuitioned",
        "item": "https://tuition-ed.com/online-coding-tutors/python-basic"
      }
    ]
  }
];

export default function PythonBasicCoursePage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <CodingServiceCourseClient courseKey="python-basic" />
    </>
  );
}
