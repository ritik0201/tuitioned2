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
  Clock,
  Compass,
  CreditCard,
  FileText,
  Globe,
  GraduationCap,
  Headphones,
  HeartHandshake,
  Landmark,
  Languages,
  Laptop,
  MessageCircle,
  Mic,
  MousePointer2,
  Sparkles,
  UserCheck,
  Volume2,
  Wrench,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "jp-pink",
    gridBg: "#FBCFE8",
    pillText: "Hiragana · Katakana · Kanji",
    subText: "JLPT (N5–N1), BJT, JEF & J-Test Exam Readiness",
    cursorText: "Free Japanese Trial",
    cursorBg: "#FF4422",
  },
  {
    id: "jp-gold",
    gridBg: "#FEF08A",
    pillText: "Beginner to C2 Mastery",
    subText: "Live 1-on-1 speaking, script mastery & cultural etiquette",
    cursorText: "Qualified Japanese Tutors",
    cursorBg: "#1f4fff",
  },
  {
    id: "jp-lav",
    gridBg: "#d9c9ff",
    pillText: "Flexible Global Timings",
    subText: "Interactive lessons tailored to your pace and goals",
    cursorText: "24/7 Learning Support",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "MASTER JAPANESE WITH TUITIONED",
  "HIRAGANA · KATAKANA · KANJI",
  "JLPT N5–N1 · BJT · JEF · J-TEST PREPARATION",
  "QUALIFIED JAPANESE LANGUAGE & LITERATURE TUTORS",
  "INTERACTIVE 1-ON-1 ONLINE JAPANESE LESSONS",
  "CLAIM YOUR FREE JAPANESE TRIAL",
];

