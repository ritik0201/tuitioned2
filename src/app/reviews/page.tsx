import type { Metadata } from "next";
import ReviewsPageClient from "@/components/ReviewsPageClient";

export const metadata: Metadata = {
  title: "Tuitioned Reviews — Parent Testimonials & Student Feedback | Tuitioned",
  description: "Read verified Trustindex reviews and parent testimonials for Tuitioned live 1-on-1 K-12 online tutoring across the US, UK, Canada, Australia, and UAE.",
  keywords: ["Tuitioned Reviews", "Parent Testimonials & Student Feedback", "Student Success Starts With the Right Learning Environment", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/reviews",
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
    title: "Tuitioned Reviews — Parent Testimonials & Student Feedback | Tuitioned",
    description: "Read verified Trustindex reviews and parent testimonials for Tuitioned live 1-on-1 K-12 online tutoring across the US, UK, Canada, Australia, and UAE.",
    url: "https://tuition-ed.com/reviews",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Tuitioned Reviews — Parent Testimonials & Student Feedback | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tuitioned Reviews — Parent Testimonials & Student Feedback | Tuitioned",
    description: "Read verified Trustindex reviews and parent testimonials for Tuitioned live 1-on-1 K-12 online tutoring across the US, UK, Canada, Australia, and UAE.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Tuitioned Reviews — Parent Testimonials & Student Feedback | Tuitioned",
    "headline": "Tuitioned Reviews",
    "description": "Read verified Trustindex reviews and parent testimonials for Tuitioned live 1-on-1 K-12 online tutoring across the US, UK, Canada, Australia, and UAE.",
    "url": "https://tuition-ed.com/reviews",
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
        "name": "Tuitioned Reviews",
        "item": "https://tuition-ed.com/reviews"
      }
    ]
  }
];

export default function ReviewsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ReviewsPageClient />
    </>
  );
}
