import type { Metadata } from "next";
import BlogPageClient from "@/components/BlogPageClient";

export const metadata: Metadata = {
  title: "Blog — Articles, Study Guides & Parent Resources | Tuitioned",
  description: "Explore Tuitioned's latest K-12 math, NAPLAN, IGCSE, coding, and online summer camp articles reviewed by our educators.",
  keywords: ["Blog", "Articles", "Study Guides & Parent Resources", "Tuitioned Blog", "Latest Posts", "Enjoy a Free Trial on Online Classes", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/blog",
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
    title: "Blog — Articles, Study Guides & Parent Resources | Tuitioned",
    description: "Explore Tuitioned's latest K-12 math, NAPLAN, IGCSE, coding, and online summer camp articles reviewed by our educators.",
    url: "https://tuition-ed.com/blog",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Blog — Articles, Study Guides & Parent Resources | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog — Articles, Study Guides & Parent Resources | Tuitioned",
    description: "Explore Tuitioned's latest K-12 math, NAPLAN, IGCSE, coding, and online summer camp articles reviewed by our educators.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Blog — Articles, Study Guides & Parent Resources | Tuitioned",
    "headline": "Tuitioned Blog",
    "description": "Explore Tuitioned's latest K-12 math, NAPLAN, IGCSE, coding, and online summer camp articles reviewed by our educators.",
    "url": "https://tuition-ed.com/blog",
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
        "name": "Tuitioned Blog",
        "item": "https://tuition-ed.com/blog"
      }
    ]
  }
];

export default function BlogPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <BlogPageClient />
    </>
  );
}
