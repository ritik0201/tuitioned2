"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Calculator,
  Calendar,
  Compass,
  FileSpreadsheet,
  FileText,
  Globe,
  GraduationCap,
  HeartHandshake,
  Laptop,
  LineChart,
  MessageCircle,
  MousePointer2,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";

export type SchoolTimeCourseKey =
  | "accounts"
  | "business-studies"
  | "economics";

interface SchoolTimeConfig {
  slug: string;
  breadcrumbLabel: string;
  subjectShort: string;
  offerText: string;
  trialHref: string;
  heroTitlePrefix: string;
  heroHighlight: string;
  heroTitleSuffix: string;
  heroLead: string;
  heroIllustrationSrc: string;
  heroIllustrationAlt: string;
  heroScenes: readonly {
    id: string;
    gridBg: string;
    pillText: string;
    subText: string;
    cursorText: string;
    cursorBg: string;
  }[];
  marqueeItems: readonly string[];
  philosophyHeading: string;
  philosophyText: string;
  familyHeading: string;
  familyText: string;
  featuresHeadingHighlight: string;
  keyFeatures: readonly {
    num: string;
    title: string;
    desc: string;
  }[];
  pathwayFilterTabs: readonly { id: "all" | "school" | "exam" | "applied"; label: string }[];
  pathways: readonly {
    num: string;
    group: "school" | "exam" | "applied";
    title: string;
    desc: string;
    bg: string;
    pill: string;
  }[];
  pathwayBannerText: string;
  tutorSummary: string;
  advantagesHeading: string;
  advantages: readonly {
    num: string;
    title: string;
    desc: string;
  }[];
  stepDownloadDesc: string;
  stepTrialDesc: string;
  stepJoinDesc: string;
  commitmentHighlight: string;
  commitmentText: string;
  footerSummary: string;
}

const FEATURE_ICONS = [
  UserCheck,
  Globe,
  Compass,
  GraduationCap,
  ShieldCheck,
  Laptop,
  LineChart,
  Users,
] as const;

const ADVANTAGE_ICONS = [BookOpen, Award, Calendar, Calculator] as const;

