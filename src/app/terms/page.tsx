import type { Metadata } from "next";
import TermsPageClient from "@/components/TermsPageClient";

export const metadata: Metadata = {
  title: "Terms of Service | Tuitioned",
  description: "Terms of Service for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024, Last Updated: 26 March 2026. Review eligibility, trial lessons, fees, 24-hour cancellation, refunds, and governing law.",
  keywords: ["Terms of Service", "Tuitioned (tuition-ed.com)", "Introduction", "Services", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/terms",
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
    title: "Terms of Service | Tuitioned",
    description: "Terms of Service for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024, Last Updated: 26 March 2026. Review eligibility, trial lessons, fees, 24-hour cancellation, refunds, and governing law.",
    url: "https://tuition-ed.com/terms",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Terms of Service | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | Tuitioned",
    description: "Terms of Service for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024, Last Updated: 26 March 2026. Review eligibility, trial lessons, fees, 24-hour cancellation, refunds, and governing law.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Terms of Service | Tuitioned",
    "headline": "Terms of Service – Tuitioned (tuition-ed.com)",
    "description": "Terms of Service for Tuitioned (tuition-ed.com). Effective Date: 5 March 2024, Last Updated: 26 March 2026. Review eligibility, trial lessons, fees, 24-hour cancellation, refunds, and governing law.",
    "url": "https://tuition-ed.com/terms",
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
        "name": "Terms of Service – Tuitioned (tuition-ed.com)",
        "item": "https://tuition-ed.com/terms"
      }
    ]
  }
];

export default function TermsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <TermsPageClient />
    </>
  );
}
