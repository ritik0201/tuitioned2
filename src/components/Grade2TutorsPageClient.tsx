"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  MousePointer2,
  ShieldCheck,
  Calculator,
  BookOpen,
  Microscope,
  PenTool,
  ClipboardCheck,
  CheckCircle2,
  GraduationCap,
  Clock,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "g2-lime",
    gridBg: "#A3FF66",
    pillText: "One Tutor. Always.",
    subText: "Math, English, Writing, Science & Homework",
    cursorText: "Ages 7–8 · Reading to Learn",
    cursorBg: "#FF4422",
  },
  {
    id: "g2-pink",
    gridBg: "#FBCFE8",
    pillText: "Weekly Progress Updates",
    subText: "Common Core & State Standard Aligned",
    cursorText: "Manual Tutor Matching",
    cursorBg: "#1f4fff",
  },
  {
    id: "g2-sky",
    gridBg: "#BAE6FD",
    pillText: "Free Demo Assessment",
    subText: "STEM Degree + Child Education Training",
    cursorText: "No Long-Term Contracts",
    cursorBg: "#7c3aed",
  },
] as const;

const MARQUEE_ITEMS = [
  "GRADE 2 MATH, ENGLISH, SCIENCE & HOMEWORK",
  "COMMON CORE & STATE STANDARD ALIGNED",
  "STEM DEGREE + CHILD EDUCATION TRAINING",
  "MANUAL TUTOR MATCHING · ONE TUTOR ALWAYS",
  "NO LONG-TERM CONTRACTS",
  "WEEKLY PROGRESS UPDATES",
  "SAFE SUPERVISED ONLINE ENVIRONMENT",
  "FLEXIBLE SCHEDULING",
  "FREE DEMO ASSESSMENT",
];

const WHY_CHOOSE = [
  {
    title: "Personalized to Your Child",
    desc: "Every child learns differently. We start with a free assessment to understand exactly where your child stands — their strengths, their gaps, and how they learn best.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    title: "Vetted Educators",
    desc: "Our tutors are more than subject experts — they’re experienced in working with young learners. Every Grade 2 online tutor on our platform is background-checked, trained in child-friendly teaching methods, and carefully matched to your child’s personality and needs.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    title: "Progress Parents Can Actually See",
    desc: "After every session, parents receive a clear update on what was covered, what improved, and what comes next.",
    bg: "bg-[#FEF08A]/65",
  },
] as const;

const SUBJECT_TABS = [
  { id: "all", label: "All 5 Areas" },
  { id: "math", label: "Math" },
  { id: "english", label: "English (Reading)" },
  { id: "writing", label: "Writing" },
  { id: "science-hw", label: "Science & Homework" },
] as const;

type SubjectTab = (typeof SUBJECT_TABS)[number]["id"];

const MATH_TOPICS = [
  "Addition and Subtraction Within 100",
  "One-Step and Two-Step Word Problems",
  "Place Value and Base Ten Understanding",
  "Skip Counting and Number Patterns",
  "Time, Money, and Measurement",
  "Graphs and Simple Data Interpretation",
  "2D and 3D Shapes",
  "Introduction to Multiplication and Equal Groups",
] as const;

const ENGLISH_TOPICS = [
  "Phonics Review and Decoding Strategies",
  "Reading Fluency Practice",
  "Vocabulary Building",
  "Main Idea and Supporting Details",
  "Answering Questions from Short Passages",
  "Building Independent Reading Habits",
] as const;

const WRITING_TOPICS = [
  "Sentence Writing and Structure",
  "Capitalization and Punctuation",
  "Grammar Basics",
  "Spelling Support",
  "Opinion, Narrative, and Informational Writing",
  "Organizing and Expressing Ideas Clearly",
] as const;

