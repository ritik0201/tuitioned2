import type { Metadata } from "next";
import ArtAndCraftCoursesPageClient from "@/components/ArtAndCraftCoursesPageClient";

export const metadata: Metadata = {
  title: "Crafting Dreams: Unleash Your Creativity with Art and Crafts | Tuitioned",
  description: "Explore live 1-on-1 online Art and Crafts courses at Tuitioned — Drawing, Sketching, Origami, and Oil Painting with personalized guidance and a free trial class.",
  keywords: ["Crafting Dreams", "Unleash Your Creativity with Art and Crafts", "Drawing", "Sketching", "Origami", "Oil Painting", "Art & Crafts Courses", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/art-and-craft-courses",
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
    title: "Crafting Dreams: Unleash Your Creativity with Art and Crafts | Tuitioned",
    description: "Explore live 1-on-1 online Art and Crafts courses at Tuitioned — Drawing, Sketching, Origami, and Oil Painting with personalized guidance and a free trial class.",
    url: "https://tuition-ed.com/art-and-craft-courses",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Crafting Dreams: Unleash Your Creativity with Art and Crafts | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Crafting Dreams: Unleash Your Creativity with Art and Crafts | Tuitioned",
    description: "Explore live 1-on-1 online Art and Crafts courses at Tuitioned — Drawing, Sketching, Origami, and Oil Painting with personalized guidance and a free trial class.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Crafting Dreams: Unleash Your Creativity with Art and Crafts | Tuitioned",
    "headline": "Crafting Dreams: Unleash Your Creativity with Art and Crafts",
    "description": "Explore live 1-on-1 online Art and Crafts courses at Tuitioned — Drawing, Sketching, Origami, and Oil Painting with personalized guidance and a free trial class.",
    "url": "https://tuition-ed.com/art-and-craft-courses",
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
        "name": "Crafting Dreams: Unleash Your Creativity with Art and Crafts",
        "item": "https://tuition-ed.com/art-and-craft-courses"
      }
    ]
  }
];

export default function ArtAndCraftCoursesPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ArtAndCraftCoursesPageClient />
    </>
  );
}
