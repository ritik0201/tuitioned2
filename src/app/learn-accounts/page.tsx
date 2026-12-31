import type { Metadata } from "next";
import SchoolTimeCourseClient from "@/components/SchoolTimeCourseClient";

export const metadata: Metadata = {
  title: "Discover Accounting with Tuitioned: Online Accounts Tutoring | Tuitioned",
  description: "Personalized 1-on-1 online Accounting tutoring across Elementary, Middle School, High School, AP Accounting, College Accounting, Financial Analysis, and SAT Accounting. Claim your free trial today.",
  keywords: ["Online Accounts Tutoring", "AP Accounting", "College Accounting", "Financial Analysis", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/learn-accounts",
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
    title: "Discover Accounting with Tuitioned: Online Accounts Tutoring | Tuitioned",
    description: "Personalized 1-on-1 online Accounting tutoring across Elementary, Middle School, High School, AP Accounting, College Accounting, Financial Analysis, and SAT Accounting. Claim your free trial today.",
    url: "https://tuition-ed.com/learn-accounts",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Discover Accounting with Tuitioned: Online Accounts Tutoring | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Discover Accounting with Tuitioned: Online Accounts Tutoring | Tuitioned",
    description: "Personalized 1-on-1 online Accounting tutoring across Elementary, Middle School, High School, AP Accounting, College Accounting, Financial Analysis, and SAT Accounting. Claim your free trial today.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Discover Accounting with Tuitioned: Online Accounts Tutoring | Tuitioned",
    "headline": "Discover Accounting with Tuitioned: Your Premier Online Tutoring Platform",
    "description": "Personalized 1-on-1 online Accounting tutoring across Elementary, Middle School, High School, AP Accounting, College Accounting, Financial Analysis, and SAT Accounting. Claim your free trial today.",
    "url": "https://tuition-ed.com/learn-accounts",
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
        "name": "Discover Accounting with Tuitioned: Your Premier Online Tutoring Platform",
        "item": "https://tuition-ed.com/learn-accounts"
      }
    ]
  }
];

export default function LearnAccountsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <SchoolTimeCourseClient courseKey="accounts" />
    </>
  );
}
