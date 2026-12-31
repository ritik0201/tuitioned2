import type { Metadata } from "next";
import { Space_Grotesk, Instrument_Serif } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tuition-ed.com"),
  title: "Live K12 Online Tutoring Services | Book Private Tutors For Kids",
  description:
    "Our online tutoring services provide live lessons for K12 grades. Tuitioned's expert Indian tutors teach math, science, english, language and other subjects at affordable cost to USA and other countries.",
  keywords: [
    "Live K12 Online Tutoring Services",
    "Book Private Tutors For Kids",
    "Online Tutors from India",
    "K-12 Tutoring",
    "Math",
    "Science",
    "English",
    "Tuitioned",
  ],
  alternates: {
    canonical: "https://tuition-ed.com/",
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
    title: "Live K12 Online Tutoring Services | Book Private Tutors For Kids",
    description:
      "Our online tutoring services provide live lessons for K12 grades. Tuitioned's expert Indian tutors teach math, science, english, language and other subjects at affordable cost to USA and other countries.",
    url: "https://tuition-ed.com/",
    siteName: "Tuitioned",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/online-tutoring.png",
        alt: "Live K12 Online Tutoring Services | Book Private Tutors For Kids",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Live K12 Online Tutoring Services | Book Private Tutors For Kids",
    description:
      "Our online tutoring services provide live lessons for K12 grades. Tuitioned's expert Indian tutors teach math, science, english, language and other subjects at affordable cost to USA and other countries.",
    images: ["/online-tutoring.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const GLOBAL_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "Tuitioned",
    "url": "https://tuition-ed.com/",
    "logo": "https://tuition-ed.com/online-tutoring.png",
    "email": "contact@tuition-ed.com",
    "telephone": "+91 9211493190",
    "address": [
      {
        "@type": "PostalAddress",
        "streetAddress": "Sec -5, Dwarka",
        "addressLocality": "New Delhi",
        "postalCode": "110045",
        "addressCountry": "IN"
      },
      {
        "@type": "PostalAddress",
        "streetAddress": "1178 Broadway, 3rd Floor #3154",
        "addressLocality": "New York",
        "addressRegion": "NY",
        "postalCode": "10001",
        "addressCountry": "US"
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Tuitioned",
    "url": "https://tuition-ed.com/"
  },
  {
    "@context": "https://schema.org",
    "@type": "SiteNavigationElement",
    "name": [
      "K-12 Tutoring",
      "Online Math Tutor",
      "Online Science Tutors",
      "Online English Tutors",
      "IGCSE Tutors",
      "Coding Courses",
      "Language Courses",
      "Musical Instruments Courses",
      "Art & Crafts Courses",
      "Our Tutors",
      "Reviews",
      "Blog",
      "Contact Us"
    ],
    "url": [
      "https://tuition-ed.com/k-12-tutoring",
      "https://tuition-ed.com/math",
      "https://tuition-ed.com/science",
      "https://tuition-ed.com/english",
      "https://tuition-ed.com/igcse-tutors",
      "https://tuition-ed.com/online-coding-tutors",
      "https://tuition-ed.com/online-language-tutors",
      "https://tuition-ed.com/musical-instrument-courses",
      "https://tuition-ed.com/art-and-craft-courses",
      "https://tuition-ed.com/tutors",
      "https://tuition-ed.com/reviews",
      "https://tuition-ed.com/blog",
      "https://tuition-ed.com/contact-us"
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Tuitioned - Online Tutors from India",
    "description": "Live, personalized online tutoring for K-12 students from India. Expert Indian tutors covering all school subjects, language and skill courses across ICSE, CBSE, Common Core, UK National Curriculum, Australian Curriculum, and more.",
    "url": "https://tuition-ed.com/",
    "image": "https://tuition-ed.com/online-tutoring.png",
    "brand": {
      "@type": "Brand",
      "name": "Tuitioned"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5",
      "reviewCount": "36",
      "worstRating": "1",
      "bestRating": "5"
    },
    "review": [
      {
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": "Tanu Jindal"
        },
        "countryOfOrigin": {
          "@type": "Country",
          "name": "United Kingdom"
        },
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "worstRating": "1",
          "bestRating": "5"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Google",
          "url": "https://www.google.com"
        },
        "reviewBody": "Aditi is an incredible teacher who makes learning German fun and easy. She makes every question/doubt feel valid and she's there every step of the way of this new language learning journey."
      },
      {
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": "Himanshu Vashistha"
        },
        "countryOfOrigin": {
          "@type": "Country",
          "name": "India"
        },
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "worstRating": "1",
          "bestRating": "5"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Google",
          "url": "https://www.google.com"
        },
        "reviewBody": "Superb place led by superb people.. It's fun to see how consistently they deliver strong results for their students.. Enrolling your child at TuitionEd will definitely be a cool decision you make today."
      }
    ],
    "offers": [
      {
        "@type": "Offer",
        "name": "Pay-per-Hour (Global)",
        "price": "5.00",
        "priceCurrency": "USD",
        "description": "Flexible hourly sessions with no commitment. Book as many or as few as you need.",
        "eligibleRegion": [
          {
            "@type": "Country",
            "name": "United States"
          },
          {
            "@type": "Country",
            "name": "United Kingdom"
          },
          {
            "@type": "Country",
            "name": "Canada"
          },
          {
            "@type": "Country",
            "name": "Australia"
          },
          {
            "@type": "Country",
            "name": "India"
          }
        ],
        "availability": "https://schema.org/InStock",
        "url": "https://tuition-ed.com/",
        "priceValidUntil": "2026-12-31"
      }
    ]
  }
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable}`}
    >
      <body className={`${spaceGrotesk.className} font-sans antialiased`}>
        {GLOBAL_JSON_LD.map((schema) => (
          <script
            key={schema["@type"]}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        {children}
      </body>
    </html>
  );
}
