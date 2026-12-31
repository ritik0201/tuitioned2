import type { Metadata } from "next";
import UsaMathTutorsPageClient from "@/components/UsaMathTutorsPageClient";

export const metadata: Metadata = {
  title: "Expert Online Math Tutors from India to USA | Tuitioned",
  description: "Live 1-on-1 online math classes from India to USA starting from $8/hour. Qualified STEM tutors teaching Elementary Math, Pre-Algebra, Algebra 1 & 2, Geometry, Trigonometry, and Calculus.",
  keywords: ["Expert Online Math Tutors from India to USA", "Expert Online Math Tutors from India to USA for 1-on-1 Live Classes", "DTU & M.Sc. Certified STEM Mentors", "Learn Maths with Professional Online Math Tutors in India", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/online-tutors-from-india-to-usa",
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
    title: "Expert Online Math Tutors from India to USA | Tuitioned",
    description: "Live 1-on-1 online math classes from India to USA starting from $8/hour. Qualified STEM tutors teaching Elementary Math, Pre-Algebra, Algebra 1 & 2, Geometry, Trigonometry, and Calculus.",
    url: "https://tuition-ed.com/online-tutors-from-india-to-usa",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Expert Online Math Tutors from India to USA | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Expert Online Math Tutors from India to USA | Tuitioned",
    description: "Live 1-on-1 online math classes from India to USA starting from $8/hour. Qualified STEM tutors teaching Elementary Math, Pre-Algebra, Algebra 1 & 2, Geometry, Trigonometry, and Calculus.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Expert Online Math Tutors from India to USA | Tuitioned",
    "headline": "Expert Online Math Tutors from India to USA for 1-on-1 Live Classes",
    "description": "Live 1-on-1 online math classes from India to USA starting from $8/hour. Qualified STEM tutors teaching Elementary Math, Pre-Algebra, Algebra 1 & 2, Geometry, Trigonometry, and Calculus.",
    "url": "https://tuition-ed.com/online-tutors-from-india-to-usa",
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
        "name": "Expert Online Math Tutors from India to USA for 1-on-1 Live Classes",
        "item": "https://tuition-ed.com/online-tutors-from-india-to-usa"
      }
    ]
  }
];

export default function OnlineTutorsFromIndiaToUsaPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <UsaMathTutorsPageClient />
    </>
  );
}
