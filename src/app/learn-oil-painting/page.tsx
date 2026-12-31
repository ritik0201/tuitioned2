import type { Metadata } from "next";
import LearnOilPaintingPageClient from "@/components/LearnOilPaintingPageClient";

export const metadata: Metadata = {
  title: "Tuitioned: Online Tutoring for Oil Painting | Tuitioned",
  description: "Live 1-on-1 online oil painting tutoring with professional artists at Tuitioned. Master color theory, brushwork, glazing, scumbling, fat over lean, and alla prima across 5 structured modules.",
  keywords: ["Tuitioned", "Online Tutoring for Oil Painting", "Color Theory", "Brushwork", "Glazing", "Scumbling & Alla Prima", "A Timeless Medium for Vibrant", "Textured Expression"],
  alternates: {
    canonical: "https://tuition-ed.com/learn-oil-painting",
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
    title: "Tuitioned: Online Tutoring for Oil Painting | Tuitioned",
    description: "Live 1-on-1 online oil painting tutoring with professional artists at Tuitioned. Master color theory, brushwork, glazing, scumbling, fat over lean, and alla prima across 5 structured modules.",
    url: "https://tuition-ed.com/learn-oil-painting",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Tuitioned: Online Tutoring for Oil Painting | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tuitioned: Online Tutoring for Oil Painting | Tuitioned",
    description: "Live 1-on-1 online oil painting tutoring with professional artists at Tuitioned. Master color theory, brushwork, glazing, scumbling, fat over lean, and alla prima across 5 structured modules.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Tuitioned: Online Tutoring for Oil Painting | Tuitioned",
    "headline": "Tuitioned: Online Tutoring for Oil Painting",
    "description": "Live 1-on-1 online oil painting tutoring with professional artists at Tuitioned. Master color theory, brushwork, glazing, scumbling, fat over lean, and alla prima across 5 structured modules.",
    "url": "https://tuition-ed.com/learn-oil-painting",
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
        "name": "Tuitioned: Online Tutoring for Oil Painting",
        "item": "https://tuition-ed.com/learn-oil-painting"
      }
    ]
  }
];

export default function LearnOilPaintingPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <LearnOilPaintingPageClient />
    </>
  );
}
