import type { Metadata } from "next";
import ContactUsPageClient from "@/components/ContactUsPageClient";

export const metadata: Metadata = {
  title: "Contact Us | Tuitioned",
  description: "Let's talk: drop us a line at Tuitioned. Reach our India office (Dwarka, Delhi) or US office (1178 Broadway, New York, NY 10001) at contact@tuition-ed.com or +91 9211493190.",
  keywords: ["Contact Us", "Let's Talk", "Drop Us a Line at Tuitioned", "Address", "Email Us", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/contact-us",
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
    title: "Contact Us | Tuitioned",
    description: "Let's talk: drop us a line at Tuitioned. Reach our India office (Dwarka, Delhi) or US office (1178 Broadway, New York, NY 10001) at contact@tuition-ed.com or +91 9211493190.",
    url: "https://tuition-ed.com/contact-us",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Contact Us | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Tuitioned",
    description: "Let's talk: drop us a line at Tuitioned. Reach our India office (Dwarka, Delhi) or US office (1178 Broadway, New York, NY 10001) at contact@tuition-ed.com or +91 9211493190.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Contact Us | Tuitioned",
    "headline": "Let's Talk: Drop Us a Line at Tuitioned",
    "description": "Let's talk: drop us a line at Tuitioned. Reach our India office (Dwarka, Delhi) or US office (1178 Broadway, New York, NY 10001) at contact@tuition-ed.com or +91 9211493190.",
    "url": "https://tuition-ed.com/contact-us",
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
        "name": "Let's Talk: Drop Us a Line at Tuitioned",
        "item": "https://tuition-ed.com/contact-us"
      }
    ]
  }
];

export default function ContactUsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ContactUsPageClient />
    </>
  );
}
