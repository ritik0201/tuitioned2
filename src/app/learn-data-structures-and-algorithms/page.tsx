import type { Metadata } from "next";
import LearnDsaPageClient from "@/components/LearnDsaPageClient";

export const metadata: Metadata = {
  title: "Benefits of Choosing a Data Structures and Algorithms (DSA) Course | Tuitioned",
  description: "Master Data Structures and Algorithms online with Tuitioned — optimize time & space complexity (Big O), ace product-based coding interviews, and accelerate full-stack development.",
  keywords: ["Benefits of Choosing a Data Structures and Algorithms (DSA) Course", "Benefits of a Data Structures & Algorithms Course", "Big O Notation", "Arrays", "Hash Maps", "Trees", "Graphs", "Top 5 Benefits of Enrolling in a DSA Course", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/learn-data-structures-and-algorithms",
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
    title: "Benefits of Choosing a Data Structures and Algorithms (DSA) Course | Tuitioned",
    description: "Master Data Structures and Algorithms online with Tuitioned — optimize time & space complexity (Big O), ace product-based coding interviews, and accelerate full-stack development.",
    url: "https://tuition-ed.com/learn-data-structures-and-algorithms",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Benefits of Choosing a Data Structures and Algorithms (DSA) Course | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Benefits of Choosing a Data Structures and Algorithms (DSA) Course | Tuitioned",
    description: "Master Data Structures and Algorithms online with Tuitioned — optimize time & space complexity (Big O), ace product-based coding interviews, and accelerate full-stack development.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Benefits of Choosing a Data Structures and Algorithms (DSA) Course | Tuitioned",
    "headline": "Benefits of a Data Structures & Algorithms Course",
    "description": "Master Data Structures and Algorithms online with Tuitioned — optimize time & space complexity (Big O), ace product-based coding interviews, and accelerate full-stack development.",
    "url": "https://tuition-ed.com/learn-data-structures-and-algorithms",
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
        "name": "Benefits of a Data Structures & Algorithms Course",
        "item": "https://tuition-ed.com/learn-data-structures-and-algorithms"
      }
    ]
  }
];

export default function LearnDsaPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <LearnDsaPageClient />
    </>
  );
}
