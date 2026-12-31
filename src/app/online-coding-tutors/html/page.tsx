import type { Metadata } from "next";
import CodingServiceCourseClient from "@/components/CodingServiceCourseClient";

export const metadata: Metadata = {
  title: "Online HTML 5 Tutoring Service by Tuitioned | Tuitioned",
  description: "Learn HTML 5 online with live 1-on-1 Tuitioned tutors. Master syntax, document structure, forms, semantic tags, multimedia, and HTML5 APIs with hands-on projects.",
  keywords: ["Online HTML 5 Tutoring Service by Tuitioned", "Tags", "forms", "multimedia", "Canvas & Drag-and-Drop in live classes", "Personalized Online Coding Tuition", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/online-coding-tutors/html",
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
    title: "Online HTML 5 Tutoring Service by Tuitioned | Tuitioned",
    description: "Learn HTML 5 online with live 1-on-1 Tuitioned tutors. Master syntax, document structure, forms, semantic tags, multimedia, and HTML5 APIs with hands-on projects.",
    url: "https://tuition-ed.com/online-coding-tutors/html",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Online HTML 5 Tutoring Service by Tuitioned | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online HTML 5 Tutoring Service by Tuitioned | Tuitioned",
    description: "Learn HTML 5 online with live 1-on-1 Tuitioned tutors. Master syntax, document structure, forms, semantic tags, multimedia, and HTML5 APIs with hands-on projects.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Online HTML 5 Tutoring Service by Tuitioned | Tuitioned",
    "headline": "Online HTML 5 Tutoring Service by Tuitioned",
    "description": "Learn HTML 5 online with live 1-on-1 Tuitioned tutors. Master syntax, document structure, forms, semantic tags, multimedia, and HTML5 APIs with hands-on projects.",
    "url": "https://tuition-ed.com/online-coding-tutors/html",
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
        "name": "Online HTML 5 Tutoring Service by Tuitioned",
        "item": "https://tuition-ed.com/online-coding-tutors/html"
      }
    ]
  }
];

export default function HtmlCoursePage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <CodingServiceCourseClient courseKey="html" />
    </>
  );
}
