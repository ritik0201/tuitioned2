import type { Metadata } from "next";
import LearnArtificialIntelligencePageClient from "@/components/LearnArtificialIntelligencePageClient";

export const metadata: Metadata = {
  title: "Online Artificial Intelligence Coding Tutoring Service by Tuitioned | Tuitioned",
  description: "Master Artificial Intelligence online with live 1-on-1 Tuitioned mentors. Cover AI basics, Machine Learning, Deep Learning, Neural Networks, NLP, Computer Vision, RL, and AI Ethics.",
  keywords: ["Online Artificial Intelligence Coding Tutoring Service by Tuitioned", "Online Artificial Intelligence Coding Tutoring by Tuitioned", "Deep Learning", "Neural Networks", "NLP", "Vision", "Ethics", "Learn From Industry AI Mentors", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/learn-artificial-intelligence",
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
    title: "Online Artificial Intelligence Coding Tutoring Service by Tuitioned | Tuitioned",
    description: "Master Artificial Intelligence online with live 1-on-1 Tuitioned mentors. Cover AI basics, Machine Learning, Deep Learning, Neural Networks, NLP, Computer Vision, RL, and AI Ethics.",
    url: "https://tuition-ed.com/learn-artificial-intelligence",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Online Artificial Intelligence Coding Tutoring Service by Tuitioned | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Artificial Intelligence Coding Tutoring Service by Tuitioned | Tuitioned",
    description: "Master Artificial Intelligence online with live 1-on-1 Tuitioned mentors. Cover AI basics, Machine Learning, Deep Learning, Neural Networks, NLP, Computer Vision, RL, and AI Ethics.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Online Artificial Intelligence Coding Tutoring Service by Tuitioned | Tuitioned",
    "headline": "Online Artificial Intelligence Coding Tutoring by Tuitioned",
    "description": "Master Artificial Intelligence online with live 1-on-1 Tuitioned mentors. Cover AI basics, Machine Learning, Deep Learning, Neural Networks, NLP, Computer Vision, RL, and AI Ethics.",
    "url": "https://tuition-ed.com/learn-artificial-intelligence",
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
        "name": "Online Artificial Intelligence Coding Tutoring by Tuitioned",
        "item": "https://tuition-ed.com/learn-artificial-intelligence"
      }
    ]
  }
];

export default function LearnArtificialIntelligencePage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <LearnArtificialIntelligencePageClient />
    </>
  );
}