const SCHOOL_TIME_CONFIGS: Record<SchoolTimeCourseKey, SchoolTimeConfig> = {
  accounts: {
    slug: "/learn-accounts",
    breadcrumbLabel: "Accounts",
    subjectShort: "Accounts",
    offerText: "Enjoy a free trial on an exclusive Accounts course",
    trialHref: "https://tuition-ed.com/book-a-free-trial/?course_name=Accounts",
    heroTitlePrefix: "Discover ",
    heroHighlight: "Accounting",
    heroTitleSuffix: " with Tuitioned: Your Online Tutoring Platform",
    heroLead:
      "Transform accounting into an engaging, rewarding discipline with custom-tailored 1-on-1 guidance across financial statements, bookkeeping, auditing, taxation, AP, college coursework, and global K-12 boards.",
    heroIllustrationSrc: "/illustrations/learn-accounts.svg",
    heroIllustrationAlt: "Online Accounting Tutoring at Tuitioned",
    heroScenes: [
      {
        id: "acc-gold",
        gridBg: "#FEF08A",
        pillText: "8 Structured Pathways",
        subText: "Elementary through AP, College, Applied & Financial Analysis",
        cursorText: "Free Accounts Trial",
        cursorBg: "#FF4422",
      },
      {
        id: "acc-blue",
        gridBg: "#BAE6FD",
        pillText: "Global Curricula Aligned",
        subText: "US, UK, CBSE, ICSE, Cambridge, Australia, Canada & Gulf",
        cursorText: "100+ Hrs Tutors",
        cursorBg: "#1f4fff",
      },
      {
        id: "acc-lime",
        gridBg: "#A3FF66",
        pillText: "Interactive Whiteboards",
        subText: "Live 1-on-1 balance sheet, ledger & ratio problem solving",
        cursorText: "Parent Progress Reports",
        cursorBg: "#059669",
      },
    ],
    marqueeItems: [
      "DISCOVER ACCOUNTING WITH TUITIONED",
      "FINANCIAL ACCOUNTING · MANAGERIAL · AUDITING · TAXATION",
      "US · UK · CBSE · ICSE · CAMBRIDGE · AUSTRALIA · CANADA · GULF",
      "ELEMENTARY · MIDDLE · HIGH SCHOOL · AP · COLLEGE · SAT ACCOUNTING",
      "100+ HOURS EXPERIENCED ACCOUNTING TUTORS",
      "CLAIM YOUR FREE ACCOUNTS TRIAL CLASS",
    ],
    philosophyHeading: "Making Accounting Clear & Engaging for Every Learner",
    philosophyText:
      "We believe everyone can excel in accounting with the right guidance and resources — fostering curiosity, critical thinking, and genuine appreciation for the clarity of financial logic.",
    familyHeading: "Learn Accounts With Dedicated Mentors",
    familyText:
      "Ready to transform how you study balance sheets, cost systems, or exam problems? Unlock your accounting potential in live 1-on-1 classes.",
    featuresHeadingHighlight: "Online Accounting Tutoring",
    keyFeatures: [
      {
        num: "01",
        title: "One-to-One Accounting Tutoring",
        desc: "Tutors focus exclusively on you, adapting lesson pace so every debit, credit, and financial principle is clear before advancing.",
      },
      {
        num: "02",
        title: "Comprehensive Accounting Curriculum",
        desc: "Aligned with US, UK, CBSE, ICSE, Cambridge, Australia, Canada, and Gulf educational frameworks.",
      },
      {
        num: "03",
        title: "Customized Accounting Learning Plan",
        desc: "Tailored directly to your weak areas and academic targets — evolving dynamically as your fluency with numbers grows.",
      },
      {
        num: "04",
        title: "Qualified & Experienced Tutors",
        desc: "Advanced degree holders bringing 100+ hours of accounting instruction and genuine enthusiasm for clarity.",
      },
      {
        num: "05",
        title: "Private Online Accounting Sessions",
        desc: "Distraction-free private classrooms where students ask questions freely and receive immediate walkthrough feedback.",
      },
      {
        num: "06",
        title: "Advanced Interactive Learning Tools",
        desc: "Digital whiteboards, screen sharing, and live chat bring ledgers, trial balances, and ratios to life interactively.",
      },
      {
        num: "07",
        title: "Comprehensive Progress Tracking",
        desc: "Regular progress reports pinpoint strengths and focus topics, with optional parent involvement throughout.",
      },
      {
        num: "08",
        title: "Inclusive & Nurturing Community",
        desc: "Learn inside a supportive global community celebrating diversity and building lasting academic confidence.",
      },
    ],
    pathwayFilterTabs: [
      { id: "all", label: "All Pathways (8)" },
      { id: "school", label: "K-12 School (3)" },
      { id: "exam", label: "AP, College & SAT (3)" },
      { id: "applied", label: "Applied & Analysis (2)" },
    ],
    pathways: [
      {
        num: "01",
        group: "school",
        title: "Elementary Accounting",
        desc: "Start with the basics through interactive activities introducing foundational accounting principles and practical habits.",
        bg: "bg-white",
        pill: "bg-[#BAE6FD]",
      },
      {
        num: "02",
        group: "school",
        title: "Middle School Accounting",
        desc: "Explore bookkeeping fundamentals, financial statements, and introductory auditing to build a rock-solid foundation.",
        bg: "bg-lav2",
        pill: "bg-lav",
      },
      {
        num: "03",
        group: "school",
        title: "High School Accounting",
        desc: "Master corporate accounting, managerial accounting, and advanced auditing for board exams and honors coursework.",
        bg: "bg-[#FFF4CC]",
        pill: "bg-gold",
      },
      {
        num: "04",
        group: "exam",
        title: "AP Accounting",
        desc: "Prepare for rigorous AP examinations with targeted problem sets, worked exam strategies, and tutor coaching.",
        bg: "bg-[#ECFCCB]",
        pill: "bg-[#A3FF66]",
      },
      {
        num: "05",
        group: "exam",
        title: "College Accounting",
        desc: "Navigate introductory and advanced university accounting courses with structured 1-on-1 problem-solving support.",
        bg: "bg-white",
        pill: "bg-[#BAE6FD]",
      },
      {
        num: "06",
        group: "applied",
        title: "Applied Accounting",
        desc: "Explore practical business scenarios covering Financial Accounting, Managerial Accounting, Auditing, and Taxation.",
        bg: "bg-lav2",
        pill: "bg-lav",
      },
      {
        num: "07",
        group: "applied",
        title: "Financial Analysis",
        desc: "Interpret balance sheets, income statements, cash flows, and financial ratios across real-world finance contexts.",
        bg: "bg-[#FFF4CC]",
        pill: "bg-gold",
      },
      {
        num: "08",
        group: "exam",
        title: "SAT Accounting",
        desc: "Get specialized guidance and structured practice resources tailored for SAT accounting exam preparation.",
        bg: "bg-[#ECFCCB]",
        pill: "bg-[#A3FF66]",
      },
    ],
    pathwayBannerText:
      "Choose your accounting pathway and book a live diagnostic trial class with an expert mentor.",
    tutorSummary:
      "Academically qualified with advanced degrees and over 100+ hours of accounting tutoring experience — rigorously screened for clarity, subject mastery, and teaching passion.",
    advantagesHeading: "Benefits of Choosing Tuitioned for Accounting",
    advantages: [
      {
        num: "01",
        title: "Profound Understanding & Mastery",
        desc: "Go beyond rote memorization — personalized tutor attention builds deep conceptual understanding behind every entry.",
      },
      {
        num: "02",
        title: "Build Confidence in Accounting",
        desc: "Instruction matched to your personal learning style steadily builds accuracy and calm problem-solving confidence.",
      },
      {
        num: "03",
        title: "Flexibility & Convenience",
        desc: "Study accounting at your own pace and preferred schedule from anywhere globally in a stress-free online setting.",
      },
      {
        num: "04",
        title: "Effective, Affordable Instruction",
        desc: "Premium quality online tutoring at a more accessible cost than traditional in-person tuition.",
      },
    ],
    stepDownloadDesc:
      "Get a complete overview of our K-12, AP, College, and Applied Accounting curricula.",
    stepTrialDesc:
      "Meet an accounting tutor live and explore our whiteboard tools firsthand.",
    stepJoinDesc:
      "Start personalized weekly tutoring tailored to your exams and school pacing.",
    commitmentHighlight: "Learn Accounting",
    commitmentText:
      "Whether you’re mastering foundational principles, preparing for AP Accounting exams, or tackling college Financial & Managerial Accounting — Tuitioned supports you at every step.",
    footerSummary:
      "Live 1-on-1 accounting tutoring aligned with US, UK, CBSE, ICSE, Cambridge, Australian, Canadian, and Gulf standards.",
  },
  "business-studies": {
    slug: "/learn-business-studies",
    breadcrumbLabel: "Business Studies",
    subjectShort: "Business Studies",
    offerText: "Enjoy a free trial on an exclusive Business Studies course",
    trialHref:
      "https://tuition-ed.com/book-a-free-trial/?course_name=Business+Studies",
    heroTitlePrefix: "Discover ",
    heroHighlight: "Business Studies",
    heroTitleSuffix: " with Tuitioned: Your Online Tutoring Platform",
    heroLead:
      "Make business studies engaging and practical with personalized 1-on-1 tutoring across entrepreneurship, management, marketing, finance, business law, analytics, AP, college courses, and global K-12 boards.",
    heroIllustrationSrc: "/illustrations/learn-business-studies.svg",
    heroIllustrationAlt: "Online Business Studies Tutoring at Tuitioned",
    heroScenes: [
      {
        id: "biz-gold",
        gridBg: "#FEF08A",
        pillText: "8 Structured Pathways",
        subText:
          "Elementary Entrepreneurship to AP, College, Applied Strategy & Law",
        cursorText: "Free Business Trial",
        cursorBg: "#FF4422",
      },
      {
        id: "biz-blue",
        gridBg: "#BAE6FD",
        pillText: "Global Curricula Aligned",
        subText: "US, UK, CBSE, ICSE, Cambridge, Australia, Canada & Gulf",
        cursorText: "100+ Hrs Tutors",
        cursorBg: "#1f4fff",
      },
      {
        id: "biz-lime",
        gridBg: "#A3FF66",
        pillText: "Interactive Case Studies",
        subText:
          "Live 1-on-1 strategy, organizational behavior & financial analysis",
        cursorText: "Parent Progress Reports",
        cursorBg: "#059669",
      },
    ],
    marqueeItems: [
      "DISCOVER BUSINESS STUDIES WITH TUITIONED",
      "MANAGEMENT · MARKETING · FINANCE · BUSINESS LAW · ANALYTICS",
      "US · UK · CBSE · ICSE · CAMBRIDGE · AUSTRALIA · CANADA · GULF",
      "ELEMENTARY · MIDDLE · HIGH SCHOOL · AP · COLLEGE · SAT",
      "100+ HOURS EXPERIENCED BUSINESS TUTORS",
      "CLAIM YOUR FREE BUSINESS STUDIES TRIAL",
    ],
    philosophyHeading:
      "Unlock Your Potential in Commerce, Management & Strategy",
    philosophyText:
      "Embark on a personalized learning journey tailored to your unique needs and goals, with custom guidance covering every business concept, case study, and exam question.",
    familyHeading: "Learn Business Studies With Dedicated Mentors",
    familyText:
      "Transform the way you study management, marketing, finance, and business law with experienced online mentors ready to guide your progress.",
    featuresHeadingHighlight: "Online Business Studies Tutoring",
    keyFeatures: [
      {
        num: "01",
        title: "One-to-One Business Tutoring",
        desc: "Tutors focus completely on you, pacing lessons carefully so every commerce concept clicks before advancing.",
      },
      {
        num: "02",
        title: "Comprehensive Business Curriculum",
        desc: "Aligned with US, UK, CBSE, ICSE, Cambridge, Australia, Canada, and Gulf educational frameworks.",
      },
      {
        num: "03",
        title: "Customized Learning Plan",
        desc: "Crafted around your individual challenges to spark lasting interest in commerce, entrepreneurship, and management.",
      },
      {
        num: "04",
        title: "Qualified & Experienced Tutors",
        desc: "Advanced degree holders bringing 100+ hours of tutoring expertise and real-world subject fluency.",
      },
      {
        num: "05",
        title: "Private Online Sessions",
        desc: "Distraction-free private lessons where students ask questions openly and receive instant feedback.",
      },
      {
        num: "06",
        title: "Advanced Interactive Learning Tools",
        desc: "Digital whiteboards, screen sharing, and live chat turn complex business frameworks into visual insight.",
      },
      {
        num: "07",
        title: "Comprehensive Progress Tracking",
        desc: "Regular progress updates track mastery and exam readiness with optional parent collaboration.",
      },
      {
        num: "08",
        title: "Inclusive & Nurturing Community",
        desc: "Learn within a diverse, supportive peer community built around mutual encouragement.",
      },
    ],
    pathwayFilterTabs: [
      { id: "all", label: "All Pathways (8)" },
      { id: "school", label: "K-12 School (3)" },
      { id: "exam", label: "AP, College & SAT (3)" },
      { id: "applied", label: "Applied & Law (2)" },
    ],
    pathways: [
      {
        num: "01",
        group: "school",
        title: "Elementary Business Studies",
        desc: "Interactive foundational activities introducing core ideas of business operations and entrepreneurship.",
        bg: "bg-white",
        pill: "bg-[#BAE6FD]",
      },
      {
        num: "02",
        group: "school",
        title: "Middle School Business Studies",
        desc: "Explore business management, marketing principles, and foundational finance for higher studies.",
        bg: "bg-lav2",
        pill: "bg-lav",
      },
      {
        num: "03",
        group: "school",
        title: "High School Business Studies",
        desc: "Tackle corporate law, micro/macroeconomics links, and advanced finance for board exams.",
        bg: "bg-[#FFF4CC]",
        pill: "bg-gold",
      },
      {
        num: "04",
        group: "exam",
        title: "AP Business Studies",
        desc: "Specialized guidance, structured case practice, and resources tailored to AP-level rigor.",
        bg: "bg-[#ECFCCB]",
        pill: "bg-[#A3FF66]",
      },
      {
        num: "05",
        group: "exam",
        title: "College Business Studies",
        desc: "Master introductory and upper-division university commerce courses with 1-on-1 support.",
        bg: "bg-white",
        pill: "bg-[#BAE6FD]",
      },
      {
        num: "06",
        group: "applied",
        title: "Applied Business Studies",
        desc: "Real-world Business Analytics, Strategic Management, Financial Analysis, and Organizational Behavior.",
        bg: "bg-lav2",
        pill: "bg-lav",
      },
      {
        num: "07",
        group: "applied",
        title: "Business Law",
        desc: "Understand contracts, corporate governance, regulatory frameworks, and how legal concepts shape industry.",
        bg: "bg-[#FFF4CC]",
        pill: "bg-gold",
      },
      {
        num: "08",
        group: "exam",
        title: "SAT Business Studies",
        desc: "Focused coaching and targeted resources tailored for SAT business studies preparation.",
        bg: "bg-[#ECFCCB]",
        pill: "bg-[#A3FF66]",
      },
    ],
    pathwayBannerText:
      "Choose your Business Studies pathway and book a live trial session with an experienced tutor.",
    tutorSummary:
      "Meticulously vetted tutors holding advanced degrees and 100+ hours of tutoring experience, combining diverse backgrounds with passion for commerce education.",
    advantagesHeading: "Advantages of Choosing Tuitioned for Business Studies",
    advantages: [
      {
        num: "01",
        title: "Profound Conceptual Mastery",
        desc: "Personalized guidance ensures you understand underlying business dynamics—not just textbook definitions.",
      },
      {
        num: "02",
        title: "Build Lasting Confidence",
        desc: "Instruction matched to your learning style builds ease when tackling case studies and exam essays.",
      },
      {
        num: "03",
        title: "Flexibility & Convenience",
        desc: "Learn at your own pace from any timezone inside a calm, structured online environment.",
      },
      {
        num: "04",
        title: "High-Quality, Affordable Tutoring",
        desc: "Top-tier academic instruction at accessible tuition compared with traditional coaching.",
      },
    ],
    stepDownloadDesc:
      "Obtain a comprehensive overview of our Elementary to College Business Studies curriculum.",
    stepTrialDesc:
      "Interact live with a business studies mentor and explore our digital whiteboard tools.",
    stepJoinDesc:
      "Begin personalized weekly lessons aligned to your board, AP, or college schedule.",
    commitmentHighlight: "Learn Business Studies",
    commitmentText:
      "Whether you’re learning foundational commerce, preparing for AP exams, or mastering Business Analytics and Law in college — Tuitioned supports every milestone.",
    footerSummary:
      "Live 1-on-1 Business Studies tutoring aligned with US, UK, CBSE, ICSE, Cambridge, Australia, Canada, and Gulf standards.",
  },
  economics: {
    slug: "/learn-economics",
    breadcrumbLabel: "Economics",
    subjectShort: "Economics",
    offerText: "Enjoy a free trial on an exclusive Economics course",
    trialHref:
      "https://tuition-ed.com/book-a-free-trial/?course_name=Economics",
    heroTitlePrefix: "Discover ",
    heroHighlight: "Economics",
    heroTitleSuffix: " with Tuitioned: Your Online Tutoring Platform",
    heroLead:
      "Make Economics engaging and crystal-clear with custom-tailored 1-on-1 guidance across microeconomics, macroeconomics, econometrics, AP Economics, Behavioral Economics, Game Theory, and global K-12 curricula.",
    heroIllustrationSrc: "/illustrations/learn-economics.svg",
    heroIllustrationAlt: "Online Economics Tutoring at Tuitioned",
    heroScenes: [
      {
        id: "econ-gold",
        gridBg: "#FEF08A",
        pillText: "8 Structured Pathways",
        subText:
          "Supply & Demand to AP Economics, College, Game Theory & Econometrics",
        cursorText: "Free Economics Trial",
        cursorBg: "#FF4422",
      },
      {
        id: "econ-blue",
        gridBg: "#BAE6FD",
        pillText: "Global Curricula Aligned",
        subText: "US, UK, CBSE, ICSE, Cambridge, Australia, Canada & Gulf",
        cursorText: "100+ Hrs Tutors",
        cursorBg: "#1f4fff",
      },
      {
        id: "econ-lime",
        gridBg: "#A3FF66",
        pillText: "Interactive Whiteboards",
        subText:
          "Live graphs, equilibrium modeling & statistical econometrics coaching",
        cursorText: "Parent Progress Reports",
        cursorBg: "#059669",
      },
    ],
    marqueeItems: [
      "DISCOVER ECONOMICS WITH TUITIONED",
      "MICROECONOMICS · MACROECONOMICS · ECONOMETRICS · GAME THEORY",
      "US · UK · CBSE · ICSE · CAMBRIDGE · AUSTRALIA · CANADA · GULF",
      "ELEMENTARY · MIDDLE · HIGH SCHOOL · AP · COLLEGE · SAT ECONOMICS",
      "100+ HOURS EXPERIENCED ECONOMICS TUTORS",
      "CLAIM YOUR FREE ECONOMICS TRIAL CLASS",
    ],
    philosophyHeading:
      "Making Economics Accessible, Engaging & Clear for All",
    philosophyText:
      "We believe everyone can excel in Economics with the right guidance and resources — nurturing curiosity, critical thinking, and deep appreciation for market logic.",
    familyHeading: "Learn Economics With Dedicated Mentors",
    familyText:
      "Transform how you analyze supply & demand graphs, fiscal policies, and econometric models with experienced online tutors ready to unlock your potential.",
    featuresHeadingHighlight: "Online Economics Tutoring",
    keyFeatures: [
      {
        num: "01",
        title: "One-to-One Economics Tutoring",
        desc: "Tutors focus exclusively on you, adapting lesson pace so every economic model clicks before moving forward.",
      },
      {
        num: "02",
        title: "Comprehensive Economics Curriculum",
        desc: "Aligned with US, UK, CBSE, ICSE, Cambridge, Australia, Canada, and Gulf educational frameworks.",
      },
      {
        num: "03",
        title: "Customized Economics Learning Plan",
        desc: "Tailored to your individual challenges to spark lasting interest in finance and market dynamics.",
      },
      {
        num: "04",
        title: "Qualified & Experienced Tutors",
        desc: "Advanced degree holders bringing 100+ hours of Economics tutoring expertise and genuine teaching enthusiasm.",
      },
      {
        num: "05",
        title: "Private Online Economics Sessions",
        desc: "Distraction-free 1-on-1 classrooms where you ask questions freely and receive immediate walkthrough feedback.",
      },
      {
        num: "06",
        title: "Advanced Interactive Learning Tools",
        desc: "Digital whiteboards, screen sharing, and live chat turn complex curves and models interactive.",
      },
      {
        num: "07",
        title: "Comprehensive Progress Tracking",
        desc: "Regular progress reports highlight strengths and target topics, with optional parent involvement.",
      },
      {
        num: "08",
        title: "Inclusive & Nurturing Community",
        desc: "Learn inside a supportive global community celebrating diversity and mutual encouragement.",
      },
    ],
    pathwayFilterTabs: [
      { id: "all", label: "All Pathways (8)" },
      { id: "school", label: "K-12 School (3)" },
      { id: "exam", label: "AP, College & SAT (3)" },
      { id: "applied", label: "Applied & Econometrics (2)" },
    ],
    pathways: [
      {
        num: "01",
        group: "school",
        title: "Elementary Economics",
        desc: "Start with engaging interactive activities introducing foundational ideas of supply, demand, and choices.",
        bg: "bg-white",
        pill: "bg-[#BAE6FD]",
      },
      {
        num: "02",
        group: "school",
        title: "Middle School Economics",
        desc: "Explore microeconomics, macroeconomics, and foundational econometrics to build a strong analytical base.",
        bg: "bg-lav2",
        pill: "bg-lav",
      },
      {
        num: "03",
        group: "school",
        title: "High School Economics",
        desc: "Tackle international trade, public economics, and advanced econometrics for board exams and honors coursework.",
        bg: "bg-[#FFF4CC]",
        pill: "bg-gold",
      },
      {
        num: "04",
        group: "exam",
        title: "AP Economics",
        desc: "Prepare for rigorous AP Micro & Macro examinations with specialized problem sets and tutor guidance.",
        bg: "bg-[#ECFCCB]",
        pill: "bg-[#A3FF66]",
      },
      {
        num: "05",
        group: "exam",
        title: "College Economics",
        desc: "Navigate introductory and advanced university economics courses with structured 1-on-1 problem solving.",
        bg: "bg-white",
        pill: "bg-[#BAE6FD]",
      },
      {
        num: "06",
        group: "applied",
        title: "Applied Economics",
        desc: "Real-world scenarios covering Behavioral Economics, Game Theory, Industrial Organization, and Labor Economics.",
        bg: "bg-lav2",
        pill: "bg-lav",
      },
      {
        num: "07",
        group: "applied",
        title: "Econometrics",
        desc: "Master statistical modeling, regression intuition, and hypothesis testing used across finance and research.",
        bg: "bg-[#FFF4CC]",
        pill: "bg-gold",
      },
      {
        num: "08",
        group: "exam",
        title: "SAT Economics",
        desc: "Receive focused guidance and exam practice tailored to SAT economics preparation.",
        bg: "bg-[#ECFCCB]",
        pill: "bg-[#A3FF66]",
      },
    ],
    pathwayBannerText:
      "Choose your Economics pathway and book a live trial session with an expert tutor.",
    tutorSummary:
      "Academically qualified with advanced degrees and over 100+ hours of Economics tutoring experience — selected through a rigorous vetting process.",
    advantagesHeading: "Benefits of Choosing Tuitioned for Economics",
    advantages: [
      {
        num: "01",
        title: "Profound Understanding & Mastery",
        desc: "Personalized attention builds deep intuition behind graphs, equations, and policy mechanics.",
      },
      {
        num: "02",
        title: "Build Confidence in Economics",
        desc: "Tailored instruction helps you tackle complex free-response essays and calculations with confidence.",
      },
      {
        num: "03",
        title: "Flexibility & Convenience",
        desc: "Study economics at your own pace and preferred weekly schedule from anywhere worldwide.",
      },
      {
        num: "04",
        title: "Effective, Affordable Instruction",
        desc: "Top-notch academic quality at accessible online tuition compared with traditional in-person tutoring.",
      },
    ],
    stepDownloadDesc:
      "Obtain a comprehensive overview of our Elementary through College & AP Economics curriculum.",
    stepTrialDesc:
      "Meet an Economics tutor live and experience our interactive graphing and whiteboard tools.",
    stepJoinDesc:
      "Begin personalized weekly lessons tailored to your upcoming exams and school pacing.",
    commitmentHighlight: "Learn Economics",
    commitmentText:
      "Whether you’re starting out with supply and demand, preparing for AP Economics, or tackling university Econometrics and Game Theory — Tuitioned supports every step.",
    footerSummary:
      "Live 1-on-1 Economics tutoring aligned with US, UK, CBSE, ICSE, Cambridge, Australian, Canadian, and Gulf curricula.",
  },
};

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function SchoolTimeCourseClient({
  courseKey,
}: {
  courseKey: SchoolTimeCourseKey;
}) {
  const config = SCHOOL_TIME_CONFIGS[courseKey];
  const [sceneIdx, setSceneIdx] = useState(0);
  const [pathwayTab, setPathwayTab] = useState<
    "all" | "school" | "exam" | "applied"
  >("all");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % config.heroScenes.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [config.heroScenes.length]);

  const scene = config.heroScenes[sceneIdx];
  const visiblePathways =
    pathwayTab === "all"
      ? config.pathways
      : config.pathways.filter((p) => p.group === pathwayTab);

  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
      <Navbar />

      {/* Dark Hero */}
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
            <Link href="/k-12-tutoring" className="underline hover:text-white">
              School Time Courses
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
                  href={config.trialHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnCoral}
                >
                  <span>Claim Your Free Trial</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#learning-pathways" className={btnLav}>
                  Explore 8 Pathways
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
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b-2 border-line bg-cream">
                  <img
                    src={config.heroIllustrationSrc}
                    alt={config.heroIllustrationAlt}
                    className="block h-full w-full object-cover"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Learn {config.subjectShort} With Tuitioned
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <p className="text-xs leading-relaxed text-muted">
                    Personalized 1-on-1 mentorship built for clarity,
                    exam readiness, and lasting confidence.
                  </p>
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

      {/* Philosophy & 8 Key Features */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-12 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <span className="inline-block rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                Our Philosophy at Tuitioned
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                {config.philosophyHeading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                {config.philosophyText}
              </p>
            </div>
            <div className="rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <span className="inline-block rounded-full border border-line bg-[#A3FF66] px-3 py-0.5 text-xs font-extrabold text-ink">
                Join the Tuitioned Family
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                {config.familyHeading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {config.familyText}
              </p>
              <a
                href={config.trialHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnCoral} mt-5 text-sm`}
              >
                <span>Claim Your Free Trial</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mb-8 max-w-[740px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Optimal Online Learning Experience
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Key Features of{" "}
              <span className="font-serif italic font-normal text-blue">
                {config.featuresHeadingHighlight}
              </span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {config.keyFeatures.map((feat, idx) => {
              const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
              return (
                <div
                  key={feat.num}
                  className="rounded-[18px] border-2 border-line bg-cream p-5 shadow-[4px_4px_0_#16130f]"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-full border border-line bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
                      {feat.num}
                    </span>
                    <Icon className="h-4 w-4 text-blue" />
                  </div>
                  <h3 className="text-base font-extrabold text-ink">
                    {feat.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8 Learning Pathways */}
      <section
        id="learning-pathways"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[640px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Every Stage Covered
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                {config.subjectShort}{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Learning Pathways
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {config.pathwayFilterTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPathwayTab(tab.id)}
                  className={`cursor-pointer rounded-full border-2 border-line px-3.5 py-1.5 text-xs font-extrabold transition ${
                    pathwayTab === tab.id
                      ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                      : "bg-white text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visiblePathways.map((path) => (
              <div
                key={path.num}
                className={`flex flex-col justify-between rounded-[20px] border-2 border-line ${path.bg} p-5 shadow-[5px_5px_0_#16130f]`}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span
                      className={`rounded-full border border-line ${path.pill} px-2.5 py-0.5 text-[11px] font-extrabold text-ink`}
                    >
                      Pathway {path.num}
                    </span>
                    <FileSpreadsheet className="h-4 w-4 text-ink" />
                  </div>
                  <h3 className="text-lg font-extrabold text-ink">
                    {path.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {path.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[20px] border-2 border-line bg-dark p-6 text-white shadow-[6px_6px_0_#16130f] sm:flex-row sm:items-center">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#FEF08A]">
                Start Your Learning Journey Today!
              </div>
              <p className="mt-1 text-sm text-[#cfd7d1]">
                {config.pathwayBannerText}
              </p>
            </div>
            <a
              href={config.trialHref}
              target="_blank"
              rel="noopener noreferrer"
              className={btnCoral}
            >
              <span>Claim Your Free Trial</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Tutor Profiles, Advantages & 3 Start Steps */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-12 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[22px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[6px_6px_0_#16130f] lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-blue" />
                Tutor Profiles
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Vetted {config.subjectShort} Tutors (100+ Hrs)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                {config.tutorSummary}
              </p>
              <Link href="/tutors" className={`${btnLav} mt-5 text-sm`}>
                <span>Browse Tutor Directory</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <h3 className="mb-4 text-lg font-extrabold text-ink">
                {config.advantagesHeading}
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {config.advantages.map((adv, idx) => {
                  const Icon = ADVANTAGE_ICONS[idx % ADVANTAGE_ICONS.length];
                  return (
                    <div
                      key={adv.num}
                      className="rounded-[18px] border-2 border-line bg-cream p-5 shadow-[4px_4px_0_#16130f]"
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <span className="rounded-full border border-line bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
                          Advantage {adv.num}
                        </span>
                        <Icon className="h-4 w-4 text-blue" />
                      </div>
                      <h4 className="text-sm font-extrabold text-ink">
                        {adv.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">
                        {adv.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 3 Steps */}
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                step: "Step 01",
                title: "Download the Syllabus",
                desc: config.stepDownloadDesc,
                icon: FileText,
                bg: "bg-cream",
              },
              {
                step: "Step 02",
                title: "Book a Free Trial",
                desc: config.stepTrialDesc,
                icon: BarChart3,
                bg: "bg-lav2",
              },
              {
                step: "Step 03",
                title: "Join Us Now",
                desc: config.stepJoinDesc,
                icon: HeartHandshake,
                bg: "bg-[#ECFCCB]",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className={`rounded-[18px] border-2 border-line ${item.bg} p-5 shadow-[5px_5px_0_#16130f]`}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="rounded-full border border-line bg-white px-2.5 py-0.5 text-xs font-extrabold text-ink">
                      {item.step}
                    </span>
                    <Icon className="h-4 w-4 text-ink" />
                  </div>
                  <h3 className="text-lg font-extrabold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Commitment & Closing CTA */}
      <section className="bg-graph-paper-blue py-16">
        <div className="mx-auto w-full max-w-[840px] px-5 text-center">
          <div className="rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
              <MessageCircle className="h-3.5 w-3.5 text-[#FF4422]" />
              Our Commitment · Beginners to College Courses
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Transform How You{" "}
              <span className="font-serif italic font-normal text-blue">
                {config.commitmentHighlight}
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-[580px] text-[15px] text-muted">
              {config.commitmentText}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3.5">
              <a
                href={config.trialHref}
                target="_blank"
                rel="noopener noreferrer"
                className={btnCoral}
              >
                <span>Claim Your Free Trial</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <Link href="/contact-us" className={btnLav}>
                Contact Us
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
              <p className="leading-relaxed">{config.footerSummary}</p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Subjects</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/learn-economics"
                    className="underline hover:text-white"
                  >
                    Economics Tutoring
                  </Link>
                </li>
                <li>
                  <Link
                    href="/learn-business-studies"
                    className="underline hover:text-white"
                  >
                    Business Studies Tutoring
                  </Link>
                </li>
                <li>
                  <Link
                    href="/learn-accounts"
                    className="underline hover:text-white"
                  >
                    Accounts Tutoring
                  </Link>
                </li>
                <li>
                  <Link href="/math" className="underline hover:text-white">
                    Online Math Tutoring
                  </Link>
                </li>
                <li>
                  <Link href="/english" className="underline hover:text-white">
                    Online English Tutoring
                  </Link>
                </li>
                <li>
                  <Link href="/science" className="underline hover:text-white">
                    Online Science Tutoring
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Explore</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/k-12-tutoring"
                    className="underline hover:text-white"
                  >
                    K-12 Tutoring
                  </Link>
                </li>
                <li>
                  <Link href="/tutors" className="underline hover:text-white">
                    Our Tutors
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
              <Briefcase className="h-3.5 w-3.5" />
              <span>© 2026 Tuitioned. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
