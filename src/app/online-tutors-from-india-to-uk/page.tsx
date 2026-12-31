import type { Metadata } from "next";
import UkTutorsPageClient from "@/components/UkTutorsPageClient";

export const metadata: Metadata = {
  title: "Online Tutors from India to UK Students | Tuitioned",
  description: "Live one-to-one online tuition from India to UK students in Maths, English, and Science across KS1, KS2, KS3, GCSE, A-Level, IGCSE, CBSE, and ICSE. Book a free trial lesson today.",
  keywords: ["Online Tutors from India to UK Students", "1-on-1 Classes Tailored to Your Year Group", "Trusted Online Tutors from India", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/online-tutors-from-india-to-uk",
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
    title: "Online Tutors from India to UK Students | Tuitioned",
    description: "Live one-to-one online tuition from India to UK students in Maths, English, and Science across KS1, KS2, KS3, GCSE, A-Level, IGCSE, CBSE, and ICSE. Book a free trial lesson today.",
    url: "https://tuition-ed.com/online-tutors-from-india-to-uk",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Online Tutors from India to UK Students | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Tutors from India to UK Students | Tuitioned",
    description: "Live one-to-one online tuition from India to UK students in Maths, English, and Science across KS1, KS2, KS3, GCSE, A-Level, IGCSE, CBSE, and ICSE. Book a free trial lesson today.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Online Tutors from India to UK Students | Tuitioned",
    "headline": "Online Tutors from India to UK Students",
    "description": "Live one-to-one online tuition from India to UK students in Maths, English, and Science across KS1, KS2, KS3, GCSE, A-Level, IGCSE, CBSE, and ICSE. Book a free trial lesson today.",
    "url": "https://tuition-ed.com/online-tutors-from-india-to-uk",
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
        "name": "Online Tutors from India to UK Students",
        "item": "https://tuition-ed.com/online-tutors-from-india-to-uk"
      }
    ]
  }
];

export default function OnlineTutorsFromIndiaToUkPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <UkTutorsPageClient />
    </>
  );
}
