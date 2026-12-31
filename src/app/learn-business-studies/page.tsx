import type { Metadata } from "next";
import SchoolTimeCourseClient from "@/components/SchoolTimeCourseClient";

export const metadata: Metadata = {
  title: "Discover Business Studies with Tuitioned: Online Tutoring | Tuitioned",
  description: "Personalized 1-on-1 online Business Studies tutoring across Elementary, Middle School, High School, AP Business Studies, College, Applied Business Analytics & Law, and SAT prep.",
  keywords: ["Online Business Studies Tutoring", "AP Business Studies", "Business Analytics", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/learn-business-studies",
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
    title: "Discover Business Studies with Tuitioned: Online Tutoring | Tuitioned",
    description: "Personalized 1-on-1 online Business Studies tutoring across Elementary, Middle School, High School, AP Business Studies, College, Applied Business Analytics & Law, and SAT prep.",
    url: "https://tuition-ed.com/learn-business-studies",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Discover Business Studies with Tuitioned: Online Tutoring | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Discover Business Studies with Tuitioned: Online Tutoring | Tuitioned",
    description: "Personalized 1-on-1 online Business Studies tutoring across Elementary, Middle School, High School, AP Business Studies, College, Applied Business Analytics & Law, and SAT prep.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Discover Business Studies with Tuitioned: Online Tutoring | Tuitioned",
    "headline": "Discover Business Studies with Tuitioned: Your Premier Online Tutoring Platform",
    "description": "Personalized 1-on-1 online Business Studies tutoring across Elementary, Middle School, High School, AP Business Studies, College, Applied Business Analytics & Law, and SAT prep.",
    "url": "https://tuition-ed.com/learn-business-studies",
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
        "name": "Discover Business Studies with Tuitioned: Your Premier Online Tutoring Platform",
        "item": "https://tuition-ed.com/learn-business-studies"
      }
    ]
  }
];

export default function LearnBusinessStudiesPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <SchoolTimeCourseClient courseKey="business-studies" />
    </>
  );
}