const SCIENCE_TOPICS = [
  "Properties of Matter (Solids, Liquids, and Gases)",
  "Earth’s Materials and Natural Resources",
  "Weather, Seasons, and the Water Cycle",
  "Living Things, Habitats, and Basic Ecosystems",
  "Forces, Motion, and Simple Cause-and-Effect",
  "Scientific Observation and Basic Inquiry Skills",
] as const;

const HOMEWORK_TOPICS = [
  "Homework Completion Support",
  "Test and Quiz Revision",
  "Clarifying Classroom Lessons",
  "Confidence-Building Practice",
  "Building Strong Study Habits for Young Learners",
] as const;

const HOW_IT_WORKS = [
  {
    num: "01",
    title: "Book a Free Demo Assessment",
    desc: "Your child joins a live online session so you can experience our teaching style, platform, and tutor fit with zero commitment.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    num: "02",
    title: "Meet Your Tutor",
    desc: "Based on the assessment, we match your child with the right tutor — someone who fits their personality and learning needs, not just the subject matter.",
    bg: "bg-[#FBCFE8]/45",
  },
  {
    num: "03",
    title: "Get a Personalized Learning Plan",
    desc: "After the demo, we identify strengths, gaps, and next-step priorities for your child.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    num: "04",
    title: "Start Regular 1-on-1 Sessions",
    desc: "Your child attends live online tutoring sessions with the same tutor.",
    bg: "bg-[#FEF08A]/60",
  },
  {
    num: "05",
    title: "Track Progress",
    desc: "Parents receive regular updates on lesson covered, improvements in concepts, and areas to keep working on.",
    bg: "bg-lav2",
  },
] as const;

const DIFFERENTIATORS = [
  "Manual tutor matching",
  "One tutor. Always.",
  "Flexible scheduling",
  "Common Core & state standard aligned",
  "No long-term contracts",
  "Safe, supervised online environment",
  "Weekly progress updates",
] as const;

const TYPICAL_SESSION_STEPS = [
  "A Quick Review of Previous Learning",
  "New Concept Explained Step by Step",
  "Practice Questions",
  "Corrections and Feedback",
  "A Short Recap for Reinforcement",
] as const;

const SESSION_ACTIVITIES = [
  "Reading Practice",
  "Math Exercises",
  "Writing Prompts",
  "Spelling Review",
  "Homework Support",
  "Confidence-Building Activities",
] as const;

