import type { Metadata } from "next";
import CodingServiceCourseClient from "@/components/CodingServiceCourseClient";

export const metadata: Metadata = {
  title: "Online C, C++, and Java Tutoring Service by Tuitioned | Tuitioned",
  description: "Master C, C++, and Java online with live 1-on-1 Tuitioned mentors. Cover pointers, C++ OOP & STL, Java Collections, Multithreading, and JDBC with free trial classes.",
  keywords: ["Online C", "C++", "and Java Tutoring Service by Tuitioned", "System programming", "OOP", "STL", "Multithreading & JDBC", "Personalized Online Coding Tuition", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/learn-c-and-java",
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
    title: "Online C, C++, and Java Tutoring Service by Tuitioned | Tuitioned",
    description: "Master C, C++, and Java online with live 1-on-1 Tuitioned mentors. Cover pointers, C++ OOP & STL, Java Collections, Multithreading, and JDBC with free trial classes.",
    url: "https://tuition-ed.com/learn-c-and-java",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Online C, C++, and Java Tutoring Service by Tuitioned | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online C, C++, and Java Tutoring Service by Tuitioned | Tuitioned",
    description: "Master C, C++, and Java online with live 1-on-1 Tuitioned mentors. Cover pointers, C++ OOP & STL, Java Collections, Multithreading, and JDBC with free trial classes.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Online C, C++, and Java Tutoring Service by Tuitioned | Tuitioned",
    "headline": "Online C, C++, and Java Tutoring Service by Tuitioned",
    "description": "Master C, C++, and Java online with live 1-on-1 Tuitioned mentors. Cover pointers, C++ OOP & STL, Java Collections, Multithreading, and JDBC with free trial classes.",
    "url": "https://tuition-ed.com/learn-c-and-java",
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
        "name": "Online C, C++, and Java Tutoring Service by Tuitioned",
        "item": "https://tuition-ed.com/learn-c-and-java"
      }
    ]
  }
];

export default function LearnCAndJavaPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <CodingServiceCourseClient courseKey="c-and-java" />
    </>
  );
}
