import type { Metadata } from "next";
import OnlineCodingTutorsPageClient from "@/components/OnlineCodingTutorsPageClient";

export const metadata: Metadata = {
  title: "Learn with Ease: Coding Mastery Starts Here — Online Coding Tutors | Tuitioned",
  description: "Master HTML, CSS, JavaScript, Python, C, C++, Java, Web & App Development, DS & Algorithms, Machine Learning, and AI with live 1-on-1 online coding tutors at Tuitioned.",
  keywords: ["Learn with Ease", "Coding Mastery Starts Here", "Online Coding Tutors", "Web Dev", "Python", "Java/C++", "AI & Machine Learning", "Online Coding Courses", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/online-coding-tutors",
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
    title: "Learn with Ease: Coding Mastery Starts Here — Online Coding Tutors | Tuitioned",
    description: "Master HTML, CSS, JavaScript, Python, C, C++, Java, Web & App Development, DS & Algorithms, Machine Learning, and AI with live 1-on-1 online coding tutors at Tuitioned.",
    url: "https://tuition-ed.com/online-coding-tutors",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Learn with Ease: Coding Mastery Starts Here — Online Coding Tutors | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Learn with Ease: Coding Mastery Starts Here — Online Coding Tutors | Tuitioned",
    description: "Master HTML, CSS, JavaScript, Python, C, C++, Java, Web & App Development, DS & Algorithms, Machine Learning, and AI with live 1-on-1 online coding tutors at Tuitioned.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Learn with Ease: Coding Mastery Starts Here — Online Coding Tutors | Tuitioned",
    "headline": "Learn with Ease: Coding Mastery Starts Here",
    "description": "Master HTML, CSS, JavaScript, Python, C, C++, Java, Web & App Development, DS & Algorithms, Machine Learning, and AI with live 1-on-1 online coding tutors at Tuitioned.",
    "url": "https://tuition-ed.com/online-coding-tutors",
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
        "name": "Learn with Ease: Coding Mastery Starts Here",
        "item": "https://tuition-ed.com/online-coding-tutors"
      }
    ]
  }
];

export default function OnlineCodingTutorsPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <OnlineCodingTutorsPageClient />
    </>
  );
}
