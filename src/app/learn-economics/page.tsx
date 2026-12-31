import type { Metadata } from "next";
import SchoolTimeCourseClient from "@/components/SchoolTimeCourseClient";

export const metadata: Metadata = {
  title: "Discover Economics with Tuitioned: Online Tutoring Platform | Tuitioned",
  description: "Personalized 1-on-1 online Economics tutoring across Elementary, Middle School, High School, AP Economics, College, Behavioral Economics, Game Theory, Econometrics, and SAT prep.",
  keywords: ["Online Economics Tutoring", "AP Economics", "Microeconomics", "Macroeconomics", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/learn-economics",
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
    title: "Discover Economics with Tuitioned: Online Tutoring Platform | Tuitioned",
    description: "Personalized 1-on-1 online Economics tutoring across Elementary, Middle School, High School, AP Economics, College, Behavioral Economics, Game Theory, Econometrics, and SAT prep.",
    url: "https://tuition-ed.com/learn-economics",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Discover Economics with Tuitioned: Online Tutoring Platform | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Discover Economics with Tuitioned: Online Tutoring Platform | Tuitioned",
    description: "Personalized 1-on-1 online Economics tutoring across Elementary, Middle School, High School, AP Economics, College, Behavioral Economics, Game Theory, Econometrics, and SAT prep.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Discover Economics with Tuitioned: Online Tutoring Platform | Tuitioned",
    "headline": "Discover Economics with Tuitioned: Your Premier Online Tutoring Platform",
    "description": "Personalized 1-on-1 online Economics tutoring across Elementary, Middle School, High School, AP Economics, College, Behavioral Economics, Game Theory, Econometrics, and SAT prep.",
    "url": "https://tuition-ed.com/learn-economics",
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
        "name": "Discover Economics with Tuitioned: Your Premier Online Tutoring Platform",
        "item": "https://tuition-ed.com/learn-economics"
      }
    ]
  }
];

export default function LearnEconomicsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <SchoolTimeCourseClient courseKey="economics" />
    </>
  );
}