const WELCOME_PILLARS = [
  {
    title: "Welcome to Tuitioned",
    desc: "Your premier destination for mastering Japanese online — dedicated to high-quality, engaging, and effective lessons that build fluency and cultural appreciation.",
    bg: "bg-white",
    pill: "bg-[#FBCFE8]",
  },
  {
    title: "Who We Are",
    desc: "A leading online tutoring service with a passion for languages, helping students bridge cultural gaps, build connections, and unlock global opportunities.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    title: "Our Japanese Program",
    desc: "More than a course — a structured journey designed by experienced educators and language experts suitable for complete beginners through advanced learners.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    title: "Join Us Today",
    desc: "Explore our structured Japanese levels, meet dedicated tutors, and start your personalized path toward confident speaking, reading, and writing.",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
] as const;

const WHY_LEARN_JAPANESE = [
  {
    num: "01",
    title: "Cultural Insight",
    desc: "Understanding Japanese lets you explore Japan’s rich culture — from ancient traditions and etiquette to cinema, literature, and modern pop culture.",
    icon: Sparkles,
    bg: "bg-white",
    badge: "bg-[#FBCFE8]",
  },
  {
    num: "02",
    title: "Career Advancement",
    desc: "With Japan standing among the world’s largest economies, Japanese proficiency provides a real edge across global business, technology, engineering, and tourism.",
    icon: Briefcase,
    bg: "bg-lav2",
    badge: "bg-lav",
  },
  {
    num: "03",
    title: "Academic Pursuits",
    desc: "Japan is renowned for innovation and leading universities. Mastering Japanese opens doors to international research, scholarships, and study programs in Japan.",
    icon: Landmark,
    bg: "bg-[#FFF4CC]",
    badge: "bg-gold",
  },
  {
    num: "04",
    title: "Personal Growth",
    desc: "Mastering a rich script system like Hiragana, Katakana, and Kanji sharpens cognitive memory and brings lasting pride and personal accomplishment.",
    icon: Globe,
    bg: "bg-[#ECFCCB]",
    badge: "bg-[#A3FF66]",
  },
] as const;

const WHY_CHOOSE_JAPANESE = [
  {
    title: "Expert Tutors",
    desc: "Experienced professionals passionate about teaching and trained to foster an encouraging learning environment.",
    icon: GraduationCap,
  },
  {
    title: "Personalized Learning",
    desc: "Every learner is unique — our tutors adapt pace, scripts, and speaking focus to match your exact goals.",
    icon: Compass,
  },
  {
    title: "Interactive Lessons",
    desc: "Engaging activities, visual flashcards, and conversation prompts keep sessions lively and memorable.",
    icon: Laptop,
  },
  {
    title: "Flexible Scheduling",
    desc: "Choose timings across your weekday or weekend calendar so Japanese fits seamlessly into your routine.",
    icon: Clock,
  },
  {
    title: "Affordable Pricing",
    desc: "Competitive tuition across all course tiers with packages designed to fit different learning budgets.",
    icon: CreditCard,
  },
  {
    title: "Proven Results",
    desc: "Consistent student milestones in conversational fluency, script literacy, and official JLPT exam success.",
    icon: Award,
  },
] as const;

const CERTIFICATIONS = [
  {
    code: "01 · JLPT",
    title: "Japanese Language Proficiency Test (JLPT)",
    desc: "Standardized exam assessing proficiency across five levels from N5 (beginner) to N1 (highest), held twice a year on the first Sundays of July and December worldwide.",
    bg: "bg-white",
    pill: "bg-[#FBCFE8]",
  },
  {
    code: "02 · BJT",
    title: "Business Japanese Proficiency Test (BJT)",
    desc: "Measures Japanese required for professional settings across four levels (N4 to N1) — covering business reading, presentations, and workplace negotiations.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    code: "03 · JEF",
    title: "Japanese Language Examination (JEF)",
    desc: "Bridges Japan and the global community by testing foundational Japanese communication skills for everyday conversation and travel across levels A4 to A1.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    code: "04 · J-Test",
    title: "Practical Japanese Proficiency Test (J-Test)",
    desc: "Evaluates practical Japanese needed for study, employment, and business in Japan across six proficiency tiers ranging from A1 through C2.",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
] as const;

const CURRICULUM_PILLARS = [
  {
    title: "Grammar",
    desc: "Master Japanese sentence structure, particles, verb conjugations, and polite vs casual grammatical patterns.",
    icon: BookOpen,
  },
  {
    title: "Vocabulary",
    desc: "Build high-frequency daily, travel, academic, and business vocabulary alongside natural idiomatic usage.",
    icon: Languages,
  },
  {
    title: "Pronunciation",
    desc: "Refine pitch accent, vowel clarity, and natural rhythm with guided tutor modeling and audio drills.",
    icon: Mic,
  },
  {
    title: "Reading & Writing",
    desc: "Learn to read and write smoothly in Hiragana, Katakana, and progressive Kanji characters in real context.",
    icon: FileText,
  },
  {
    title: "Listening & Speaking",
    desc: "Build spontaneous conversational ease through interactive dialogues, listening comprehension, and roleplay.",
    icon: Volume2,
  },
  {
    title: "Cultural Understanding",
    desc: "Understand Japanese customs, formal keigo etiquette, greetings, and cultural context alongside the language.",
    icon: Sparkles,
  },
] as const;

const COURSE_LEVELS = [
  {
    id: "beginner",
    title: "Beginner Level",
    badge: "Hiragana · Katakana · Core Foundations",
    desc: "Perfect for those starting their Japanese language journey. Learn basic grammar, everyday vocabulary, pronunciation, and begin reading and writing in Hiragana and Katakana.",
    pricingNote: "Competitively priced for a high-value start to Japanese.",
    bg: "bg-[#ECFCCB]",
  },
  {
    id: "intermediate",
    title: "Intermediate Level",
    badge: "Expanded Grammar · Kanji Start",
    desc: "Built for learners who have mastered the basics and want to level up. Dive deeper into sentence grammar, broaden conversational vocabulary, and begin reading and writing Kanji.",
    pricingNote: "Balanced pricing reflecting expanded curriculum breadth.",
    bg: "bg-lav2",
  },
  {
    id: "advanced",
    title: "Advanced Level",
    badge: "Full Fluency · Complex Kanji & JLPT Prep",
    desc: "Designed for learners aiming for fluency. Master complex grammar nuances, enrich vocabulary for business or university life, and refine reading and writing skills in Kanji.",
    pricingNote: "Comprehensive curriculum kept accessible and affordable.",
    bg: "bg-[#FFF4CC]",
  },
] as const;

const JAPANESE_FAQS = [
  {
    q: "Q1: What is the duration of each level in the Japanese language program at Tuitioned?",
    a: "Level duration adapts to your weekly lesson cadence and pace — whether you choose a relaxed schedule or a fast-track study package. Most learners complete a foundational level within roughly 3 months of steady lessons.",
  },
  {
    q: "Q2: Can I switch levels in the middle of the course at Tuitioned?",
    a: "Yes. If an assessment shows you are ready to move faster or need extra review, you can switch levels mid-course, though we usually advise completing core script and grammar milestones cleanly.",
  },
  {
    q: "Q3: What if I miss a class at Tuitioned?",
    a: "Sessions can be rescheduled flexibly in coordination with your tutor, and lesson recaps and class materials ensure you stay smoothly on track.",
  },
  {
    q: "Q4: How often are the classes held at Tuitioned?",
    a: "Class frequency is customizable — pick daily sessions for intensive exam prep, alternate-day classes, or weekend batches tailored around school or work.",
  },
  {
    q: "Q5: What if I have doubts or questions outside of class hours at Tuitioned?",
    a: "Our tutors and 24/7 support team are happy to answer questions about grammar, Kana/Kanji practice, or scheduling whenever you need help.",
  },
  {
    q: "Q6: What if I’m not satisfied with the Japanese course at Tuitioned?",
    a: "Your trial lesson lets you meet your tutor and experience our platform before committing, and our support team is always available to adjust tutor matching or plans if your needs change.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function JapaneseLanguagePageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeLevel, setActiveLevel] = useState<string>("beginner");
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
            <span className="text-[#FEF08A]">Japanese</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>Enjoy a free trial on an exclusive Japanese course</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[48px]">
                Unleash Your Potential with Tuitioned: Mastering{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Japanese!
                </span>
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Welcome to Tuitioned, your premier destination for learning
                Japanese online! Master Hiragana, Katakana, Kanji, natural
                conversation, and prepare for JLPT, BJT, JEF, and J-Test with
                passionate educators.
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
                <a href="#japanese-levels" className={btnLav}>
                  Explore Course Levels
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
                    src="/illustrations/japanese-language.svg"
                    alt="Online Japanese Language Tutoring at Tuitioned"
                    className="block h-full w-full object-cover"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Learn Japanese With Tuitioned
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <p className="text-xs leading-relaxed text-muted">
                    Your journey to Japanese fluency starts here — personalized
                    1-on-1 instruction for every level!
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

      {/* Welcome & Who We Are */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Learn Japanese with Tuitioned
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                Who We Are &amp; Our{" "}
                <span className="font-serif italic font-normal text-blue">
                  Japanese Program
                </span>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-muted lg:col-span-5">
              A comprehensive online tutoring experience blending grammar,
              conversation, Japanese scripts, and rich cultural heritage.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WELCOME_PILLARS.map((item) => (
              <div
                key={item.title}
                className={`rounded-[18px] border-2 border-line ${item.bg} p-5 shadow-[5px_5px_0_#16130f]`}
              >
                <span
                  className={`inline-block rounded-full border border-line ${item.pill} px-2.5 py-0.5 text-xs font-extrabold text-ink`}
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

      {/* Why Learn Japanese */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[740px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Unlock a World of Opportunities
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Why Learn Japanese with{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Tuitioned?
              </span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {WHY_LEARN_JAPANESE.map((item) => {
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
                    <div className="text-[11px] font-extrabold text-muted">
                      REASON {item.num}
                    </div>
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
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-[700px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Government-Approved Proficiency Exams
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                Certifications and{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Exams
                </span>
              </h2>
              <p className="mt-2.5 text-[15px] text-muted">
                Aligned with official exam formats, complete with structured
                mock practice and test strategies:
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

          <div className="grid gap-5 md:grid-cols-2">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.code}
                className={`rounded-[18px] border-2 border-line ${cert.bg} p-6 shadow-[5px_5px_0_#16130f]`}
              >
                <span
                  className={`inline-block rounded-full border border-line ${cert.pill} px-3 py-0.5 text-xs font-extrabold text-ink`}
                >
                  {cert.code}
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

      {/* Curriculum & Course Levels */}
      <section
        id="japanese-levels"
        className="border-b-2 border-line bg-white py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 max-w-[760px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Comprehensive Japanese Curriculum
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Master Scripts, Grammar &amp;{" "}
              <span className="font-serif italic font-normal text-blue">
                Course Levels
              </span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CURRICULUM_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border-2 border-line bg-cream p-5 shadow-[4px_4px_0_#16130f]"
                >
                  <div className="mb-2.5 flex items-center gap-2.5">
                    <div className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-white">
                      <Icon className="h-4 w-4 text-ink" />
                    </div>
                    <h3 className="text-base font-extrabold text-ink">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-muted">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* 3 Interactive Course Levels + Pricing */}
          <div className="mt-12">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <h3 className="text-2xl font-extrabold text-ink">
                Tailored Course Levels &amp; Affordable Pricing
              </h3>
              <div className="flex flex-wrap gap-2">
                {COURSE_LEVELS.map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => setActiveLevel(lvl.id)}
                    className={`cursor-pointer rounded-full border-2 border-line px-4 py-1.5 text-xs font-extrabold transition ${
                      activeLevel === lvl.id
                        ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                        : "bg-cream text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                    }`}
                  >
                    {lvl.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {COURSE_LEVELS.map((lvl) => {
                const isSelected = activeLevel === lvl.id;
                return (
                  <div
                    key={lvl.id}
                    onClick={() => setActiveLevel(lvl.id)}
                    className={`cursor-pointer rounded-[20px] border-2 border-line ${lvl.bg} p-6 transition ${
                      isSelected
                        ? "-translate-y-0.5 shadow-[7px_7px_0_#16130f]"
                        : "opacity-85 shadow-[4px_4px_0_#16130f]"
                    }`}
                  >
                    <span className="inline-block rounded-full border border-line bg-white px-3 py-0.5 text-[11px] font-extrabold text-ink">
                      {lvl.badge}
                    </span>
                    <h4 className="mt-3 text-xl font-extrabold text-ink">
                      {lvl.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink/85">
                      {lvl.desc}
                    </p>
                    <div className="mt-4 rounded-xl border border-line bg-white/85 px-3 py-2 text-xs font-bold text-ink">
                      {lvl.pricingNote}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Tuitioned + Our Tutors */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[22px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[6px_6px_0_#16130f] lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-blue" />
                Meet the Masters of Japanese
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Our Japanese Language Tutors
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-ink/85">
                <li>
                  • <strong>Qualified &amp; Experienced:</strong> Advanced degrees
                  in Japanese language &amp; literature.
                </li>
                <li>
                  • <strong>Passionate Educators:</strong> Committed to helping
                  every learner hit real milestones.
                </li>
                <li>
                  • <strong>Personalized Approach:</strong> Lessons tailored to
                  your pace and script focus.
                </li>
                <li>
                  • <strong>Supportive Mentors:</strong> Continuous guidance and
                  constructive feedback.
                </li>
              </ul>
              <Link href="/tutors" className={`${btnLav} mt-5 text-sm`}>
                <span>Browse Tutor Directory</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {WHY_CHOOSE_JAPANESE.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-[18px] border-2 border-line bg-white p-5 shadow-[4px_4px_0_#16130f]"
                  >
                    <div className="mb-2 flex items-center gap-2.5">
                      <div className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-cream">
                        <Icon className="h-4 w-4 text-ink" />
                      </div>
                      <h3 className="text-sm font-extrabold text-ink">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs leading-relaxed text-muted">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3 Start Steps */}
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                step: "Step 01",
                title: "Download the Syllabus",
                desc: "Get a complete overview of Hiragana, Katakana, Kanji, and JLPT prep expectations.",
                icon: FileText,
                bg: "bg-white",
              },
              {
                step: "Step 02",
                title: "Book a Free Trial",
                desc: "Meet a tutor live, preview our digital whiteboard, and discuss your goals.",
                icon: Calendar,
                bg: "bg-lav2",
              },
              {
                step: "Step 03",
                title: "Join Us Now",
                desc: "Start relaxed or fast-track 1-on-1 Japanese classes across your preferred schedule.",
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

      {/* FAQs + Support Channels */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1000px] px-5">
          <div className="mx-auto max-w-[820px]">
            <div className="text-center">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Simplifying Your Japanese Learning Journey
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                FAQs at{" "}
                <span className="font-serif italic font-normal">Tuitioned</span>
              </h2>
            </div>

            <div className="mt-9 space-y-3">
              {JAPANESE_FAQS.map((faq, index) => {
                const isOpen = openFaqs.includes(index);
                return (
                  <div
                    key={faq.q}
                    className="overflow-hidden rounded-[14px] border-2 border-line bg-cream shadow-[3px_3px_0_#16130f]"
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
                          isOpen ? "rotate-45 bg-[#A3FF66]" : "bg-white"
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

          {/* Get in Touch with Tuitioned */}
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            <div className="rounded-[18px] border-2 border-line bg-[#BAE6FD]/45 p-5 shadow-[4px_4px_0_#16130f]">
              <Headphones className="mb-2 h-5 w-5 text-ink" />
              <h3 className="text-base font-extrabold text-ink">
                Customer Support
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Available round the clock for enrollment, schedule changes, or
                general queries during your Japanese course.
              </p>
            </div>
            <div className="rounded-[18px] border-2 border-line bg-lav2 p-5 shadow-[4px_4px_0_#16130f]">
              <UserCheck className="mb-2 h-5 w-5 text-ink" />
              <h3 className="text-base font-extrabold text-ink">
                Tutor Support
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Reach out for academic assistance, JLPT guidance, and feedback
                on grammar and writing practice.
              </p>
            </div>
            <div className="rounded-[18px] border-2 border-line bg-[#FFF4CC] p-5 shadow-[4px_4px_0_#16130f]">
              <Wrench className="mb-2 h-5 w-5 text-ink" />
              <h3 className="text-base font-extrabold text-ink">
                Technical Support
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Dedicated help whenever you need assistance with classroom audio,
                video, or interactive platform tools.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-graph-paper-blue py-16">
        <div className="mx-auto w-full max-w-[840px] px-5 text-center">
          <div className="rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
              <MessageCircle className="h-3.5 w-3.5 text-[#FF4422]" />
              Beginners · High School · College · Career Learners
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Start Your{" "}
              <span className="font-serif italic font-normal text-blue">
                Japanese Journey
              </span>{" "}
              Today
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-[15px] text-muted">
              Whether you’re starting Hiragana &amp; Katakana from scratch or
              preparing for JLPT, BJT, JEF, or J-Test exams — claim your free
              live trial with Tuitioned today.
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
                Live 1-on-1 Japanese tutoring for Hiragana, Katakana, Kanji, and
                JLPT/BJT certification mastery.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Languages</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/online-language-tutors/japanese"
                    className="underline hover:text-white"
                  >
                    Learn Japanese
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-language-tutors/ielts-toefl"
                    className="underline hover:text-white"
                  >
                    English (IELTS &amp; TOEFL)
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
                    href="/online-language-tutors/german"
                    className="underline hover:text-white"
                  >
                    Learn German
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
