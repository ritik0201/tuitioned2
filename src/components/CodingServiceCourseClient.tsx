"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Accessibility,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Code2,
  CreditCard,
  FileText,
  GraduationCap,
  Handshake,
  Headphones,
  Laptop,
  Mail,
  MessageCircle,
  MousePointer2,
  Newspaper,
  Sparkles,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";

export type CodingServiceKey = "css" | "html" | "python-basic" | "c-and-java";

interface ServiceCourseConfig {
  slug: string;
  breadcrumbLabel: string;
  offerText: string;
  heroTitlePrefix: string;
  heroHighlight: string;
  heroTitleSuffix: string;
  heroLead: string;
  heroScenes: readonly {
    id: string;
    gridBg: string;
    pillText: string;
    subText: string;
    cursorText: string;
    cursorBg: string;
  }[];
  marqueeItems: readonly string[];
  aboutVision: string;
  aboutTeam: string;
  serviceIntro: string;
  serviceHighlights: readonly { title: string; desc: string; bg: string }[];
  syllabusTitle: string;
  syllabusNote: string;
  syllabusModules: readonly { title: string; desc: string }[];
  interactiveMethods: readonly { title: string; desc: string }[];
  supportItems: readonly { title: string; desc: string }[];
  certificationIntro: string;
  certificationSteps: readonly { title: string; desc: string }[];
  pricingNote: string;
  pricingPlans: readonly { title: string; desc: string }[];
  freeTrialHighlight: string;
  freeTrialBullets: readonly string[];
  tutorHighlights: readonly { title: string; desc: string }[];
  partnerships: readonly { title: string; desc: string }[];
  careerGuidance: readonly { title: string; desc: string }[];
  accessibilityItems: readonly { title: string; desc: string }[];
  blogTopics: readonly { title: string; desc: string }[];
  newsletterBullets: readonly { title: string; desc: string }[];
  contactChannels: readonly { title: string; desc: string }[];
}

