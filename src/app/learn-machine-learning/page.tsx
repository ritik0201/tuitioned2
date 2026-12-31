import type { Metadata } from "next";
import LearnMachineLearningPageClient from "@/components/LearnMachineLearningPageClient";

export const metadata: Metadata = {
  title: "Enroll in AI and Machine Learning Courses: Explore Benefits | Tuitioned",
  description: "Learn Python, TensorFlow, predictive modeling, NLP, Neural Networks, and AI Ethics with live 1-on-1 Tuitioned mentors. Explore top AI & ML career benefits and claim a free trial.",
  keywords: ["Enroll in AI and Machine Learning Courses", "Explore Benefits", "Enroll in AI & Machine Learning Courses", "Predictive Models", "NLP", "Pattern Recognition & Ethical AI", "Top Benefits of AI & Machine Learning", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/learn-machine-learning",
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
    title: "Enroll in AI and Machine Learning Courses: Explore Benefits | Tuitioned",
    description: "Learn Python, TensorFlow, predictive modeling, NLP, Neural Networks, and AI Ethics with live 1-on-1 Tuitioned mentors. Explore top AI & ML career benefits and claim a free trial.",
    url: "https://tuition-ed.com/learn-machine-learning",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Enroll in AI and Machine Learning Courses: Explore Benefits | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Enroll in AI and Machine Learning Courses: Explore Benefits | Tuitioned",
    description: "Learn Python, TensorFlow, predictive modeling, NLP, Neural Networks, and AI Ethics with live 1-on-1 Tuitioned mentors. Explore top AI & ML career benefits and claim a free trial.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Enroll in AI and Machine Learning Courses: Explore Benefits | Tuitioned",
    "headline": "Enroll in AI & Machine Learning Courses: Explore Benefits",
    "description": "Learn Python, TensorFlow, predictive modeling, NLP, Neural Networks, and AI Ethics with live 1-on-1 Tuitioned mentors. Explore top AI & ML career benefits and claim a free trial.",
    "url": "https://tuition-ed.com/learn-machine-learning",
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
        "name": "Enroll in AI & Machine Learning Courses: Explore Benefits",
        "item": "https://tuition-ed.com/learn-machine-learning"
      }
    ]
  }
];

export default function LearnMachineLearningPage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <LearnMachineLearningPageClient />
    </>
  );
}
