import type { Metadata } from "next";
import LearnOrigamiPageClient from "@/components/LearnOrigamiPageClient";

export const metadata: Metadata = {
  title: "Master the Art of Origami with Tuitioned: Online Tutoring at Its Best | Tuitioned",
  description: "Live 1-on-1 online Origami classes with experienced tutors at Tuitioned. Explore Traditional, Modular, Wet-folding, Kirigami, Pureland, Action Origami, and Tessellations. Claim a free trial.",
  keywords: ["Master the Art of Origami with Tuitioned", "Online Tutoring at Its Best", "From simple foundational folds to intricate geometric paper sculpture", "Making Origami Accessible to Every Age & Skill Level", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/learn-origami",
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
    title: "Master the Art of Origami with Tuitioned: Online Tutoring at Its Best | Tuitioned",
    description: "Live 1-on-1 online Origami classes with experienced tutors at Tuitioned. Explore Traditional, Modular, Wet-folding, Kirigami, Pureland, Action Origami, and Tessellations. Claim a free trial.",
    url: "https://tuition-ed.com/learn-origami",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Master the Art of Origami with Tuitioned: Online Tutoring at Its Best | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Master the Art of Origami with Tuitioned: Online Tutoring at Its Best | Tuitioned",
    description: "Live 1-on-1 online Origami classes with experienced tutors at Tuitioned. Explore Traditional, Modular, Wet-folding, Kirigami, Pureland, Action Origami, and Tessellations. Claim a free trial.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Master the Art of Origami with Tuitioned: Online Tutoring at Its Best | Tuitioned",
    "headline": "Master the Art of Origami with Tuitioned: Online Tutoring at Its Best",
    "description": "Live 1-on-1 online Origami classes with experienced tutors at Tuitioned. Explore Traditional, Modular, Wet-folding, Kirigami, Pureland, Action Origami, and Tessellations. Claim a free trial.",
    "url": "https://tuition-ed.com/learn-origami",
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
        "name": "Master the Art of Origami with Tuitioned: Online Tutoring at Its Best",
        "item": "https://tuition-ed.com/learn-origami"
      }
    ]
  }
];

export default function LearnOrigamiPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <LearnOrigamiPageClient />
    </>
  );
}