const SERVICE_CONFIGS: Record<CodingServiceKey, ServiceCourseConfig> = {
  css: {
    slug: "/online-coding-tutors/css",
    breadcrumbLabel: "CSS",
    offerText: "Enjoy a free trial on an exclusive CSS course",
    heroTitlePrefix: "Online ",
    heroHighlight: "CSS Tutoring",
    heroTitleSuffix: " Service by Tuitioned",
    heroLead:
      "Master Cascading Style Sheets (CSS) through personalized 1-on-1 online tuition — from selectors, Flexbox, and Grid layouts to responsive media queries, animations, and hands-on portfolio projects.",
    heroScenes: [
      {
        id: "css-blue",
        gridBg: "#BAE6FD",
        pillText: "Flexbox · Grid · Responsive UI",
        subText: "Live 1-on-1 CSS coding sessions with immediate feedback",
        cursorText: "Free CSS Trial",
        cursorBg: "#FF4422",
      },
      {
        id: "css-lav",
        gridBg: "#d9c9ff",
        pillText: "Project-Based Learning",
        subText: "Master animations, transitions, transforms & modern layouts",
        cursorText: "Verified Certificate",
        cursorBg: "#1f4fff",
      },
      {
        id: "css-gold",
        gridBg: "#FEF08A",
        pillText: "WCAG Accessible Platform",
        subText: "Tailored 1-on-1 pacing for beginners & aspiring front-end devs",
        cursorText: "Career Support Included",
        cursorBg: "#059669",
      },
    ],
    marqueeItems: [
      "ONLINE CSS TUTORING SERVICE BY TUITIONED",
      "SELECTORS · BOX MODEL · FLEXBOX · CSS GRID",
      "RESPONSIVE MEDIA QUERIES & ANIMATIONS",
      "LIVE 1-ON-1 CODING & PRACTICAL PROJECTS",
      "VERIFIED CERTIFICATE & CAREER GUIDANCE",
      "CLAIM YOUR FREE CSS TRIAL TODAY",
    ],
    aboutVision:
      "At Tuitioned, we are more than just a platform — we are a community of passionate educators and learners built around making high-quality coding education accessible everywhere.",
    aboutTeam:
      "Experienced educators, talented developers, and dedicated support staff working together so every student masters CSS and reaches their full potential.",
    serviceIntro:
      "Welcome to our CSS Tutoring Service, a specialized program designed to help you master Cascading Style Sheets (CSS) and apply styling concepts to real-world websites.",
    serviceHighlights: [
      {
        title: "Comprehensive Coverage",
        desc: "Covers everything from CSS syntax basics to Flexbox, Grid, media queries, and animations — suited for beginners and advancing developers alike.",
        bg: "bg-white",
      },
      {
        title: "Experienced Tutors",
        desc: "Professionals passionate about web styling who explain concepts clearly and coach you on applying them cleanly in real projects.",
        bg: "bg-lav2",
      },
      {
        title: "Personalized Learning",
        desc: "Tailored one-on-one pacing so your tutor adapts explanations directly to your learning style and project goals.",
        bg: "bg-[#FFF4CC]",
      },
      {
        title: "Practical Projects",
        desc: "Hands-on layout and responsive design projects that solidify your skills and expand your developer portfolio.",
        bg: "bg-[#ECFCCB]",
      },
    ],
    syllabusTitle: "CSS Course Content",
    syllabusNote:
      "Each module includes clear learning outcomes plus video lectures, interactive coding exercises, and project assignments.",
    syllabusModules: [
      {
        title: "Basics of CSS",
        desc: "Understand the syntax and structure of CSS and how to link stylesheets cleanly to HTML.",
      },
      {
        title: "Selectors, Properties & Values",
        desc: "Master CSS selectors, cascade specificity, properties, typography, colors, and values to style pages precisely.",
      },
      {
        title: "Layout Techniques",
        desc: "Build modern, structured layouts using CSS Flexbox and CSS Grid.",
      },
      {
        title: "Responsive Design",
        desc: "Adapt websites seamlessly across mobile, tablet, and desktop screen sizes using media queries.",
      },
      {
        title: "Advanced CSS Features",
        desc: "Dive into keyframe animations, smooth transitions, and 2D/3D transforms.",
      },
    ],
    interactiveMethods: [
      {
        title: "Live Coding Sessions",
        desc: "Write CSS live alongside your tutor, preview browser rendering in real time, and get immediate feedback.",
      },
      {
        title: "Project-Based Learning",
        desc: "Apply styling techniques across practical multi-section page projects built for real-world portfolios.",
      },
      {
        title: "Peer Interaction",
        desc: "Share design patterns, exchange ideas, and collaborate inside our student community.",
      },
      {
        title: "Interactive Quizzes",
        desc: "Check selector specificity and layout intuition with instant-feedback interactive quizzes.",
      },
    ],
    supportItems: [
      {
        title: "One-on-One Tutoring",
        desc: "Dedicated tutors help debug tricky layouts, answer questions, and review your stylesheets.",
      },
      {
        title: "Community Forums",
        desc: "Showcase designs, ask styling questions, and learn from peers across the Tuitioned community.",
      },
      {
        title: "Dedicated Support Team",
        desc: "24/7 technical and academic support ready to resolve platform or scheduling needs.",
      },
      {
        title: "Learning Resources",
        desc: "Downloadable reference sheets, video walkthroughs, and practical CSS tips.",
      },
    ],
    certificationIntro:
      "Upon completing the CSS Tutoring Service, earn an employer-recognized Tuitioned certificate backed by a unique verification code.",
    certificationSteps: [
      {
        title: "Recognition",
        desc: "Recognized by tech employers as proof of modern front-end CSS skills.",
      },
      {
        title: "Verification",
        desc: "Every certificate carries a unique verification code employers can validate directly.",
      },
      {
        title: "Achievement",
        desc: "Highlights your completed responsive projects and mastery of layout and styling systems.",
      },
    ],
    pricingNote:
      "All plans include 1-on-1 CSS tutoring, materials, quizzes, student support, and completion certification, backed by flexible payment methods and transparent cancellation.",
    pricingPlans: [
      {
        title: "Flexible Pricing",
        desc: "Options tailored to single-course learners and ongoing multi-month web design tracks.",
      },
      {
        title: "Subscription Plans",
        desc: "Monthly, quarterly, and annual plans offering access across courses with multi-month savings.",
      },
      {
        title: "What’s Included",
        desc: "1-on-1 live mentoring, course exercises, interactive sessions, support, and certification.",
      },
      {
        title: "Payment & Cancellation",
        desc: "Accepts credit/debit cards and digital wallets with a transparent cancel-anytime policy.",
      },
    ],
    freeTrialHighlight:
      "Try our CSS Tutoring Service with zero obligation — preview course modules and experience live 1-on-1 instruction firsthand.",
    freeTrialBullets: [
      "Access to preview CSS course materials and curriculum quality",
      "Experience our tutors’ clear, step-by-step teaching style live",
      "Zero commitment or obligation — cancel anytime",
      "Quick free trial sign-up through our online trial page",
    ],
    tutorHighlights: [
      {
        title: "Introduction to Tutors",
        desc: "Browse tutor backgrounds, credentials, and front-end teaching philosophies before starting.",
      },
      {
        title: "Qualifications",
        desc: "Experienced CSS professionals bringing real-world web engineering insight into every class.",
      },
      {
        title: "Teaching Philosophy",
        desc: "Personalized, interactive instruction focused on responsive layout clarity and clean code.",
      },
      {
        title: "Availability",
        desc: "Flexible scheduling across global time zones aligned to your routine.",
      },
    ],
    partnerships: [
      {
        title: "Educational Partnerships",
        desc: "Collaborations with educational institutions keeping our CSS curriculum structured and industry-current.",
      },
      {
        title: "Tech Company Partnerships",
        desc: "Industry links delivering real-world engineering insights, project benchmarks, and internship pathways.",
      },
      {
        title: "Benefits to Students",
        desc: "Access curated resources and practical career readiness ahead of entry into tech teams.",
      },
    ],
    careerGuidance: [
      {
        title: "Career Counseling",
        desc: "Set realistic front-end developer goals and map out your next portfolio steps.",
      },
      {
        title: "Resume Building",
        desc: "Highlight responsive CSS layouts and UI projects so hiring managers notice your portfolio.",
      },
      {
        title: "Interview Preparation",
        desc: "Mock interviews covering box model, Flexbox/Grid, specificity, and responsive design challenges.",
      },
      {
        title: "Job Placement Assistance",
        desc: "Guidance applying for openings shared across partner tech teams and success stories.",
      },
    ],
    accessibilityItems: [
      {
        title: "Platform Accessibility",
        desc: "Designed around WCAG accessibility guidelines for a comfortable experience for all learners.",
      },
      {
        title: "Accessible Content",
        desc: "Video lectures include closed captions alongside clearly structured exercise guides.",
      },
      {
        title: "Assistive Technologies",
        desc: "Compatible with screen readers and speech recognition tools.",
      },
      {
        title: "Keyboard Navigation",
        desc: "Full keyboard navigation support paired with responsive accessibility help.",
      },
    ],
    blogTopics: [
      {
        title: "Coding Articles & Learning Tips",
        desc: "In-depth guides on CSS Grid, Flexbox patterns, and smart styling workflows.",
      },
      {
        title: "Industry Trends & Tutor Insights",
        desc: "Modern web UI practices, developer advice, and real student CSS journeys.",
      },
    ],
    newsletterBullets: [
      {
        title: "Latest Updates & Exclusive Offers",
        desc: "Course launches, curriculum updates, special discounts, and subscriber perks.",
      },
      {
        title: "Learning Resources & Success Stories",
        desc: "Curated CSS tips, industry insights, and inspiring student career milestones.",
      },
    ],
    contactChannels: [
      {
        title: "24-Hour Typical Response",
        desc: "Reach us via email or our website contact form — customer support responds promptly.",
      },
      {
        title: "Technical Support & Feedback",
        desc: "Dedicated help for platform setup plus open channels for course feedback.",
      },
    ],
  },
  html: {
    slug: "/online-coding-tutors/html",
    breadcrumbLabel: "HTML",
    offerText: "Enjoy a free trial on an exclusive HTML 5 course",
    heroTitlePrefix: "Online ",
    heroHighlight: "HTML 5 Tutoring",
    heroTitleSuffix: " Service by Tuitioned",
    heroLead:
      "Master HTML 5 as the structural backbone of modern web development through live 1-on-1 tutoring — from DOCTYPE, semantic tags, forms, and multimedia to Canvas, Drag-and-Drop, and Geolocation APIs.",
    heroScenes: [
      {
        id: "html-gold",
        gridBg: "#FEF08A",
        pillText: "Semantic HTML5 & APIs",
        subText: "Tags, forms, multimedia, Canvas & Drag-and-Drop in live classes",
        cursorText: "Free HTML 5 Trial",
        cursorBg: "#FF4422",
      },
      {
        id: "html-blue",
        gridBg: "#BAE6FD",
        pillText: "1-on-1 Code Reviews",
        subText: "Learn how HTML 5 pairs seamlessly with CSS and JavaScript",
        cursorText: "Final Project Cert",
        cursorBg: "#1f4fff",
      },
      {
        id: "html-lime",
        gridBg: "#A3FF66",
        pillText: "Accessible First Coding",
        subText: "Screen reader & keyboard-friendly learning experience",
        cursorText: "1st Module Free",
        cursorBg: "#059669",
      },
    ],
    marqueeItems: [
      "ONLINE HTML 5 TUTORING SERVICE BY TUITIONED",
      "TAGS · SEMANTIC ELEMENTS · FORMS · TABLES · MULTIMEDIA",
      "HTML 5 APIS: CANVAS · DRAG & DROP · GEOLOCATION",
      "LIVE 1-ON-1 CODING & TUTOR CODE REVIEWS",
      "INDUSTRY-RECOGNIZED CERTIFICATION & CAREER GUIDANCE",
      "START YOUR FREE HTML 5 TRIAL TODAY",
    ],
    aboutVision:
      "Our journey began with a clear vision: making coding education accessible, engaging, and effective worldwide — empowering beginners and builders to master HTML 5 step by step.",
    aboutTeam:
      "Experienced educators, passionate web developers, and dedicated support mentors fostering curiosity, creativity, and coding confidence.",
    serviceIntro:
      "Go beyond memorizing syntax — understand how HTML 5 forms the semantic backbone of the web and interacts with CSS and JavaScript to power dynamic applications.",
    serviceHighlights: [
      {
        title: "Undivided 1-on-1 Attention",
        desc: "Personalized sessions adapted smoothly to your learning speed and web development goals.",
        bg: "bg-white",
      },
      {
        title: "Structural Web Thinking",
        desc: "Learn how HTML 5 connects cleanly with CSS styling and JavaScript interactivity.",
        bg: "bg-lav2",
      },
      {
        title: "Exercises in Every Module",
        desc: "Reinforce every tag and API immediately through guided practice exercises and mini-pages.",
        bg: "bg-[#FFF4CC]",
      },
      {
        title: "Portfolio-Ready Pages",
        desc: "Submit a real HTML 5 final project reviewed directly by experienced web mentors.",
        bg: "bg-[#ECFCCB]",
      },
    ],
    syllabusTitle: "HTML 5 Course Content",
    syllabusNote:
      "Every module concludes with exercises and projects so you can build complete, semantic web pages with confidence.",
    syllabusModules: [
      {
        title: "Basics of HTML 5",
        desc: "Understand clean HTML 5 syntax, opening/closing tags, and core element attributes.",
      },
      {
        title: "HTML 5 Document Structure",
        desc: "Master DOCTYPE declarations, head metadata, body landmarks, and structured sections.",
      },
      {
        title: "HTML 5 Elements",
        desc: "Deep dive into accessible forms, inputs, tables, lists, hyperlinks, and responsive images.",
      },
      {
        title: "HTML 5 Semantics",
        desc: "Use semantic tags (header, nav, main, article, footer) for accessibility, SEO, and clarity.",
      },
      {
        title: "Multimedia in HTML 5",
        desc: "Embed native audio, video, tracks, and modern media containers cleanly.",
      },
      {
        title: "HTML 5 APIs",
        desc: "Explore browser APIs including HTML5 Canvas, Drag and Drop, and Geolocation.",
      },
    ],
    interactiveMethods: [
      {
        title: "Live Coding Sessions",
        desc: "Code HTML 5 markup in real time alongside your tutor during 1-on-1 live classes.",
      },
      {
        title: "Interactive Exercises",
        desc: "Apply document structures immediately in hands-on drills with instant tutor feedback.",
      },
      {
        title: "Project-Based Learning",
        desc: "Construct complete multi-page HTML 5 websites from wireframes to deployment.",
      },
      {
        title: "Tutor Code Review",
        desc: "Detailed markup reviews spotlighting semantic improvements, clean structure, and best practices.",
      },
    ],
    supportItems: [
      {
        title: "Dedicated Tutors",
        desc: "Mentors clear doubts on markup, forms, and APIs and provide continuous feedback.",
      },
      {
        title: "Community Support",
        desc: "Exchange ideas, showcase projects, and troubleshoot alongside fellow coders.",
      },
      {
        title: "Additional Resources",
        desc: "Tag cheat sheets, extra coding exercises, and curated reading lists.",
      },
    ],
    certificationIntro:
      "Validate your mastery of HTML 5 with Tuitioned’s end-of-course assessment and project-reviewed certification.",
    certificationSteps: [
      {
        title: "Final Assessment",
        desc: "Evaluates semantic HTML 5 understanding and real-world problem solving.",
      },
      {
        title: "Project Submission",
        desc: "Submit a complete HTML 5 capstone project reviewed directly by our expert tutors.",
      },
      {
        title: "Industry-Recognized Certificate",
        desc: "Awarded upon passing both assessment and project review to boost your developer resume.",
      },
    ],
    pricingNote:
      "Accepts credit cards, debit cards, and digital wallets with a transparent cancel-anytime subscription policy — reach out anytime for budget-friendly tutoring plans.",
    pricingPlans: [
      {
        title: "Transparent Plans",
        desc: "Budget-friendly tutoring plans tailored around your weekly schedule and coding goals.",
      },
      {
        title: "Free Trial First Module",
        desc: "Access module one, a 1-on-1 session, interactive exercises, and community access with no commitment.",
      },
      {
        title: "Flexible Cancellation",
        desc: "Cancel anytime under a clear, straightforward subscription policy.",
      },
    ],
    freeTrialHighlight:
      "Experience Tuitioned’s 1-on-1 approach and interactive curriculum with zero hidden charges — continue only if satisfied.",
    freeTrialBullets: [
      "Access to the first module of our HTML 5 course",
      "One live 1-on-1 tutoring session with an HTML mentor",
      "Access to interactive exercises and community support",
      "Zero hidden charges — subscribe only when ready",
    ],
    tutorHighlights: [
      {
        title: "Educational & Coding Background",
        desc: "Verified academic training and real production web development experience.",
      },
      {
        title: "HTML 5 Specialization",
        desc: "Mentors specializing in semantic web architecture, forms, accessibility, and browser APIs.",
      },
      {
        title: "Mentoring Philosophy",
        desc: "Patient, hands-on coaching helping you think like a confident web developer.",
      },
    ],
    partnerships: [
      {
        title: "Industry-Relevant Curriculum",
        desc: "Co-aligned with tech partners so your HTML 5 skills reflect modern web standards.",
      },
      {
        title: "Internship Opportunities",
        desc: "Academic partner channels helping students apply HTML 5 skills in real scenarios.",
      },
      {
        title: "Guest Lectures",
        desc: "Talks and insights from practicing engineers on practical web applications.",
      },
    ],
    careerGuidance: [
      {
        title: "Career Counseling",
        desc: "Chart clear steps from HTML 5 to CSS, JavaScript, and full-stack web roles.",
      },
      {
        title: "Resume Building",
        desc: "Showcase semantic markup and deployed web pages cleanly to tech recruiters.",
      },
      {
        title: "Interview Preparation",
        desc: "Practice technical interviews covering HTML5 semantics, forms, accessibility, and APIs.",
      },
      {
        title: "Job Placement Support",
        desc: "Guidance connecting portfolio-ready coders with hiring partner opportunities.",
      },
    ],
    accessibilityItems: [
      {
        title: "Screen Reader Compatibility",
        desc: "Tested cleanly with popular screen readers for visually impaired learners.",
      },
      {
        title: "Keyboard Navigation",
        desc: "Complete keyboard-accessible workflows across lessons and exercises.",
      },
      {
        title: "Adjustable Font Sizes & Colors",
        desc: "Customize reading comfort directly to match visual preferences.",
      },
      {
        title: "Closed Captioning",
        desc: "Included across instructional video resources.",
      },
    ],
    blogTopics: [
      {
        title: "Coding Tutorials & Industry Trends",
        desc: "Step-by-step HTML 5 guides alongside modern web development workflows.",
      },
      {
        title: "Interview Tips & Career Guidance",
        desc: "Actionable preparation posts for junior web developer roles.",
      },
    ],
    newsletterBullets: [
      {
        title: "Course Updates & Blog Highlights",
        desc: "Fresh HTML 5 tutorials, new curriculum updates, and curated reads.",
      },
      {
        title: "Special Offers & Coding Tips",
        desc: "Exclusive subscriber discounts plus practical weekly web dev tips.",
      },
    ],
    contactChannels: [
      {
        title: "Email, Phone & Live Chat",
        desc: "Reach customer service via email, working-hours phone line, or instant live chat.",
      },
      {
        title: "Social Channels & Feedback",
        desc: "Stay connected and share suggestions to help shape future modules.",
      },
    ],
  },
  "python-basic": {
    slug: "/online-coding-tutors/python-basic",
    breadcrumbLabel: "Python Basics",
    offerText: "Enjoy a free trial on an exclusive Python Basics course",
    heroTitlePrefix: "Online ",
    heroHighlight: "Python Basics",
    heroTitleSuffix: " Tutoring Service by Tuitioned",
    heroLead:
      "Start coding from scratch with Python’s clean, readable syntax — covering variables, loops, functions, lists/dictionaries, file I/O, and error handling through live 1-on-1 mentorship and real coding projects.",
    heroScenes: [
      {
        id: "pyb-lime",
        gridBg: "#A3FF66",
        pillText: "7-Day Free Trial (No Card)",
        subText: "7 structured modules from Python syntax to Error Handling",
        cursorText: "Beginner Friendly",
        cursorBg: "#FF4422",
      },
      {
        id: "pyb-gold",
        gridBg: "#FEF08A",
        pillText: "Real-World Python Projects",
        subText: "Build data scripts, mini-games & portfolio exercises",
        cursorText: "CS Degree Tutors",
        cursorBg: "#1f4fff",
      },
      {
        id: "pyb-lav",
        gridBg: "#d9c9ff",
        pillText: "Monthly · Quarterly · Annual",
        subText: "Full curriculum access, forums & completion certificate",
        cursorText: "24/7 Code Support",
        cursorBg: "#059669",
      },
    ],
    marqueeItems: [
      "ONLINE PYTHON BASICS TUTORING SERVICE",
      "SYNTAX · VARIABLES · CONTROL STRUCTURES · FUNCTIONS",
      "LISTS · TUPLES · DICTIONARIES · FILE I/O · ERROR HANDLING",
      "INTERACTIVE CODING EXERCISES & MINI-GAMES",
      "7-DAY FREE TRIAL — NO CREDIT CARD REQUIRED",
      "CERTIFICATE OF COMPLETION & CAREER SUPPORT",
    ],
    aboutVision:
      "Born from a simple idea that everyone deserves the chance to learn coding — now trusted worldwide for 1-on-1 online tutoring across foundational programming subjects.",
    aboutTeam:
      "Experienced computer science educators and technologists united around personalized pacing and confidence-building mentorship.",
    serviceIntro:
      "Designed for beginners starting from zero as well as coders adding Python — taking you from clean syntax and logic to writing real scripts and portfolio projects.",
    serviceHighlights: [
      {
        title: "Beginner-Friendly Readability",
        desc: "Python’s intuitive syntax removes friction so you focus cleanly on problem solving.",
        bg: "bg-white",
      },
      {
        title: "Power Across Tech",
        desc: "The exact foundation used in web apps, data analysis, automation, and artificial intelligence.",
        bg: "bg-lav2",
      },
      {
        title: "Learning by Doing",
        desc: "Every module includes instant-feedback coding exercises, quizzes, and hands-on scripts.",
        bg: "bg-[#FFF4CC]",
      },
      {
        title: "Real-World Final Projects",
        desc: "Build real Python mini-games and dataset scripts to showcase in your coding portfolio.",
        bg: "bg-[#ECFCCB]",
      },
    ],
    syllabusTitle: "Python Basics Detailed Syllabus (7 Modules)",
    syllabusNote:
      "Includes interactive real-time feedback modules plus end-of-course real-world coding projects.",
    syllabusModules: [
      {
        title: "1. Introduction to Python",
        desc: "Understand why Python matters globally alongside fundamental syntax and semantics.",
      },
      {
        title: "2. Data Types and Variables",
        desc: "Work cleanly with strings, integers, floats, booleans, and variable assignments.",
      },
      {
        title: "3. Control Structures",
        desc: "Direct program flow with conditional statements (if/elif/else) and for/while loops.",
      },
      {
        title: "4. Functions and Modules",
        desc: "Write reusable functions and import Python modules to organize clean code.",
      },
      {
        title: "5. Data Structures",
        desc: "Store and manipulate structured data using Python lists, tuples, and dictionaries.",
      },
      {
        title: "6. File I/O",
        desc: "Read from and write to external files cleanly in Python scripts.",
      },
      {
        title: "7. Error Handling",
        desc: "Handle runtime errors and exceptions safely for reliable programs.",
      },
    ],
    interactiveMethods: [
      {
        title: "Interactive Coding Exercises",
        desc: "Instant-feedback challenges catch logic or syntax bugs cleanly in real time.",
      },
      {
        title: "Dataset & Mini-Game Practice",
        desc: "Write Python scripts analyzing datasets or build fun games using built-in functions.",
      },
      {
        title: "Improved Knowledge Retention",
        desc: "Active hands-on problem solving locks concepts in far faster than passive lectures.",
      },
      {
        title: "Brochure & Project Templates",
        desc: "Download our detailed Python Basics syllabus brochure and guided starter labs.",
      },
    ],
    supportItems: [
      {
        title: "Tutor Availability",
        desc: "Instructors remain a message away whenever you hit a tricky bug or need project feedback.",
      },
      {
        title: "Peer Community Support",
        desc: "Collaborate inside Python community forums — share solutions, tips, and milestones.",
      },
      {
        title: "Additional Learning Resources",
        desc: "Curated reading guides and extra practice drills deepen Python fluency.",
      },
    ],
    certificationIntro:
      "Pass the final practical assessment upon finishing Python Basics to earn your industry-recognized certificate of completion.",
    certificationSteps: [
      {
        title: "Final Practical Assessment",
        desc: "Demonstrates understanding across syntax, functions, data structures, and file I/O.",
      },
      {
        title: "Certificate of Completion",
        desc: "Formal proof of your foundational Python skills and commitment to engineering mastery.",
      },
      {
        title: "Career & Portfolio Boost",
        desc: "Strengthens resumes for entry-level developer, data analyst, or advanced AI/ML pathways.",
      },
    ],
    pricingNote:
      "Accepts credit/debit cards and digital wallets with transparent pricing and refund options if you aren’t satisfied.",
    pricingPlans: [
      {
        title: "1. Monthly Plan",
        desc: "Learn Python Basics at your own pace with flexible month-to-month access.",
      },
      {
        title: "2. Quarterly Plan",
        desc: "Cost-effective multi-month option ideal for mastering all 7 Python modules steadily.",
      },
      {
        title: "3. Annual Plan",
        desc: "Best overall value covering Python Basics plus advanced coding and tech subjects.",
      },
      {
        title: "What Every Plan Includes",
        desc: "Comprehensive curriculum, interactive labs, forums, 1-on-1 tutor support & certification.",
      },
    ],
    freeTrialHighlight:
      "Try Python Basics risk-free with our 7-day free trial — full student access with no credit card required.",
    freeTrialBullets: [
      "7-day free trial with full course material access",
      "Interactive Python exercises & real-world project labs",
      "Community forum access & 1-on-1 tutor support",
      "No credit card information required at trial sign-up",
    ],
    tutorHighlights: [
      {
        title: "Expertise & Industry Experience",
        desc: "Degrees in computer science or related fields paired with real tech industry experience.",
      },
      {
        title: "Teaching Certifications",
        desc: "Ongoing training keeps our mentors current with pedagogy and modern Python standards.",
      },
      {
        title: "Student-Centered Approach",
        desc: "Supportive classes encouraging curiosity, fearless debugging, and hands-on confidence.",
      },
    ],
    partnerships: [
      {
        title: "Educational Partners",
        desc: "Academic collaborations keeping our Python Basics syllabus aligned with STEM standards.",
      },
      {
        title: "Tech Industry Partners",
        desc: "Guest workshops, real-world insights, internship channels, and job placement opportunities.",
      },
    ],
    careerGuidance: [
      {
        title: "Resume Reviews & Mock Interviews",
        desc: "Targeted feedback on resumes plus realistic technical interview coaching.",
      },
      {
        title: "Workshops & Job Strategies",
        desc: "Sessions like “How to Ace a Coding Interview” & “Top Skills Employers Look for in a Python Developer”.",
      },
    ],
    accessibilityItems: [
      {
        title: "Screen Reader & Keyboard Support",
        desc: "Accessible platform design compatible with screen readers and full keyboard navigation.",
      },
      {
        title: "Custom Contrast & Captions",
        desc: "Adjustable text size, visual contrast, and closed captioning across video lessons.",
      },
    ],
    blogTopics: [
      {
        title: "“A Beginner’s Journey” & “Top 5 Project Ideas”",
        desc: "Beginner starter tutorials and practical Python project guides on the Tuitioned blog.",
      },
      {
        title: "“Python in Data Analysis” & “Decoding Syntax”",
        desc: "Deep dives showing where foundational Python leads next.",
      },
    ],
    newsletterBullets: [
      {
        title: "New Courses, Tips & Offers",
        desc: "Receive Python tips, webinar invites, exclusive discounts, and new module updates.",
      },
      {
        title: "Strict Privacy Promise",
        desc: "Your email stays strictly private and is never shared with third parties.",
      },
    ],
    contactChannels: [
      {
        title: "24-Hour Inquiry Response",
        desc: "Reach us anytime via email or web contact form for quick technical or course help.",
      },
      {
        title: "Social & Community Updates",
        desc: "Stay connected across Tuitioned’s social channels for new workshops and learning drops.",
      },
    ],
  },
  "c-and-java": {
    slug: "/learn-c-and-java",
    breadcrumbLabel: "C, C++, and Java",
    offerText: "Enjoy a free trial on exclusive C, C++, and Java courses",
    heroTitlePrefix: "Online ",
    heroHighlight: "C, C++, and Java",
    heroTitleSuffix: " Tutoring Service by Tuitioned",
    heroLead:
      "Master foundational programming in C, C++, and Java with personalized 1-on-1 live instruction — from pointers, structures, and memory management to C++ OOP & STL and Java Collections, Multithreading, and JDBC.",
    heroScenes: [
      {
        id: "cjava-lav",
        gridBg: "#d9c9ff",
        pillText: "C · C++ · Java Mastery",
        subText: "System programming, OOP, STL, Multithreading & JDBC",
        cursorText: "Free C & Java Trial",
        cursorBg: "#FF4422",
      },
      {
        id: "cjava-gold",
        gridBg: "#FEF08A",
        pillText: "1-on-1 Expert Tutors",
        subText: "Tailored 1-on-1 pacing for beginners & advancing coders",
        cursorText: "24/7 Support Team",
        cursorBg: "#1f4fff",
      },
      {
        id: "cjava-lime",
        gridBg: "#A3FF66",
        pillText: "Tech Cert Included",
        subText: "Hands-on coding exercises, quizzes & real-time feedback",
        cursorText: "Monthly · Annual Plans",
        cursorBg: "#059669",
      },
    ],
    marqueeItems: [
      "ONLINE C, C++, AND JAVA TUTORING BY TUITIONED",
      "C: DATA TYPES · POINTERS · STRUCTS · FILE I/O",
      "C++: OOP · INHERITANCE · TEMPLATES · EXCEPTION HANDLING · STL",
      "JAVA: OOPS · MULTITHREADING · COLLECTIONS · JDBC",
      "INTERACTIVE 1-ON-1 CODING & CAREER GUIDANCE",
      "CLAIM YOUR FREE C, C++, AND JAVA TRIAL",
    ],
    aboutVision:
      "Founded with the vision to democratize coding education, Tuitioned empowers students worldwide with personalized 1-on-1 C, C++, and Java instruction for academic and tech success.",
    aboutTeam:
      "Experienced educators and industry developers fluent in both technical depth and online 1-on-1 pedagogy, dedicated to helping every student reach full coding potential.",
    serviceIntro:
      "Covering beginner fundamentals through advanced engineering across software development, game engines, and systems programming — enhancing logical thinking and employability.",
    serviceHighlights: [
      {
        title: "Benefits Across Industry Roles",
        desc: "C, C++, and Java drive enterprise backends, game engines, operating systems, and desktop/cloud engineering.",
        bg: "bg-white",
      },
      {
        title: "How Tuitioned Stands Out",
        desc: "Personalized 1-on-1 pacing and bespoke teaching adaptations keep tricky pointers and OOP crisp and clear.",
        bg: "bg-lav2",
      },
      {
        title: "Learning Outcomes & Skills",
        desc: "Write efficient, robust software applications while sharpening algorithmic and logical problem solving.",
        bg: "bg-[#FFF4CC]",
      },
      {
        title: "Downloadable Full Syllabus",
        desc: "Constantly updated by language specialists across memory safety, STL, Java Collections, and JDBC.",
        bg: "bg-[#ECFCCB]",
      },
    ],
    syllabusTitle: "C, C++, and Java Curriculum Overview",
    syllabusNote:
      "Covers C systems foundations, C++ OOP & STL, and Java enterprise & database programming from fundamentals to advanced real-world projects.",
    syllabusModules: [
      {
        title: "C: Core Foundations & Control Flow",
        desc: "Introduction to C, data types, variables, control flow statements, functions, arrays, pointers, structures, unions, and File I/O.",
      },
      {
        title: "C++: Object-Oriented & STL Mastery",
        desc: "Basics of C++, OOP architecture, inheritance & polymorphism, generic templates, exception handling, and the Standard Template Library (STL).",
      },
      {
        title: "Java: OOP, Threads, Collections & JDBC",
        desc: "Introduction to Java, core OOPs concepts, exception handling, concurrent multithreading, Java I/O, Collections framework, and JDBC database access.",
      },
    ],
    interactiveMethods: [
      {
        title: "Live Coding Sessions",
        desc: "Write, compile, and debug C, C++, and Java programs live side by side with your tutor.",
      },
      {
        title: "Interactive Quizzes",
        desc: "Test pointer arithmetic, OOP behavior, and collection logic with rapid reinforcement.",
      },
      {
        title: "Real-Time Code Feedback",
        desc: "Spot edge-case bugs, memory leaks, or thread issues immediately during 1-on-1 coaching.",
      },
      {
        title: "Enhanced Retention",
        desc: "Applying core syntax immediately strengthens retention far beyond reading textbook examples.",
      },
    ],
    supportItems: [
      {
        title: "24/7 Technical Assistance",
        desc: "Round-the-clock help for compiler setups, IDEs, or live session connectivity.",
      },
      {
        title: "Academic Guidance",
        desc: "Clarify tough assignments, STL containers, or JVM concepts whenever needed.",
      },
      {
        title: "Curated Coding Resources",
        desc: "Reference sheets, exercises, and structured practice sets keep motivation high.",
      },
    ],
    certificationIntro:
      "Earn a Tuitioned completion certificate validating your C, C++, and Java engineering proficiency for resumes and developer portfolios.",
    certificationSteps: [
      {
        title: "Validated Language Proficiency",
        desc: "Certifies core programming skills across C systems, C++ OOP/STL, and Java development.",
      },
      {
        title: "Employer Recognition",
        desc: "Recognized by hiring managers across software, embedded, and enterprise engineering roles.",
      },
      {
        title: "Career & Portfolio Signal",
        desc: "Demonstrates sustained discipline and readiness for technical coding interviews.",
      },
    ],
    pricingNote:
      "Transparent monthly, quarterly, and annual plans covering all course content, 1-on-1 sessions, 24/7 support, and certification — plus custom plans on request.",
    pricingPlans: [
      {
        title: "Monthly, Quarterly & Annual",
        desc: "Flexible subscription cadence where longer commitments unlock stronger savings.",
      },
      {
        title: "What Every Plan Includes",
        desc: "Full C/C++/Java curriculum, live 1-on-1 classes, 24/7 support & certificate.",
      },
      {
        title: "Customized Budget Plans",
        desc: "Contact our team anytime to tailor a budget-friendly learning plan for your goals.",
      },
    ],
    freeTrialHighlight:
      "Experience Tuitioned’s live interactive C, C++, and Java coaching and tutors firsthand with a free trial before subscribing.",
    freeTrialBullets: [
      "Complimentary trial tutoring sessions and sample course materials",
      "Hands-on preview of live coding & instant feedback methods",
      "Meet experienced C, C++, and Java industry mentors",
      "Zero commitment prior to selecting your preferred subscription",
    ],
    tutorHighlights: [
      {
        title: "Industry Professionals",
        desc: "Experienced software engineers who build real systems in C, C++, and Java.",
      },
      {
        title: "Adaptive Teaching Style",
        desc: "Patient, clear mentoring tuned directly to each student’s learning pace.",
      },
      {
        title: "Beginner to Expert Support",
        desc: "Whether writing first loops in C or mastering Java multithreading, tutors meet you there.",
      },
    ],
    partnerships: [
      {
        title: "Universities & Tech Partners",
        desc: "Academic and tech collaborations keep course material industry-current.",
      },
      {
        title: "Internships & Placements",
        desc: "Real-world exposure, extra learning resources, and career pathways for strong learners.",
      },
    ],
    careerGuidance: [
      {
        title: "Resume & Interview Prep",
        desc: "Build stronger C, C++, and Java engineering resumes and rehearse technical coding interviews.",
      },
      {
        title: "Tech Career Roadmaps",
        desc: "Navigate roles in software engineering, game systems, and enterprise backends confidently.",
      },
    ],
    accessibilityItems: [
      {
        title: "Adjustable Text & High Contrast",
        desc: "Flexible visual settings supporting comfortable long study sessions.",
      },
      {
        title: "Screen Reader Compatibility",
        desc: "Built for inclusive learning so visually impaired and diverse learners code comfortably.",
      },
    ],
    blogTopics: [
      {
        title: "C, C++, and Java Coding Tips",
        desc: "Practical walkthroughs on pointers, OOP patterns, STL tricks, and Java collections.",
      },
      {
        title: "Tech Trends & Career Advice",
        desc: "Industry perspectives helping students bridge fundamentals to engineering interviews.",
      },
    ],
    newsletterBullets: [
      {
        title: "New Courses & Blog Drops",
        desc: "Stay updated with fresh tutorials, study guides, and C/C++/Java announcements.",
      },
      {
        title: "Exclusive Subscriber Offers",
        desc: "Be first to access seasonal offers and coding community updates.",
      },
    ],
    contactChannels: [
      {
        title: "Email & Online Contact Form",
        desc: "Reach Tuitioned quickly for course plans, syllabus questions, or technical help.",
      },
      {
        title: "Prospective & Current Support",
        desc: "Dedicated assistance every step of your C, C++, and Java journey.",
      },
    ],
  },
};

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function CodingServiceCourseClient({
  courseKey,
}: {
  courseKey: CodingServiceKey;
}) {
  const config = SERVICE_CONFIGS[courseKey];
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeModule, setActiveModule] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % config.heroScenes.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [config.heroScenes.length]);

  const scene = config.heroScenes[sceneIdx];

  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
      <Navbar />

      {/* Dark Editorial Hero */}
      <header className="relative overflow-hidden rounded-b-[40px] bg-dark pt-10 pb-16 text-white md:pt-14 md:pb-20">
        <div className="hero-dot-glow pointer-events-none absolute inset-0" />

        <div className="relative z-10 mx-auto w-full max-w-[1120px] px-5">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[#aeb8b1]"
          >
            <Link href="/" className="underline hover:text-white">
              Home
            </Link>
            <span>»</span>
            <Link
              href="/online-coding-tutors"
              className="underline hover:text-white"
            >
              Coding Courses
            </Link>
            <span>»</span>
            <span className="text-[#FEF08A]">{config.breadcrumbLabel}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>{config.offerText}</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[48px]">
                {config.heroTitlePrefix}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  {config.heroHighlight}
                </span>
                {config.heroTitleSuffix}
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                {config.heroLead}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnCoral}
                >
                  <span>Claim Your Free Trial</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#course-syllabus" className={btnLav}>
                  View Syllabus
                </a>
              </div>
            </div>

            {/* Right Interactive Showcase */}
            <div className="relative lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={scene.id}
                  initial={{ opacity: 0.4, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.35 }}
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-[28px] border-2 border-line opacity-90"
                  style={{ backgroundColor: scene.gridBg }}
                />
              </AnimatePresence>

              <motion.div
                animate={{ x: [0, 8, -4, 0], y: [0, -6, 4, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                aria-hidden="true"
                className="pointer-events-none absolute -top-5 -right-2 z-20 hidden items-center gap-1.5 rounded-full border-2 border-line px-3 py-1 text-xs font-bold text-white shadow-[3px_3px_0_#16130f] sm:flex"
                style={{ backgroundColor: scene.cursorBg }}
              >
                <MousePointer2 className="h-3.5 w-3.5 fill-white text-white" />
                <span>{scene.cursorText}</span>
              </motion.div>

              <div className="relative z-10 overflow-hidden rounded-[22px] border-2 border-line bg-cream text-ink shadow-[7px_7px_0_#16130f]">
                <div className="relative flex h-48 items-center justify-center border-b-2 border-line bg-white p-5">
                  <img
                    src="/enrichment/coding.svg"
                    alt={`Online ${config.breadcrumbLabel} Tutoring at Tuitioned`}
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Learn {config.breadcrumbLabel} With Tuitioned
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <div className="flex flex-wrap gap-2 text-xs font-bold">
                    <Link
                      href="/online-coding-tutors"
                      className="rounded-full border border-line bg-lav2 px-3 py-1 text-ink hover:bg-lav"
                    >
                      All Coding Courses →
                    </Link>
                    <Link
                      href="/tutors"
                      className="rounded-full border border-line bg-white px-3 py-1 text-ink hover:bg-cream"
                    >
                      Meet Tutors →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Dark Marquee Ribbon */}
      <div className="ribbon" aria-hidden="true">
        <div>
          {[...config.marqueeItems, ...config.marqueeItems].map((item, idx) => (
            <span key={`${item}-${idx}`}>{item}</span>
          ))}
        </div>
      </div>

      {/* About & Tutoring Service Overview */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <span className="inline-block rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                About Us · Our Vision &amp; Team
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Personalized Online Coding Tuition
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                {config.aboutVision}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                {config.aboutTeam}
              </p>
            </div>
            <div className="rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <span className="inline-block rounded-full border border-line bg-[#A3FF66] px-3 py-0.5 text-xs font-extrabold text-ink">
                {config.breadcrumbLabel} Tutoring Service
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                1-on-1 Guided Coding Mentorship
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {config.serviceIntro}
              </p>
              <a
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnCoral} mt-5 text-sm`}
              >
                <span>Claim Your Free Trial</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {config.serviceHighlights.map((item) => (
              <div
                key={item.title}
                className={`rounded-[18px] border-2 border-line ${item.bg} p-5 shadow-[5px_5px_0_#16130f]`}
              >
                <Code2 className="mb-2.5 h-5 w-5 text-blue" />
                <h3 className="text-base font-extrabold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Syllabus & Interactive Learning */}
      <section
        id="course-syllabus"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 max-w-[760px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Structured Curriculum &amp; Modules
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              {config.syllabusTitle}
            </h2>
            <p className="mt-2 text-[15px] text-muted">{config.syllabusNote}</p>
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            {config.syllabusModules.map((mod, idx) => (
              <button
                key={mod.title}
                type="button"
                onClick={() => setActiveModule(idx)}
                className={`cursor-pointer rounded-full border-2 border-line px-3.5 py-1.5 text-xs font-extrabold transition ${
                  activeModule === idx
                    ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                    : "bg-white text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                }`}
              >
                {mod.title}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {config.syllabusModules.map((mod, idx) => {
              const isSelected = activeModule === idx;
              return (
                <div
                  key={mod.title}
                  onClick={() => setActiveModule(idx)}
                  className={`cursor-pointer rounded-[18px] border-2 border-line bg-white p-5 transition ${
                    isSelected
                      ? "-translate-y-0.5 shadow-[6px_6px_0_#16130f]"
                      : "opacity-85 shadow-[3px_3px_0_#16130f]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-line bg-[#BAE6FD] px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
                      Module {idx + 1}
                    </span>
                    <BookOpen className="h-4 w-4 text-ink" />
                  </div>
                  <h3 className="mt-3 text-base font-extrabold text-ink">
                    {mod.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {mod.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Interactive Learning & Student Support */}
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]">
              <div className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue">
                <Laptop className="h-4 w-4" />
                <span>Interactive Learning</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {config.interactiveMethods.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-line bg-cream p-3.5"
                  >
                    <div className="text-xs font-extrabold text-ink">
                      {item.title}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[20px] border-2 border-line bg-lav2 p-6 shadow-[5px_5px_0_#16130f]">
              <div className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-ink">
                <Headphones className="h-4 w-4 text-[#FF4422]" />
                <span>Student Support</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {config.supportItems.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-line bg-white p-3.5"
                  >
                    <div className="text-xs font-extrabold text-ink">
                      {item.title}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certification, Pricing, Trial & Tutors */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          {/* Certification */}
          <div className="mb-12 rounded-[22px] border-2 border-line bg-[#ECFCCB] p-6 shadow-[6px_6px_0_#16130f] sm:p-8">
            <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                  <Award className="h-3.5 w-3.5 text-[#059669]" />
                  Official Completion Certificate
                </span>
                <h2 className="mt-2.5 text-2xl font-extrabold text-ink">
                  Certification &amp; Employer Verification
                </h2>
                <p className="mt-1.5 max-w-[660px] text-sm text-ink/85">
                  {config.certificationIntro}
                </p>
              </div>
              <a
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
                className={btnCoral}
              >
                <span>Claim Your Free Trial</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {config.certificationSteps.map((step) => (
                <div
                  key={step.title}
                  className="rounded-xl border-2 border-line bg-white p-4"
                >
                  <div className="text-sm font-extrabold text-ink">
                    {step.title}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing + Free Trial + Tutors */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <div className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue">
                <CreditCard className="h-4 w-4" />
                <span>Pricing, Payments &amp; Plans</span>
              </div>
              <p className="mb-4 text-xs leading-relaxed text-muted">
                {config.pricingNote}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {config.pricingPlans.map((plan) => (
                  <div
                    key={plan.title}
                    className="rounded-xl border border-line bg-white p-3.5"
                  >
                    <div className="text-xs font-extrabold text-ink">
                      {plan.title}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {plan.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <div className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FF4422]">
                <Sparkles className="h-4 w-4" />
                <span>Free Trial &amp; What’s Included</span>
              </div>
              <p className="mb-4 text-xs leading-relaxed text-ink/85">
                {config.freeTrialHighlight}
              </p>
              <ul className="space-y-2 text-xs font-semibold text-ink">
                {config.freeTrialBullets.map((b) => (
                  <li
                    key={b}
                    className="rounded-lg border border-line bg-white px-3 py-2"
                  >
                    • {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tutors */}
          <div className="mt-10 rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f]">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                  <GraduationCap className="h-3.5 w-3.5 text-blue" />
                  Tutor Profiles
                </span>
                <h2 className="mt-2 text-2xl font-extrabold text-ink">
                  Learn From Dedicated {config.breadcrumbLabel} Mentors
                </h2>
              </div>
              <Link href="/tutors" className={`${btnLav} text-xs`}>
                Browse All Tutors →
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {config.tutorHighlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-line bg-white p-4"
                >
                  <div className="text-sm font-extrabold text-ink">
                    {item.title}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partnerships, Career Guidance, Accessibility, Blog & Contact */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="grid gap-6 md:grid-cols-3">
            {/* Partnerships */}
            <div className="rounded-[18px] border-2 border-line bg-white p-5 shadow-[4px_4px_0_#16130f]">
              <div className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue">
                <Handshake className="h-4 w-4" />
                <span>Partnerships</span>
              </div>
              <div className="space-y-3">
                {config.partnerships.map((p) => (
                  <div key={p.title} className="border-b border-black/10 pb-2.5 last:border-b-0 last:pb-0">
                    <div className="text-xs font-extrabold text-ink">
                      {p.title}
                    </div>
                    <p className="mt-0.5 text-xs text-muted">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Career Guidance */}
            <div className="rounded-[18px] border-2 border-line bg-lav2 p-5 shadow-[4px_4px_0_#16130f]">
              <div className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-ink">
                <Briefcase className="h-4 w-4 text-[#FF4422]" />
                <span>Career Guidance</span>
              </div>
              <div className="space-y-3">
                {config.careerGuidance.map((c) => (
                  <div key={c.title} className="border-b border-black/10 pb-2.5 last:border-b-0 last:pb-0">
                    <div className="text-xs font-extrabold text-ink">
                      {c.title}
                    </div>
                    <p className="mt-0.5 text-xs text-muted">{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Accessibility Features */}
            <div className="rounded-[18px] border-2 border-line bg-[#ECFCCB] p-5 shadow-[4px_4px_0_#16130f]">
              <div className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-ink">
                <Accessibility className="h-4 w-4 text-[#059669]" />
                <span>Accessibility Features</span>
              </div>
              <div className="space-y-3">
                {config.accessibilityItems.map((a) => (
                  <div key={a.title} className="border-b border-black/10 pb-2.5 last:border-b-0 last:pb-0">
                    <div className="text-xs font-extrabold text-ink">
                      {a.title}
                    </div>
                    <p className="mt-0.5 text-xs text-muted">{a.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Blog, Newsletter & Contact Summary Row */}
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-[18px] border-2 border-line bg-white p-5 shadow-[4px_4px_0_#16130f]">
              <div className="mb-3 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-ink">
                  <Newspaper className="h-4 w-4 text-blue" />
                  <span>Blog Insights</span>
                </span>
                <Link href="/blog" className="text-xs font-bold text-blue underline">
                  Visit Blog →
                </Link>
              </div>
              <div className="space-y-2.5">
                {config.blogTopics.map((b) => (
                  <div key={b.title}>
                    <div className="text-xs font-extrabold text-ink">
                      {b.title}
                    </div>
                    <p className="mt-0.5 text-xs text-muted">{b.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[18px] border-2 border-line bg-[#FFF4CC] p-5 shadow-[4px_4px_0_#16130f]">
              <div className="mb-3 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-ink">
                <Mail className="h-4 w-4 text-[#FF4422]" />
                <span>Newsletter Updates</span>
              </div>
              <div className="space-y-2.5">
                {config.newsletterBullets.map((n) => (
                  <div key={n.title}>
                    <div className="text-xs font-extrabold text-ink">
                      {n.title}
                    </div>
                    <p className="mt-0.5 text-xs text-muted">{n.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[18px] border-2 border-line bg-white p-5 shadow-[4px_4px_0_#16130f]">
              <div className="mb-3 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-ink">
                  <Users className="h-4 w-4 text-[#059669]" />
                  <span>Contact Us</span>
                </span>
                <Link href="/contact-us" className="text-xs font-bold text-blue underline">
                  Contact Form →
                </Link>
              </div>
              <div className="space-y-2.5">
                {config.contactChannels.map((ch) => (
                  <div key={ch.title}>
                    <div className="text-xs font-extrabold text-ink">
                      {ch.title}
                    </div>
                    <p className="mt-0.5 text-xs text-muted">{ch.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-graph-paper-blue py-16">
        <div className="mx-auto w-full max-w-[820px] px-5 text-center">
          <div className="rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
              <MessageCircle className="h-3.5 w-3.5 text-[#FF4422]" />
              Live 1-on-1 {config.breadcrumbLabel} Mentorship
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Start Coding{" "}
              <span className="font-serif italic font-normal text-blue">
                {config.breadcrumbLabel}
              </span>{" "}
              Today
            </h2>
            <p className="mx-auto mt-3 max-w-[540px] text-[15px] text-muted">
              Experience interactive coding sessions, live project reviews, and
              personalized tutor feedback with a free trial class today.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3.5">
              <a
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
                className={btnCoral}
              >
                <span>Claim Your Free Trial</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <Link href="/online-coding-tutors" className={btnLav}>
                Explore All Coding Courses
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Footer */}
      <footer className="border-t-2 border-line bg-[#111111] pb-10 text-sm text-[#aeb8b1]">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h4 className="mb-3 font-bold text-white">Tuitioned</h4>
              <p className="leading-relaxed">
                Live 1-on-1 coding tutoring in HTML5, CSS, Python, JavaScript,
                Web &amp; App Development, DS Algo, and AI.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Coding Tracks</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/online-coding-tutors/html"
                    className="underline hover:text-white"
                  >
                    HTML 5 Course
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-coding-tutors/css"
                    className="underline hover:text-white"
                  >
                    CSS Course
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-coding-tutors/javascript"
                    className="underline hover:text-white"
                  >
                    JavaScript Course
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-coding-tutors/python-basic"
                    className="underline hover:text-white"
                  >
                    Python Basics
                  </Link>
                </li>
                <li>
                  <Link
                    href="/learn-c-and-java"
                    className="underline hover:text-white"
                  >
                    C, C++ &amp; Java
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-coding-tutors/python-advanced"
                    className="underline hover:text-white"
                  >
                    Python Advanced
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Explore</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/online-coding-tutors"
                    className="underline hover:text-white"
                  >
                    All Coding Courses
                  </Link>
                </li>
                <li>
                  <Link href="/tutors" className="underline hover:text-white">
                    Our Tutors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/k-12-tutoring"
                    className="underline hover:text-white"
                  >
                    K-12 Tutoring
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="underline hover:text-white">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Support &amp; Legal</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/contact-us"
                    className="underline hover:text-white"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="underline hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="underline hover:text-white">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/refund" className="underline hover:text-white">
                    Refund Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-[#2a332e] pt-6 sm:flex-row sm:items-end">
            <div className="text-[clamp(38px,8vw,88px)] font-bold leading-none tracking-[-0.04em] text-white">
              Tuition
              <span className="font-serif italic font-normal text-[#FF4422]">
                ed.
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#8f9a93]">
              <FileText className="h-3.5 w-3.5" />
              <span>© 2026 Tuitioned. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
