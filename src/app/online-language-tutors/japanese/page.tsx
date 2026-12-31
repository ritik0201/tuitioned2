import type { Metadata } from "next";
import JapaneseLanguagePageClient from "@/components/JapaneseLanguagePageClient";

export const metadata: Metadata = {
  title: "Unleash Your Potential with Tuitioned: Mastering Japanese Online | Tuitioned",
  description: "Learn Japanese online with qualified Tuitioned tutors. Beginner to Advanced courses covering Hiragana, Katakana, Kanji, and JLPT (N5–N1), BJT, JEF, and J-Test certification prep.",
  keywords: ["Unleash Your Potential with Tuitioned", "Mastering Japanese Online", "Mastering Japanese!", "JLPT (N5", "N1)", "BJT", "JEF & J-Test Exam Readiness", "Who We Are & Our Japanese Program", "Tuitioned"],
  alternates: {
    canonical: "https://tuition-ed.com/online-language-tutors/japanese",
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
    title: "Unleash Your Potential with Tuitioned: Mastering Japanese Online | Tuitioned",
    description: "Learn Japanese online with qualified Tuitioned tutors. Beginner to Advanced courses covering Hiragana, Katakana, Kanji, and JLPT (N5–N1), BJT, JEF, and J-Test certification prep.",
    url: "https://tuition-ed.com/online-language-tutors/japanese",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Unleash Your Potential with Tuitioned: Mastering Japanese Online | Tuitioned",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Unleash Your Potential with Tuitioned: Mastering Japanese Online | Tuitioned",
    description: "Learn Japanese online with qualified Tuitioned tutors. Beginner to Advanced courses covering Hiragana, Katakana, Kanji, and JLPT (N5–N1), BJT, JEF, and J-Test certification prep.",
    images: ["/online-tutoring.png"],
  },
};

const PAGE_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Unleash Your Potential with Tuitioned: Mastering Japanese Online | Tuitioned",
    "headline": "Unleash Your Potential with Tuitioned: Mastering Japanese!",
    "description": "Learn Japanese online with qualified Tuitioned tutors. Beginner to Advanced courses covering Hiragana, Katakana, Kanji, and JLPT (N5–N1), BJT, JEF, and J-Test certification prep.",
    "url": "https://tuition-ed.com/online-language-tutors/japanese",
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
        "name": "Language Mastery: Explore Our Diverse Language Courses",
        "item": "https://tuition-ed.com/online-language-tutors"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Unleash Your Potential with Tuitioned: Mastering Japanese!",
        "item": "https://tuition-ed.com/online-language-tutors/japanese"
      }
    ]
  }
];

export default function JapaneseLanguagePage() {
  return (
    <>
      {PAGE_JSON_LD.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <JapaneseLanguagePageClient />
    </>
  );
}
