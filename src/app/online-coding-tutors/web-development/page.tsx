import type { Metadata } from "next";
import WebDevelopmentCoursePageClient from "@/components/WebDevelopmentCoursePageClient";

export const metadata: Metadata = {
  title: "Advanced Web Development Course at Tuitioned: Ultimate Guide | Tuitioned",
  description: "Master full-stack web development online at Tuitioned — HTML & CSS, JavaScript & DOM, React & Vue, Node.js & Express APIs, SQL & MongoDB databases, and Vercel/Netlify/Heroku CI/CD deployment.",
  keywords: ["Advanced Web Development Course at Tuitioned", "Ultimate Guide", "Advanced Web Development Course", "HTML & CSS", "JavaScript", "React/Vue", "Node.js", "Databases", "CI/CD", "What are the Various Website Development Courses at Tuitioned?"],
  alternates: {
    canonical: "https://tuition-ed.com/online-coding-tutors/web-development",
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
    title: "Advanced Web Development Course at Tuitioned: Ultimate Guide | Tuitioned",
    description: "Master full-stack web development online at Tuitioned — HTML & CSS, JavaScript & DOM, React & Vue, Node.js & Express APIs, SQL & MongoDB databases, and Vercel/Netlify/Heroku CI/CD deployment.",
    url: "https://tuition-ed.com/online-coding-tutors/web-development",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Advanced Web Development Course at Tuitioned: Ultimate Guide | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Advanced Web Development Course at Tuitioned: Ultimate Guide | Tuitioned",
    description: "Master full-stack web development online at Tuitioned — HTML & CSS, JavaScript & DOM, React & Vue, Node.js & Express APIs, SQL & MongoDB databases, and Vercel/Netlify/Heroku CI/CD deployment.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Advanced Web Development Course at Tuitioned: Ultimate Guide | Tuitioned",
    "headline": "Advanced Web Development Course: Ultimate Guide",
    "description": "Master full-stack web development online at Tuitioned — HTML & CSS, JavaScript & DOM, React & Vue, Node.js & Express APIs, SQL & MongoDB databases, and Vercel/Netlify/Heroku CI/CD deployment.",
    "url": "https://tuition-ed.com/online-coding-tutors/web-development",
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
        "name": "Advanced Web Development Course: Ultimate Guide",
        "item": "https://tuition-ed.com/online-coding-tutors/web-development"
      }
    ]
  }
];

export default function WebDevelopmentCoursePage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <WebDevelopmentCoursePageClient />
    </>
  );
}
