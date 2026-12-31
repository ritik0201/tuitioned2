import type { Metadata } from "next";
import PythonAdvancedPageClient from "@/components/PythonAdvancedPageClient";

export const metadata: Metadata = {
  title: "10 Benefits of Enrolling in a Python Language Online Course | Tuitioned",
  description: "Master Python Basics & Advanced with Tuitioned — covering OOP, decorators, generators, context managers, heaps/queues, and debugging in live 1-on-1 classes.",
  keywords: ["10 Benefits of Enrolling in a Python Language Online Course", "Benefits of Enrolling in a Python Online Course for Beginners & Experts", "OOP", "Decorators", "Generators", "Context Managers", "Heaps", "Top Advantages of Choosing Tuitioned’s Online Python Course", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/online-coding-tutors/python-advanced",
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
    title: "10 Benefits of Enrolling in a Python Language Online Course | Tuitioned",
    description: "Master Python Basics & Advanced with Tuitioned — covering OOP, decorators, generators, context managers, heaps/queues, and debugging in live 1-on-1 classes.",
    url: "https://tuition-ed.com/online-coding-tutors/python-advanced",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "10 Benefits of Enrolling in a Python Language Online Course | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "10 Benefits of Enrolling in a Python Language Online Course | Tuitioned",
    description: "Master Python Basics & Advanced with Tuitioned — covering OOP, decorators, generators, context managers, heaps/queues, and debugging in live 1-on-1 classes.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "10 Benefits of Enrolling in a Python Language Online Course | Tuitioned",
    "headline": "Benefits of Enrolling in a Python Online Course for Beginners & Experts",
    "description": "Master Python Basics & Advanced with Tuitioned — covering OOP, decorators, generators, context managers, heaps/queues, and debugging in live 1-on-1 classes.",
    "url": "https://tuition-ed.com/online-coding-tutors/python-advanced",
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
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Benefits of Enrolling in a Python Online Course for Beginners & Experts",
        "item": "https://tuition-ed.com/online-coding-tutors/python-advanced"
      }
    ]
  }
];

export default function PythonAdvancedCoursePage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <PythonAdvancedPageClient />
    </>
  );
}