const GRADE2_FAQS = [
  {
    q: "What is online tutoring for Grade 2?",
    a: "Online tutoring for Grade 2 is live academic support for second-grade students. It helps children improve math, reading, writing, and homework skills through personalized online lessons.",
  },
  {
    q: "What subjects can my Grade 2 child get tutoring in?",
    a: "Your child can receive 1-on-1 support across Grade 2 Math, Grade 2 English (Reading), Grade 2 Writing, Grade 2 Science, and daily Homework Help.",
  },
  {
    q: "How long is each tutoring session for Grade 2 students?",
    a: "Sessions are age-appropriate and structured for 7–8-year-olds (typically 40–50 minutes), moving through review, step-by-step teaching, guided practice, feedback, and a short recap.",
  },
  {
    q: "Is online tutoring effective for 7–8-year-olds?",
    a: "Yes. Every Grade 2 tutor holds both a STEM degree and child education training, explains concepts in small parts, encourages children to think aloud and ask questions, and stays matched with your child every week.",
  },
  {
    q: "Do you follow the US curriculum?",
    a: "Yes. All Grade 2 math, reading, writing, and science instruction is aligned to US Common Core and state standards.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function Grade2TutorsPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [subjectTab, setSubjectTab] = useState<SubjectTab>("all");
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
      {/* Shared Sticky Navbar */}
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
              href="/k-12-tutoring/kindergarten"
              className="underline hover:text-white"
            >
              Kindergarten
            </Link>
            <span>»</span>
            <Link
              href="/k-12-tutoring/1st-grade"
              className="underline hover:text-white"
            >
              1st Grade
            </Link>
            <span>»</span>
            <span className="text-lav">Online Tutoring for Grade 2</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="inline-flex items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]"
              >
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  GRADE 2 · AGES 7–8
                </span>
                <span>Math, English, Writing, Science &amp; Homework</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="mt-4 mb-4 text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[50px]"
              >
                Online Tutoring for{" "}
                <span className="font-serif italic font-normal text-lav">
                  Grade 2
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="mb-4 max-w-[650px] text-lg font-semibold leading-snug text-[#e4eae5]"
              >
                Our Grade 2 Tutors Help Students in Math, English, Science, and
                Homework
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.14 }}
                className="mb-7 max-w-[650px] space-y-3 text-[15.5px] leading-relaxed text-[#c9d1cb]"
              >
                <p>
                  Second grade is a pivotal year. It&apos;s when kids shift from
                  learning to read to reading to learn. It&apos;s when math
                  moves beyond simple counting into place value, regrouping, and
                  early problem-solving. And it&apos;s when the gap between
                  struggling students and confident ones can quietly begin to
                  widen.
                </p>
                <p>
                  Whether your child needs help with addition and subtraction,
                  reading fluency, sentence writing, or daily homework, our
                  Grade 2 online tutors provide the personalized support they
                  need to build a strong foundation.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.2 }}
                className="flex flex-wrap gap-3.5"
              >
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Book a Free Assessment</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a className={btnLav} href="#grade2-subjects">
                  Explore Grade 2 Subjects
                </a>
              </motion.div>
            </div>

            {/* Right Cycling Pixel-Grid Showcase */}
            <aside className="relative lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={scene.id}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 -z-0 rounded-3xl border-2 border-white/20"
                  style={{
                    backgroundColor: scene.gridBg,
                    backgroundImage:
                      "linear-gradient(to right, rgba(22,19,15,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,19,15,0.14) 1px, transparent 1px)",
                    backgroundSize: "18px 18px",
                  }}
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
                <div className="relative flex h-48 items-center justify-center border-b-2 border-line bg-white p-4">
                  <img
                    src="/illustrations/perso-learning.svg"
                    alt="Online Tutoring for Grade 2 at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    2nd Grade 1-on-1 Support
                  </div>
                  <h2 className="mb-4 text-xl font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <div className="rounded-xl border-[1.5px] border-line bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink">
                    Personalized Assessment · <b>Weekly Parent Updates</b>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </header>

      {/* Infinite Marquee */}
      <div className="overflow-hidden border-y-2 border-line bg-white py-5">
        <div className="mx-auto mb-3 max-w-[1120px] px-5 text-center text-xs font-extrabold uppercase tracking-widest text-muted">
          Personalized 1-on-1 Grade 2 Support · Aligned with Common Core &amp; US State Standards
        </div>
        <div className="relative flex overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            className="flex w-max shrink-0 items-center gap-8 pr-8"
          >
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex shrink-0 items-center gap-2.5 text-sm font-bold tracking-tight text-ink/75"
              >
                <span className="h-2 w-2 rounded-full bg-[#FF4422]" />
                <span>{item}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Why Choose Tuitioned */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Built for Young Learners
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                Why Choose{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Tuitioned
                </span>
              </h2>
            </div>
            <a
              className={`${btnCoral} shrink-0`}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Book Your Free Trial Class Now</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {WHY_CHOOSE.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                whileHover={{ y: -3 }}
                className={`rounded-[22px] border-2 border-line p-6 shadow-[5px_5px_0_#16130f] ${item.bg}`}
              >
                <CheckCircle2 className="mb-3 h-6 w-6 text-[#FF4422]" />
                <h3 className="mb-2 text-xl font-bold">{item.title}</h3>
                <p className="text-[14.5px] leading-relaxed text-ink/90">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Help Grade 2 Students With */}
      <section
        id="grade2-subjects"
        className="border-y-2 border-line bg-white py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[640px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                US Grade 2 Core Subjects
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                What We Help{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Grade 2 Students
                </span>{" "}
                With
              </h2>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full border-2 border-line bg-cream p-1.5 shadow-[4px_4px_0_#16130f]"
              role="tablist"
              aria-label="Grade 2 Subjects"
            >
              {SUBJECT_TABS.map((tab) => {
                const isActive = subjectTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSubjectTab(tab.id)}
                    className={`relative cursor-pointer rounded-full px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="g2SubjectPill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full border-[1.5px] border-line bg-[#A3FF66]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {(subjectTab === "all" || subjectTab === "math") && (
              <div className="rounded-[22px] border-2 border-line bg-[#A3FF66]/40 p-6 shadow-[5px_5px_0_#16130f]">
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                  <Calculator className="h-3.5 w-3.5 text-[#FF4422]" />
                  Common Core &amp; State Standards
                </span>
                <h3 className="mb-2 text-2xl font-bold">Grade 2 Math Tutoring</h3>
                <p className="mb-4 text-sm font-medium text-ink/90">
                  Our tutors help students build the core math skills expected
                  in US Grade 2 — from number sense to early geometry — all
                  aligned to Common Core and state standards. Your child gets
                  help with:
                </p>
                <ul className="space-y-1.5 rounded-xl border border-line bg-white/95 p-4 text-sm font-semibold text-ink">
                  {MATH_TOPICS.map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <span className="text-[#FF4422]">•</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(subjectTab === "all" || subjectTab === "english") && (
              <div className="rounded-[22px] border-2 border-line bg-[#BAE6FD]/50 p-6 shadow-[5px_5px_0_#16130f]">
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                  <BookOpen className="h-3.5 w-3.5 text-[#FF4422]" />
                  Phonics, Fluency &amp; Comprehension
                </span>
                <h3 className="mb-2 text-2xl font-bold">
                  Grade 2 English Tutoring
                </h3>
                <p className="mb-4 text-sm font-medium text-ink/90">
                  Our English tutors help second grade kids improve their
                  phonics, fluency, vocabulary, and comprehension — so they can
                  read more confidently and truly understand what they&apos;re
                  reading. Reading support includes:
                </p>
                <ul className="space-y-1.5 rounded-xl border border-line bg-white/95 p-4 text-sm font-semibold text-ink">
                  {ENGLISH_TOPICS.map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <span className="text-[#FF4422]">•</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(subjectTab === "all" || subjectTab === "writing") && (
              <div className="rounded-[22px] border-2 border-line bg-[#FEF08A]/65 p-6 shadow-[5px_5px_0_#16130f]">
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                  <PenTool className="h-3.5 w-3.5 text-[#FF4422]" />
                  Grammar, Spelling &amp; Paragraph Writing
                </span>
                <h3 className="mb-2 text-2xl font-bold">
                  Grade 2 Writing Tutoring
                </h3>
                <p className="mb-4 text-sm font-medium text-ink/90">
                  Grade 2 students are expected to strengthen their grammar,
                  spelling, punctuation, and early paragraph writing. Our tutors
                  make these skills approachable and engaging. Writing support
                  includes:
                </p>
                <ul className="space-y-1.5 rounded-xl border border-line bg-white/95 p-4 text-sm font-semibold text-ink">
                  {WRITING_TOPICS.map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <span className="text-[#FF4422]">•</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(subjectTab === "all" || subjectTab === "science-hw") && (
              <div className="rounded-[22px] border-2 border-line bg-[#FBCFE8]/50 p-6 shadow-[5px_5px_0_#16130f]">
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                  <Microscope className="h-3.5 w-3.5 text-[#FF4422]" />
                  Analytical Thinking &amp; Inquiry
                </span>
                <h3 className="mb-2 text-2xl font-bold">
                  Grade 2 Science Tutoring
                </h3>
                <p className="mb-4 text-sm font-medium text-ink/90">
                  Our Grade 2 science tutors deliver live, personalized sessions
                  that help your child understand core science concepts, develop
                  analytical thinking, and stay ahead of their classroom
                  curriculum. Science topics include:
                </p>
                <ul className="space-y-1.5 rounded-xl border border-line bg-white/95 p-4 text-sm font-semibold text-ink">
                  {SCIENCE_TOPICS.map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <span className="text-[#FF4422]">•</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {(subjectTab === "all" || subjectTab === "science-hw") && (
            <div className="mt-6 rounded-[22px] border-2 border-line bg-lav2 p-6 shadow-[5px_5px_0_#16130f] sm:p-7">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-[680px]">
                  <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                    <ClipboardCheck className="h-3.5 w-3.5 text-[#FF4422]" />
                    Daily Assignments &amp; Study Habits
                  </span>
                  <h3 className="mb-2 text-2xl font-bold">Homework Help</h3>
                  <p className="mb-4 text-sm font-medium text-ink/90">
                    Our tutors also provide focused support for daily
                    assignments, test preparation, and reinforcing what was
                    taught in class. This includes:
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {HOMEWORK_TOPICS.map((h) => (
                      <div
                        key={h}
                        className="rounded-xl border border-line bg-white px-3.5 py-2 text-xs font-bold text-ink"
                      >
                        ✓ {h}
                      </div>
                    ))}
                  </div>
                </div>
                <a
                  className={`${btnCoral} shrink-0`}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Book a Free Demo Class</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* How Our Grade 2 Tutoring Works */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                5-Step Matching &amp; Learning Flow
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                How Our Grade 2{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Tutoring Works
                </span>
              </h2>
            </div>
            <a
              className={`${btnCoral} shrink-0`}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Match My Child with an Expert Tutor</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {HOW_IT_WORKS.map((item, idx) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className={`group flex flex-col rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${item.bg}`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-line bg-white text-xs font-extrabold shadow-[2px_2px_0_#16130f]">
                    {item.num}
                  </span>
                  <span className="rounded-full border-[1.5px] border-line bg-white px-2 py-0.5 text-[10px] font-bold uppercase">
                    Step {item.num}
                  </span>
                </div>
                <h3 className="mb-2 text-base font-bold leading-snug">
                  {item.title}
                </h3>
                <p className="mb-4 text-[13.5px] leading-relaxed text-ink/90">
                  {item.desc}
                </p>
                <div className="mt-auto flex justify-end">
                  <ArrowRight className="h-4 w-4 text-ink transition-transform duration-200 group-hover:translate-x-1.5" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Us Different + What Happens in Our Online Tutoring Session */}
      <section className="border-y-2 border-line bg-lav2 py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 gap-8 px-5 lg:grid-cols-12">
          {/* What Makes Us Different */}
          <div className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-white p-7 shadow-[6px_6px_0_#16130f] sm:p-8 lg:col-span-6">
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink">
                <ShieldCheck className="h-4 w-4" />
                Five things that are actually true about how we work
              </span>
              <h2 className="mb-4 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                What Makes Us Different
              </h2>

              <div className="mb-5 rounded-2xl border-2 border-line bg-[#FEF08A] p-5 shadow-[4px_4px_0_#16130f]">
                <h3 className="mb-1.5 text-lg font-extrabold text-ink">
                  STEM degree + child education training
                </h3>
                <p className="text-sm leading-relaxed text-ink/90">
                  Every tutor holds both qualifications. Deep subject knowledge
                  and the ability to explain it to a young learner — in the same
                  person.
                </p>
              </div>

              <div className="mb-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {DIFFERENTIATORS.map((diff) => (
                  <div
                    key={diff}
                    className="rounded-xl border border-line bg-cream px-3.5 py-2.5 text-xs font-bold text-ink"
                  >
                    ✔ {diff}
                  </div>
                ))}
              </div>
            </div>

            <a
              className={btnCoral}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Claim a Free Introductory Class</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* What Happens in Our Online Tutoring Session */}
          <div className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-[#BAE6FD]/50 p-7 shadow-[6px_6px_0_#16130f] sm:p-8 lg:col-span-6">
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                <Clock className="h-3.5 w-3.5 text-[#FF4422]" />
                Structured, Interactive &amp; Encouraging
              </span>
              <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                What Happens in Our Online Tutoring Session?
              </h2>
              <p className="mb-5 text-[15px] leading-relaxed text-ink/90">
                Our Grade 2 sessions are structured, interactive, and easy for
                young learners to follow. Tutors keep them engaged with clear
                explanations, guided practice, and plenty of encouragement.
              </p>

              <div className="mb-4 rounded-2xl border-2 border-line bg-white p-4 shadow-[3px_3px_0_#16130f]">
                <div className="mb-2 text-xs font-extrabold uppercase tracking-wider text-muted">
                  A typical session includes:
                </div>
                <ol className="space-y-1.5 text-sm font-semibold text-ink">
                  {TYPICAL_SESSION_STEPS.map((s, idx) => (
                    <li key={s} className="flex items-center gap-2">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#A3FF66] text-[11px] font-extrabold border border-line">
                        {idx + 1}
                      </span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mb-4">
                <div className="mb-2 text-xs font-extrabold uppercase tracking-wider text-ink/80">
                  Sessions can include any combination of:
                </div>
                <div className="flex flex-wrap gap-2">
                  {SESSION_ACTIVITIES.map((act) => (
                    <span
                      key={act}
                      className="rounded-full border border-line bg-white px-3 py-1 text-xs font-bold text-ink"
                    >
                      {act}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mb-6 text-xs font-semibold leading-relaxed text-ink/85">
                Tutors keep lessons age-appropriate. They explain concepts in
                small parts and encourage children to respond, think aloud, and
                ask questions.
              </p>
            </div>

            <a
              className={btnCoral}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Connect with an Expert Tutor</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* Blue Graph-Paper Closing CTA: Book a Free Demo Class */}
      <section
        id="demo"
        className="bg-graph-paper-blue relative overflow-hidden border-t-2 border-line py-20 sm:py-24"
      >
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, 4, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-10 hidden h-48 w-48 rounded-full border-2 border-line bg-[#FF4422] opacity-90 shadow-[6px_6px_0_#16130f] md:block"
        />
        <motion.div
          animate={{ y: [0, 10, 0], rotate: [0, -4, 0] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -bottom-10 hidden h-48 w-56 rounded-2xl border-2 border-line bg-[#A3FF66] opacity-95 shadow-[6px_6px_0_#16130f] md:block"
        />

        <div className="relative z-10 mx-auto w-full max-w-[860px] px-5">
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-[22px] border-2 border-line bg-white shadow-[10px_10px_0_#16130f]"
          >
            <div className="flex items-center justify-between border-b-2 border-line bg-cream px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full border border-line bg-[#FF4422]" />
                <span className="h-3 w-3 rounded-full border border-line bg-[#FEF08A]" />
                <span className="h-3 w-3 rounded-full border border-line bg-[#A3FF66]" />
              </div>
              <div className="rounded-md border border-line bg-white px-3 py-0.5 text-[11px] font-bold text-ink">
                Grade 2 Free Demo Class
              </div>
              <span className="hidden rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[10px] font-extrabold sm:inline-block">
                1-on-1 Live
              </span>
            </div>

            <div className="relative px-6 py-10 text-center sm:px-12 sm:py-12">
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-[#FF4422]" />
                Zero Commitment · Personalized 1-on-1 Session
              </span>

              <h2 className="mx-auto max-w-[700px] text-2xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl">
                Book a{" "}
                <span className="inline-block bg-[#FF4422] px-2.5 py-0.5 text-white">
                  Free Demo Class
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-[620px] text-[15.5px] leading-relaxed text-muted">
                Our online Grade 2 tutoring helps students build stronger math,
                reading, writing, and science skills through live, personalized
                1-on-1 sessions — tailored to exactly where they are and where
                they need to go.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Book My Child&apos;s Free Demo Class</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link className={btnLav} href="/k-12-tutoring/1st-grade">
                  1st Grade Program
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="border-t-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="text-center">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Common Questions
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              Frequently Asked{" "}
              <span className="font-serif italic font-normal">Questions</span>
            </h2>
          </div>

          <div className="mx-auto mt-9 max-w-[780px] space-y-3">
            {GRADE2_FAQS.map((faq, index) => {
              const isOpen = openFaqs.includes(index);
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-[14px] border-2 border-line bg-cream shadow-[3px_3px_0_#16130f]"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    type="button"
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-ink"
                  >
                    <span>{faq.q}</span>
                    <i
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-line text-base not-italic leading-none transition-all ${
                        isOpen ? "rotate-45 bg-[#A3FF66]" : "bg-white"
                      }`}
                    >
                      +
                    </i>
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
                        <div className="px-5 pb-4 text-[15px] leading-relaxed text-muted">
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

      {/* Dark #111111 Footer */}
      <footer className="bg-[#111111] pb-10 text-sm text-[#aeb8b1]">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="grid grid-cols-1 gap-8 border-t border-[#2a332e] py-10 sm:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <h4 className="mb-3 font-bold text-white">Tuitioned</h4>
              <p className="mb-4 leading-relaxed">
                We provide one of the best one-to-one online tuition services
                from India for maths, english, science, including all K-12
                subjects with coding, and foreign languages. Our Indian tutors
                offer private tuitions in, USA, UK, Canada, Australia, and UAE.
              </p>
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-lav" />
                  <span>+91 9211493190 · +91 8882760684</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-lav" />
                  <a
                    href="mailto:contact@tuition-ed.com"
                    className="underline hover:text-white"
                  >
                    contact@tuition-ed.com
                  </a>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lav" />
                  <span>
                    India office: Sec-5, Dwarka, New Delhi, 110045 · US office:
                    1178 Broadway, 3rd Floor #3154 New York, NY, United States,
                    10001
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="mb-3 font-bold text-white">
                Online Tutoring Subjects
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/math" className="underline hover:text-white">
                    Online Math Tutors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/math/algebra"
                    className="underline hover:text-white"
                  >
                    Online Algebra Tutors
                  </Link>
                </li>
                <li>
                  <Link href="/science" className="underline hover:text-white">
                    Online Science Tutors
                  </Link>
                </li>
                <li>
                  <Link href="/english" className="underline hover:text-white">
                    Online English Tutors
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 font-bold text-white">Academics</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/k-12-tutoring/kindergarten"
                    className="underline hover:text-white"
                  >
                    Kindergarten Online Tutor
                  </Link>
                </li>
                <li>
                  <Link
                    href="/k-12-tutoring/1st-grade"
                    className="underline hover:text-white"
                  >
                    Online 1st Grade Tutor
                  </Link>
                </li>
                <li>
                  <Link
                    href="/k-12-tutoring/grade-2"
                    className="underline hover:text-white"
                  >
                    Grade 2 Tutors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/k-12-tutoring/online-tutoring-3rd-grade"
                    className="underline hover:text-white"
                  >
                    3rd Grade Online Tutor
                  </Link>
                </li>
                <li>
                  <Link
                    href="/igcse-tutors"
                    className="underline hover:text-white"
                  >
                    IGCSE Tutoring
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 font-bold text-white">Useful &amp; Legal</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a
                    href="https://tuition-ed.com/tutors/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline"
                  >
                    Our Tutors
                  </a>
                </li>
                <li>
                  <a
                    href="https://tuition-ed.com/us-curriculum/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline"
                  >
                    US Curriculum
                  </a>
                </li>
                <li>
                  <a
                    href="https://tuition-ed.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="https://tuition-ed.com/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline"
                  >
                    Terms Of Service
                  </a>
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
              Copyright © 2026 Tuitioned. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
