"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  Compass,
  CreditCard,
  FileText,
  Globe,
  GraduationCap,
  Headphones,
  HeartHandshake,
  Landmark,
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

const HERO_SCENES = [
  {
    id: "de-gold",
    gridBg: "#FEF08A",
    pillText: "CEFR Levels A1 to C2",
    subText: "Goethe-Zertifikat · TestDaF · ÖSD · telc Exam Prep",
    cursorText: "Free German Trial",
    cursorBg: "#FF4422",
  },
  {
    id: "de-lav",
    gridBg: "#d9c9ff",
    pillText: "100+ Hrs Experienced Tutors",
    subText: "Personalized 1-on-1 online German classes for all levels",
    cursorText: "A1 · A2 · B1 · B2 · C1 · C2",
    cursorBg: "#1f4fff",
  },
  {
    id: "de-lime",
    gridBg: "#A3FF66",
    pillText: "Interactive Whiteboards",
    subText: "Recorded sessions, progress tracking & 24/7 support",
    cursorText: "Weekdays & Weekends",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "LEARN GERMAN WITH TUITIONED",
  "CEFR LEVELS: A1 · A2 · B1 · B2 · C1 · C2",
  "GOETHE-ZERTIFIKAT · TESTDAF · ÖSD · TELC · DSD · DTZ",
  "100+ HOURS QUALIFIED GERMAN TUTORS",
  "PRIVATE 1-ON-1 ONLINE GERMAN SESSIONS",
  "CLAIM YOUR FREE GERMAN TRIAL TODAY",
];

const INTRO_PILLARS = [
  {
    title: "Embark on Your German Journey",
    desc: "Welcome to Tuitioned, your premier destination for online German language learning! Designed to cater to learners of all levels—from beginners to advanced—with experienced tutors, a comprehensive curriculum, and innovative teaching methods.",
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
  {
    title: "Commitment to Excellence",
    desc: "We believe everyone can excel in German with the right guidance and resources. Our tutors make German accessible, engaging, and enjoyable while nurturing curiosity, critical thinking, and deep appreciation for the German language.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    title: "Join the Tuitioned Family",
    desc: "Transform the way you learn German with Tuitioned! Our online tutors are ready to guide you on your German learning journey—join us today and unlock your German language potential.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
] as const;

const WHY_LEARN_GERMAN = [
  {
    title: "Global Importance",
    desc: "At Tuitioned, we understand that German is the most widely spoken language in Europe and holds significant importance in the global business, research, and cultural landscape. We aim to equip you with this powerful communication tool.",
    icon: Globe,
    bg: "bg-white",
    badge: "bg-[#BAE6FD]",
  },
  {
    title: "Career Opportunities",
    desc: "Our German language program is designed keeping in mind the career prospects that knowledge of German can bring. Many multinational corporations have their headquarters in German-speaking countries and look for employees who speak German.",
    icon: Briefcase,
    bg: "bg-lav2",
    badge: "bg-lav",
  },
  {
    title: "Cultural Experience",
    desc: "German is the language of Goethe, Kafka, Mozart, Bach, and Beethoven. Learn German with Tuitioned to gain insights into the rich cultural heritage of German-speaking countries.",
    icon: BookOpen,
    bg: "bg-[#FFF4CC]",
    badge: "bg-gold",
  },
  {
    title: "Academic Reasons",
    desc: "Germany offers a wide range of study opportunities with numerous highly ranked universities. Knowing German also provides a significant advantage for academic research—our program prepares you for these pursuits.",
    icon: Landmark,
    bg: "bg-[#ECFCCB]",
    badge: "bg-[#A3FF66]",
  },
] as const;

const CERT_CATEGORIES = [
  { id: "all", label: "All Exams (9)" },
  { id: "general", label: "General Proficiency" },
  { id: "specific", label: "Specific Focus" },
  { id: "immigration", label: "Immigration & Bonus" },
] as const;

type CertCategory = (typeof CERT_CATEGORIES)[number]["id"];

const GERMAN_CERTIFICATIONS = [
  {
    category: "general",
    groupLabel: "General Proficiency",
    title: "Goethe-Zertifikat",
    desc: "Offered by the renowned Goethe-Institut, these exams cover all levels from A1 (beginner) to C2 (proficiency). Widely recognized for immigration, university entrance, and employment purposes, providing a comprehensive assessment of your German language abilities.",
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
  {
    category: "general",
    groupLabel: "General Proficiency",
    title: "TestDaF (Test Deutsch als Fremdsprache)",
    desc: "The gold standard for university admission in Germany, this standardized test assesses reading, writing, listening, and speaking skills at levels B2–C1. Mastering the TestDaF opens doors to higher education in the heart of Europe.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    category: "general",
    groupLabel: "General Proficiency",
    title: "Österreichisches Sprachdiplom Deutsch (ÖSD)",
    desc: "Aligned with the Common European Framework of Reference for Languages (CEFR), ÖSD exams offer levels from A1 to C2 and are ideal for those aiming to study or work in Austria.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    category: "general",
    groupLabel: "General Proficiency",
    title: "telc (The European Language Certificates)",
    desc: "With a vast selection of exams catering to diverse needs, telc provides flexibility. From general proficiency to business German, you can choose the exam that best fits your goals and future aspirations.",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
  {
    category: "specific",
    groupLabel: "Specific Focus",
    title: "Deutsches Sprachdiplom (DSD)",
    desc: "This prestigious high-level exam, awarded by the Conference of Ministers of Education in Germany, is designed for students aiming to study at German universities, setting you apart in the competitive academic landscape.",
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
  {
    category: "specific",
    groupLabel: "Specific Focus",
    title: "Goethe Business Certificates (WiDaF and Wirtschaftsdeutsch)",
    desc: "Geared towards professional development, these exams assess German language skills specifically within a business context—giving you an edge in the international job market.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    category: "specific",
    groupLabel: "Specific Focus",
    title: "Zertifikat Deutsch für den Beruf (ZDfB)",
    desc: "Recognized by German employers and chambers of commerce, this certification focuses on vocational German, equipping you with the language skills to thrive in various professional settings.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    category: "immigration",
    groupLabel: "Immigration",
    title: "Test of German for Immigrants (DTZ)",
    desc: "Mandatory for obtaining a residence permit in Germany, this exam assesses basic German language skills needed for everyday life and integration into the community.",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
  {
    category: "immigration",
    groupLabel: "Bonus",
    title: "Deutsche Spracholympiade (DSO)",
    desc: "A unique challenge for high school students with advanced German proficiency, the DSO tests not only linguistic skills but also creativity and cultural understanding.",
    bg: "bg-white",
    pill: "bg-[#FEF08A]",
  },
] as const;

const CEFR_LEVELS = [
  {
    code: "A1",
    tier: "Beginner Foundations",
    summary:
      "Start from scratch with everyday German expressions, foundational grammar, pronunciation, basic greetings, and simple interactions.",
    bg: "bg-[#ECFCCB]",
  },
  {
    code: "A2",
    tier: "Elementary Communication",
    summary:
      "Expand practical vocabulary for daily life, shopping, work, travel, and connected short conversations in familiar contexts.",
    bg: "bg-[#BAE6FD]/60",
  },
  {
    code: "B1",
    tier: "Intermediate Fluency",
    summary:
      "Build independence in expressing opinions, handling travel and work conversations, reading intermediate texts, and writing structured responses.",
    bg: "bg-lav2",
  },
  {
    code: "B2",
    tier: "Upper-Intermediate Mastery",
    summary:
      "Tackle complex discussions, academic and business topics, nuanced reading/listening, and TestDaF/Goethe exam readiness.",
    bg: "bg-[#FFF4CC]",
  },
  {
    code: "C1",
    tier: "Advanced Academic & Career",
    summary:
      "Achieve fluent, spontaneous communication for German university admission (TestDaF/DSD), research, and executive workplace environments.",
    bg: "bg-[#FBCFE8]/50",
  },
  {
    code: "C2",
    tier: "Near-Native Proficiency",
    summary:
      "Master subtle idioms, cultural literature, sophisticated argumentation, and complete linguistic competence across all contexts.",
    bg: "bg-white",
  },
] as const;

const WHY_CHOOSE_GERMAN = [
  {
    title: "Experienced Tutors",
    desc: "Language experts and experienced educators who understand the nuances of teaching German online and are dedicated to your goals.",
    icon: GraduationCap,
  },
  {
    title: "Innovative Teaching Methodology",
    desc: "Interactive and immersive methods using curated tools and resources to make learning German fun, memorable, and effective.",
    icon: Sparkles,
  },
  {
    title: "Personalized Learning",
    desc: "A flexible German curriculum tailored around your individual pace, target CEFR level, and personal or career objectives.",
    icon: Compass,
  },
  {
    title: "Proven Success Rate",
    desc: "A strong track record of students mastering German for exams, university admission, relocation, and international work.",
    icon: Award,
  },
  {
    title: "24/7 Support",
    desc: "Our support team is available round the clock to assist you with any scheduling, learning, or technical queries.",
    icon: Headphones,
  },
  {
    title: "Customized German Learning Plan",
    desc: "A dedicated plan built to tackle your specific challenges and evolve seamlessly as you advance through CEFR stages.",
    icon: FileText,
  },
  {
    title: "Qualified German Tutors (100+ Hrs)",
    desc: "Tutors holding advanced degrees with 100+ hours of German tutoring experience who blend passion with deep subject mastery.",
    icon: UserCheck,
  },
  {
    title: "Private Online German Sessions",
    desc: "Secure, distraction-free 1-on-1 settings where you can ask questions freely and get instant pronunciation and grammar feedback.",
    icon: ShieldCheck,
  },
  {
    title: "Advanced Interactive Learning Tools",
    desc: "Digital whiteboards, screen sharing, and live chat turn complex German cases, word order, and conversation into engaging practice.",
    icon: Laptop,
  },
  {
    title: "Comprehensive Progress Tracking",
    desc: "Regular progress reports highlighting strengths and growth areas, with optional parent involvement for younger learners.",
    icon: LineChart,
  },
  {
    title: "Inclusive Nurturing Community",
    desc: "Join a supportive learning community where diversity is celebrated and every learner feels encouraged to speak confidently.",
    icon: Users,
  },
] as const;

const PRICING_CARDS = [
  {
    title: "Pricing for Each Level",
    desc: "Separate pricing for each level of our German language program, structured to reflect the depth and complexity of A1–C2 stages.",
  },
  {
    title: "Discount Offers",
    desc: "Attractive multi-level bundle discounts for loyal students enrolling in two or more levels at once, plus periodic special offers.",
  },
  {
    title: "Payment Methods",
    desc: "Flexible payment convenience accepting credit/debit cards, bank transfers, and digital wallets.",
  },
  {
    title: "Inclusive Pricing",
    desc: "All listed prices are inclusive of applicable taxes. Contact our support team anytime for transparent plan details.",
  },
] as const;

const GERMAN_FAQS = [
  {
    q: "Q1: What is the duration of each level in the German language program at Tuitioned?",
    a: "The duration of each level can vary depending on the learner’s pace. However, on average, each level takes about 3 months to complete.",
  },
  {
    q: "Q2: Can I switch levels in the middle of the course at Tuitioned?",
    a: "Yes, you can switch levels in the middle of the course. However, we recommend completing a level before moving on to the next for a comprehensive learning experience.",
  },
  {
    q: "Q3: What if I miss a class at Tuitioned?",
    a: "All our classes are recorded and can be accessed at any time for your convenience.",
  },
  {
    q: "Q4: How often are the classes held at Tuitioned?",
    a: "The frequency of the classes can be customized according to your convenience. You can choose to have classes every day, every alternate day, or even just on weekends.",
  },
  {
    q: "Q5: What if I have doubts or questions outside of class hours at Tuitioned?",
    a: "Our tutors and support team are available all the time to help you with any doubts or questions you may have.",
  },
  {
    q: "Q6: What if I’m not satisfied with the German course at Tuitioned?",
    a: "We strive to provide the best learning experience. However, if you’re not satisfied, we offer a money-back guarantee within the first week of the course.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function GermanLanguagePageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [certTab, setCertTab] = useState<CertCategory>("all");
  const [activeCefr, setActiveCefr] = useState<string>("A1");
  const [openFaqs, setOpenFaqs] = useState<number[]>([0]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaqs((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const scene = HERO_SCENES[sceneIdx];
  const visibleCerts =
    certTab === "all"
      ? GERMAN_CERTIFICATIONS
      : GERMAN_CERTIFICATIONS.filter((c) => c.category === certTab);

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
            <Link
              href="/online-language-tutors"
              className="underline hover:text-white"
            >
              Language Courses
            </Link>
            <span>»</span>
            <span className="text-[#FEF08A]">German</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>Enjoy a free trial on an exclusive German course</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[50px]">
                Tuitioned: Your Online{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  German Language
                </span>{" "}
                Tutoring Platform
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Embark on your German language journey with Tuitioned! Designed
                for learners from beginner (A1) to proficiency (C2), combining
                experienced tutors, a comprehensive curriculum, and innovative
                interactive tools to unlock fluency.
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
                <a href="#cefr-program" className={btnLav}>
                  Explore A1–C2 Program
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
                    src="/illustrations/german-language.jpg"
                    alt="Online German Language Tutoring at Tuitioned"
                    className="block h-full w-full object-cover"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Learn German With Tuitioned
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <p className="text-xs leading-relaxed text-muted">
                    Personalized 1-on-1 instruction tailored for careers,
                    German universities, relocation, and official certifications.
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
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`}>{item}</span>
          ))}
        </div>
      </div>

      {/* Mission & Commitment */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Learn German with Tuitioned
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                Our Commitment to{" "}
                <span className="font-serif italic font-normal text-blue">
                  Excellence
                </span>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-muted lg:col-span-5">
              Empowering learners worldwide to master German at every stage —
              from foundational speaking confidence to advanced university and
              workplace proficiency.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {INTRO_PILLARS.map((item) => (
              <div
                key={item.title}
                className={`rounded-[18px] border-2 border-line ${item.bg} p-6 shadow-[5px_5px_0_#16130f]`}
              >
                <span
                  className={`inline-block rounded-full border border-line ${item.pill} px-3 py-0.5 text-xs font-extrabold text-ink`}
                >
                  {item.title}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-ink/85">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Learn German with Tuitioned */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[760px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Your Gateway to Mastering German
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Why Learn German with{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Tuitioned?
              </span>
            </h2>
            <p className="mt-2.5 text-[15px] text-muted">
              Discover the benefits of learning German and how it opens up a
              world of career, university, and cultural opportunities.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {WHY_LEARN_GERMAN.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex items-start gap-4 rounded-[18px] border-2 border-line ${item.bg} p-6 shadow-[5px_5px_0_#16130f]`}
                >
                  <div
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border-2 border-line ${item.badge} shadow-[2px_2px_0_#16130f]`}
                  >
                    <Icon className="h-5 w-5 text-ink" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications & Exams */}
      <section className="border-b-2 border-line bg-lav2/65 py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[660px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Government-Approved Exams
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                Certifications and{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Exams
                </span>
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
                Our German program prepares you for accredited language
                certifications across university admissions, careers, and
                immigration.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CERT_CATEGORIES.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCertTab(tab.id)}
                  className={`cursor-pointer rounded-full border-2 border-line px-3.5 py-1.5 text-xs font-extrabold transition ${
                    certTab === tab.id
                      ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                      : "bg-white text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleCerts.map((cert) => (
              <div
                key={cert.title}
                className={`rounded-[18px] border-2 border-line ${cert.bg} p-5 shadow-[5px_5px_0_#16130f]`}
              >
                <span
                  className={`inline-block rounded-full border border-line ${cert.pill} px-2.5 py-0.5 text-[11px] font-extrabold text-ink`}
                >
                  {cert.groupLabel}
                </span>
                <h3 className="mt-3 text-lg font-extrabold text-ink">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {cert.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Overview, CEFR Levels A1-C2 & Course Details */}
      <section
        id="cefr-program"
        className="border-b-2 border-line bg-white py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 max-w-[780px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Program Overview (A1 – C2)
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
              Six CEFR Proficiency{" "}
              <span className="font-serif italic font-normal text-blue">
                Levels
              </span>
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
              Structured into A1, A2, B1, B2, C1, and C2 levels — with each
              stage covering grammar, vocabulary, pronunciation, conversation,
              reading, and writing using regularly updated, interactive content.
            </p>
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            {CEFR_LEVELS.map((lvl) => (
              <button
                key={lvl.code}
                type="button"
                onClick={() => setActiveCefr(lvl.code)}
                className={`cursor-pointer rounded-full border-2 border-line px-4 py-1.5 text-xs font-extrabold transition ${
                  activeCefr === lvl.code
                    ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                    : "bg-cream text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                }`}
              >
                Level {lvl.code} · {lvl.tier}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CEFR_LEVELS.map((lvl) => {
              const isSelected = activeCefr === lvl.code;
              return (
                <div
                  key={lvl.code}
                  onClick={() => setActiveCefr(lvl.code)}
                  className={`cursor-pointer rounded-[18px] border-2 border-line ${lvl.bg} p-5 transition ${
                    isSelected
                      ? "-translate-y-0.5 shadow-[6px_6px_0_#16130f]"
                      : "opacity-85 shadow-[3px_3px_0_#16130f]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                      CEFR {lvl.code}
                    </span>
                    <span className="text-[11px] font-bold text-muted">
                      {lvl.tier}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink/85">
                    {lvl.summary}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Course Structure / Content / Course Details */}
          <div className="mt-10 rounded-[22px] border-2 border-line bg-cream p-6 shadow-[6px_6px_0_#16130f] sm:p-8">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                  Course Details
                </div>
                <h3 className="text-2xl font-extrabold text-ink">
                  Dive Deeper into Tuitioned’s German Language Program
                </h3>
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
              <div className="rounded-2xl border-2 border-line bg-white p-4">
                <div className="text-sm font-extrabold text-ink">
                  Detailed Syllabus
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  Covers all aspects of the German language — grammar,
                  vocabulary, conversation, pronunciation, reading, and writing.
                </p>
              </div>
              <div className="rounded-2xl border-2 border-line bg-white p-4">
                <div className="text-sm font-extrabold text-ink">
                  Teaching Methods
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  Interactive lessons, curated multimedia resources, and
                  practical real-life speaking and comprehension exercises.
                </p>
              </div>
              <div className="rounded-2xl border-2 border-line bg-white p-4">
                <div className="text-sm font-extrabold text-ink">
                  Assessment Methods
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  Regular assessments track your progress across CEFR tiers and
                  pinpoint exact areas for faster fluency growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11 Why Choose Us Cards */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 max-w-[780px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Experience the Art of Learning German
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Why Choose{" "}
              <span className="font-serif italic font-normal text-blue">
                Tuitioned?
              </span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_GERMAN.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border-2 border-line bg-white p-4 shadow-[4px_4px_0_#16130f]"
                >
                  <div className="mb-2.5 grid h-9 w-9 place-items-center rounded-lg border border-line bg-cream">
                    <Icon className="h-4 w-4 text-ink" />
                  </div>
                  <h3 className="text-sm font-extrabold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tutor Profiles, Success Stories & Who We Serve */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-12 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[22px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[6px_6px_0_#16130f] lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-blue" />
                German Tutor Profiles
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Vetted Educators With 100+ Hours Experience
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Our tutors hold advanced degrees and undergo a rigorous
                selection process evaluating qualifications, teaching mastery,
                and diverse cultural perspectives.
              </p>
              <Link href="/tutors" className={`${btnLav} mt-5 text-sm`}>
                <span>View German Tutors</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-[20px] border-2 border-line bg-cream p-5 shadow-[5px_5px_0_#16130f]">
                <span className="inline-block rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
                  Success Story · Business Travel
                </span>
                <h3 className="mt-2.5 text-lg font-extrabold text-ink">
                  Max Müller
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  A US software engineer who enrolled as a complete beginner due
                  to frequent business trips to Germany — achieved conversational
                  proficiency within months to communicate with German
                  colleagues.
                </p>
              </div>
              <div className="rounded-[20px] border-2 border-line bg-lav2 p-5 shadow-[5px_5px_0_#16130f]">
                <span className="inline-block rounded-full border border-line bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
                  Success Story · Career Growth
                </span>
                <h3 className="mt-2.5 text-lg font-extrabold text-ink">
                  Sophia Schneider
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  A freelance writer from Canada who progressed consistently
                  despite a busy schedule — now confidently using German to
                  unlock broader international writing opportunities.
                </p>
              </div>
            </div>
          </div>

          {/* Pricing + Start Steps */}
          <div className="mb-10 max-w-[740px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Invest in Your German Language Journey
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Pricing at{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Tuitioned
              </span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRICING_CARDS.map((card) => (
              <div
                key={card.title}
                className="rounded-[18px] border-2 border-line bg-cream p-5 shadow-[4px_4px_0_#16130f]"
              >
                <CreditCard className="mb-2.5 h-5 w-5 text-blue" />
                <h3 className="text-base font-extrabold text-ink">
                  {card.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          {/* 3 Steps */}
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                step: "Step 01",
                title: "Download the Syllabus",
                desc: "Get a comprehensive overview of our A1–C2 curriculum to know what to expect.",
                icon: FileText,
                bg: "bg-white",
              },
              {
                step: "Step 02",
                title: "Book a Free Trial",
                desc: "Experience our platform firsthand, meet our tutors, and test our interactive tools.",
                icon: Calendar,
                bg: "bg-lav2",
              },
              {
                step: "Step 03",
                title: "Join Us Now",
                desc: "Ready for high school, college, work, or beginners German? Start your journey today!",
                icon: HeartHandshake,
                bg: "bg-[#FFF4CC]",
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

      {/* FAQs */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[820px] px-5">
          <div className="text-center">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Simplifying Your German Learning Journey
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              FAQs at{" "}
              <span className="font-serif italic font-normal">Tuitioned</span>
            </h2>
          </div>

          <div className="mt-9 space-y-3">
            {GERMAN_FAQS.map((faq, index) => {
              const isOpen = openFaqs.includes(index);
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-[14px] border-2 border-line bg-white shadow-[3px_3px_0_#16130f]"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-base font-bold text-ink"
                  >
                    <span>{faq.q}</span>
                    <span
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-line text-base leading-none transition ${
                        isOpen ? "rotate-45 bg-[#A3FF66]" : "bg-cream"
                      }`}
                    >
                      +
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-black/10 px-5 py-4 text-sm leading-relaxed text-muted">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-graph-paper-blue py-16">
        <div className="mx-auto w-full max-w-[820px] px-5 text-center">
          <div className="rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
              <MessageCircle className="h-3.5 w-3.5 text-[#FF4422]" />
              Money-Back Guarantee First Week
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Transform the Way You{" "}
              <span className="font-serif italic font-normal text-blue">
                Learn German
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-[15px] text-muted">
              Whether you’re a beginner learning the basics, a high school or
              college student, or preparing for Goethe, TestDaF, ÖSD, or telc —
              join Tuitioned today.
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
              <Link href="/contact-us" className={btnLav}>
                Contact Support Team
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
                CEFR A1–C2 online German tutoring for global learners, exam
                candidates, and professionals.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Languages</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/online-language-tutors/german"
                    className="underline hover:text-white"
                  >
                    Learn German
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-language-tutors/french"
                    className="underline hover:text-white"
                  >
                    Learn French
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-language-tutors"
                    className="underline hover:text-white"
                  >
                    All Language Courses
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Explore</h4>
              <ul className="space-y-2 text-xs">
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
            <div className="text-xs text-[#8f9a93]">
              © 2026 Tuitioned. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
