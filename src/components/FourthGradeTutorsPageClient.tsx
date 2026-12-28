"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  MousePointer2,
  Calculator,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "g4-lime",
    gridBg: "#A3FF66",
    pillText: "1-on-1 Foundational Mastery",
    subText: "Multi-Digit Operations, Fractions, Reading & Writing",
    cursorText: "Pre-Middle School Readiness",
    cursorBg: "#FF4422",
  },
  {
    id: "g4-pink",
    gridBg: "#FBCFE8",
    pillText: "Diagnostic Assessment First",
    subText: "Identify exact skill gaps & build a custom plan",
    cursorText: "4.9/5 Parent Rating",
    cursorBg: "#1f4fff",
  },
  {
    id: "g4-sky",
    gridBg: "#BAE6FD",
    pillText: "No Long-Term Contracts",
    subText: "US 4th Grade Curriculum · Interactive Classroom",
    cursorText: "17,000+ Hours Taught",
    cursorBg: "#7c3aed",
  },
] as const;

const MARQUEE_ITEMS = [
  "ONLINE 4TH GRADE TUTORING",
  "MULTI-DIGIT MULTIPLICATION & LONG DIVISION",
  "EQUIVALENT FRACTIONS & DECIMALS",
  "READING FLUENCY & INFERENCES",
  "OPINION ESSAYS & GRAMMAR",
  "DIAGNOSTIC ASSESSMENT INCLUDED",
  "NO LONG-TERM CONTRACTS",
  "4.9/5 PARENT RATING · 10+ COUNTRIES",
  "FREE TRIAL ASSESSMENT",
];

const WHY_PARENTS_CHOOSE = [
  {
    title: "Trusted & Experienced Tutors",
    desc: "Every instructor on our platform undergoes a rigorous vetting process. We only hire experienced educators who have a proven track record of helping elementary students succeed.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    title: "Personalized Attention",
    desc: "Our live classes focus only on your child. Tutors change speed and teaching style to match how your child learns best.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    title: "Diagnostic Assessment",
    desc: "Before we begin instruction, we administer a clear diagnostic test. It allows us to identify exactly where your child’s skill gaps are.",
    bg: "bg-[#FEF08A]/65",
  },
  {
    title: "Elementary School Foundations",
    desc: "Our tutors focus on filling foundational gaps so that future, more advanced concepts are easier to grasp.",
    bg: "bg-[#FBCFE8]/50",
  },
  {
    title: "Affordable Online Tutoring",
    desc: "We offer high quality, specialized tutoring with transparent pricing without long-term contracts.",
    bg: "bg-lav2",
  },
  {
    title: "Trusted",
    desc: "Parents in over 10 countries trust us. We have a 4.9/5 parent rating and have taught over 17,000 hours. Parents call our tutors experienced, committed and dedicated.",
    bg: "bg-[#a7f3d0]/45",
  },
] as const;

const HIRE_MATH_BENEFITS = [
  "Follow the US 4th Grade school curriculum",
  "Provide fully personalized 1:1 instruction",
  "Offer an interactive digital classroom experience",
  "Deliver clear progress reports for parents",
  "Target and close specific learning gaps immediately",
] as const;

const CURRICULUM_TABS = [
  { id: "both", label: "Math & English" },
  { id: "math", label: "4th Grade Math (7 Units)" },
  { id: "english", label: "Reading & Language Arts (6 Units)" },
] as const;

type CurriculumTab = (typeof CURRICULUM_TABS)[number]["id"];

const MATH_CURRICULUM = [
  {
    unit: "Place Value",
    details: "Numbers to 1,000,000, rounding, comparing, Roman numerals",
    bg: "bg-[#FEF08A]/65",
  },
  {
    unit: "Addition and Subtraction",
    details: "Multi-digit, estimating, checking, problem solving",
    bg: "bg-[#A3FF66]/40",
  },
  {
    unit: "Multiplication and Division",
    details: "4-digit by 1-digit, remainders, factor pairs, prime numbers",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    unit: "Fractions and Decimals",
    details: "Equivalent fractions, adding fractions, tenths, hundredths",
    bg: "bg-[#FBCFE8]/50",
  },
  {
    unit: "Measurement",
    details: "Unit conversion, area, perimeter, elapsed time",
    bg: "bg-lav2",
  },
  {
    unit: "Geometry",
    details: "Classifying angles, triangles, quadrilaterals, coordinates",
    bg: "bg-[#a7f3d0]/45",
  },
  {
    unit: "Statistics",
    details: "Line graphs, bar charts, range, mode",
    bg: "bg-[#FEF08A]/65",
  },
] as const;

const ENGLISH_CURRICULUM = [
  {
    unit: "Reading Literature",
    details: "Theme, point of view, character challenges, comparing texts",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    unit: "Reading Informational Text",
    details: "Main idea, primary sources, charts, author's purpose",
    bg: "bg-[#A3FF66]/40",
  },
  {
    unit: "Vocabulary",
    details: "Root words, prefixes, figurative language, domain words",
    bg: "bg-[#FEF08A]/65",
  },
  {
    unit: "Writing",
    details:
      "Opinion essays, research writing, narrative detail, citing sources",
    bg: "bg-[#FBCFE8]/50",
  },
  {
    unit: "Grammar",
    details: "Relative pronouns, modal verbs, commas, verb tenses",
    bg: "bg-lav2",
  },
  {
    unit: "Speaking and Listening",
    details:
      "Researched presentations, paraphrasing, formal speaking, discussions",
    bg: "bg-[#a7f3d0]/45",
  },
] as const;

const WHAT_TO_EXPECT_STEPS = [
  {
    num: "01",
    title: "Step 1: Diagnostic Assessment",
    desc: "We start by identifying exactly where your child's skill gaps are. Are they struggling with number sense, or just word problems? We find out.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    num: "02",
    title: "Step 2: Custom Learning Plan",
    desc: "Based on the assessment, we build a targeted plan—whether they need a complete review of the first semester or help with a concept.",
    bg: "bg-[#FBCFE8]/45",
  },
  {
    num: "03",
    title: "Step 3: Consistent 1-on-1 Sessions",
    desc: "Your child meets with the same tutor regularly, building a rhythm and a trusting learning environment.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    num: "04",
    title: "Step 4: Progress Tracking",
    desc: "We provide clear updates so you can see the learning gaps closing in real-time.",
    bg: "bg-[#FEF08A]/60",
  },
] as const;

const GRADE4_FAQS = [
  {
    q: "How do I choose the right 4th grade math tutor?",
    a: "Look for a tutor who understands elementary math pedagogy, not just higher-level math. Our tutors know how to explain fractions and long division using visual models that make sense to a 9 or 10-year-old.",
  },
  {
    q: 'How is online tutoring different from in-person "near me" tutors?',
    a: "Online tutoring gives your 4th grader direct 1:1 access to rigorously vetted elementary specialists in an interactive digital classroom—starting with a diagnostic assessment, flexible scheduling, and clear parent progress updates, with no commute or long-term contracts.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function FourthGradeTutorsPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [curriculumTab, setCurriculumTab] = useState<CurriculumTab>("both");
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
            <Link href="/k-12-tutoring" className="underline hover:text-white">
              K-12 Tutoring
            </Link>
            <span>»</span>
            <span className="text-lav">4th Grade Tutoring</span>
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
                  GRADE 4 · 1:1 LESSONS
                </span>
                <span>Foundational Mastery &amp; Homework Help</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="mt-4 mb-5 text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[50px]"
              >
                Online{" "}
                <span className="font-serif italic font-normal text-lav">
                  4th Grade
                </span>{" "}
                Tutoring
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="mb-7 max-w-[650px] space-y-3 text-[15.5px] leading-relaxed text-[#c9d1cb]"
              >
                <p>
                  Tuitioned 4th Grade tutoring online provides the personalized
                  1:1 lessons needed to strengthen foundational skills and also
                  help with homework.
                </p>
                <p>
                  4th Grade brings new academic challenges. Students are only a
                  year away from middle school, where expectations shift
                  drastically. Whether your child needs help with a specific math
                  concept or a complete review of the curriculum, we have expert
                  online tutors for 4th Grade.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18 }}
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
                <a className={btnLav} href="#grade4-curriculum">
                  View 4th Grade Curriculum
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
                    alt="Online 4th Grade Tutoring at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    US 4th Grade Preparation
                  </div>
                  <h2 className="mb-4 text-xl font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <div className="rounded-xl border-[1.5px] border-line bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink">
                    17,000+ Hours Taught · <b>4.9/5 Parent Rating</b>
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
          Trusted in Over 10 Countries · Filling Foundational Gaps Before Middle School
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

      {/* Why Parents Choose Tuitioned for 4th Grade Tutoring */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[780px]">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Structured, Transparent &amp; Supportive
            </div>
            <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              Why Parents Choose Tuitioned for{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                4th Grade Tutoring
              </span>
            </h2>
            <p className="text-[16px] leading-relaxed text-muted">
              We understand the challenges that come with fourth grade. To
              prevent learning gaps from growing, we provide a structured,
              transparent, and supportive tutoring environment. Here is how our
              online 4th Grade tutoring stands apart:
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_PARENTS_CHOOSE.map((item) => (
              <div
                key={item.title}
                className={`rounded-[20px] border-2 border-line p-6 shadow-[5px_5px_0_#16130f] ${item.bg}`}
              >
                <span className="mb-3 grid h-7 w-7 place-items-center rounded-full border-[1.5px] border-line bg-white text-xs font-extrabold">
                  ✓
                </span>
                <h3 className="mb-2 text-xl font-bold">{item.title}</h3>
                <p className="text-[14.5px] leading-relaxed text-ink/90">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expert 4th Grade Math Tutoring */}
      <section className="border-y-2 border-line bg-white py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-start gap-10 px-5 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Head Start on Middle School Math
            </div>
            <h2 className="mb-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              Expert 4th Grade{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Math Tutoring
              </span>
            </h2>
            <p className="mb-5 text-[15.5px] leading-relaxed text-muted">
              In 4th Grade students encounter multi-digit operations, equivalent
              fractions, and complex word problems for the first time. These
              skills can feel overwhelming without the right support. With a
              dedicated 4th Grade math tutor, your child gets the direct
              instruction needed to master these concepts and get a head start
              on middle school math.
            </p>

            <div className="mb-6 rounded-2xl border-2 border-line bg-[#FEF08A]/70 p-5 shadow-[4px_4px_0_#16130f]">
              <h3 className="mb-2 text-lg font-bold text-ink">
                Mastering 4th Grade Math Skills
              </h3>
              <p className="mb-3 text-sm leading-relaxed text-ink/90">
                Math for 4th graders has specific, rigorous objectives, such as
                mastering multi-digit multiplication and long division,
                performing operations with fractions, and solving complex,
                multi-step word problems. It&apos;s a critical stage when
                children shift from basic arithmetic to building a foundation
                for middle school math, so it&apos;s worth investing in 1:1 math
                lessons.
              </p>
              <p className="text-sm font-semibold leading-relaxed text-ink">
                We don&apos;t just push students to get the right answer; we
                ensure they understand the why behind the math. Our approach
                prevents students from relying on memorization and builds the
                critical thinking required for 5th Grade.
              </p>
            </div>

            <a
              className={btnCoral}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Connect with A Math Tutor</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[24px] border-2 border-line bg-[#A3FF66]/35 p-7 shadow-[6px_6px_0_#16130f]">
              <h3 className="mb-3 text-2xl font-bold">
                Hire an Online Math Tutor for 4th Grade
              </h3>
              <p className="mb-4 text-[15px] text-ink/90">
                Tuitioned&apos;s{" "}
                <Link
                  href="/math"
                  className="font-bold text-blue underline underline-offset-2"
                >
                  online math tutor
                </Link>
                :
              </p>
              <ul className="space-y-2.5">
                {HIRE_MATH_BENEFITS.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 rounded-xl border border-line bg-white px-4 py-3 text-sm font-bold text-ink shadow-[2px_2px_0_#16130f]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4422]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our 4th Grade Math Curriculum & English Curriculum */}
      <section id="grade4-curriculum" className="bg-lav2 py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Math, Reading &amp; Language Arts
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                Our 4th Grade{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Curriculum
                </span>
              </h2>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full border-2 border-line bg-white p-1.5 shadow-[4px_4px_0_#16130f]"
              role="tablist"
              aria-label="4th Grade Curriculum"
            >
              {CURRICULUM_TABS.map((tab) => {
                const isActive = curriculumTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setCurriculumTab(tab.id)}
                    className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition sm:text-sm ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="g4CurrPill"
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

          <div className="space-y-10">
            {(curriculumTab === "both" || curriculumTab === "math") && (
              <div className="rounded-[24px] border-2 border-line bg-white p-6 shadow-[6px_6px_0_#16130f] sm:p-8">
                <div className="mb-6 border-b-2 border-line/10 pb-4">
                  <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink">
                    <Calculator className="h-3.5 w-3.5" />7 Core Math Units
                  </span>
                  <h3 className="text-2xl font-bold sm:text-3xl">
                    Our 4th Grade Math Curriculum
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    A 4th Grade math tutor at Tuitioned will provide instruction
                    on these topics.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {MATH_CURRICULUM.map((u) => (
                    <div
                      key={u.unit}
                      className={`rounded-[18px] border-2 border-line p-4 shadow-[4px_4px_0_#16130f] ${u.bg}`}
                    >
                      <h4 className="mb-1.5 text-base font-bold text-ink">
                        {u.unit}
                      </h4>
                      <p className="text-xs font-medium leading-relaxed text-ink/90">
                        {u.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(curriculumTab === "both" || curriculumTab === "english") && (
              <div className="rounded-[24px] border-2 border-line bg-white p-6 shadow-[6px_6px_0_#16130f] sm:p-8">
                <div className="mb-6 flex flex-col justify-between gap-4 border-b-2 border-line/10 pb-5 md:flex-row md:items-end">
                  <div>
                    <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#BAE6FD] px-3 py-1 text-xs font-extrabold text-ink">
                      <BookOpen className="h-3.5 w-3.5" />
                      Reading &amp; Language Arts Tutoring
                    </span>
                    <h3 className="text-2xl font-bold sm:text-3xl">
                      Our 4th Grade English Curriculum
                    </h3>
                  </div>
                  <a
                    className={`${btnCoral} shrink-0`}
                    href="https://new.tuition-ed.com/get-a-free-trial"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Meet a 4th Grade English Tutor</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>

                <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-line bg-cream p-4">
                    <b className="mb-1 block text-base text-ink">
                      Reading Tutor for 4th Grade
                    </b>
                    <p className="text-sm text-muted">
                      Our reading tutors help with reading fluency, drawing
                      inferences, identifying the main idea, and developing text
                      summarizing skills.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-line bg-cream p-4">
                    <b className="mb-1 block text-base text-ink">
                      Language Arts Tutoring for 4th Grade
                    </b>
                    <p className="text-sm text-muted">
                      Our language arts tutoring supports your child&apos;s
                      growing skills in grammar and sentence structure.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {ENGLISH_CURRICULUM.map((u) => (
                    <div
                      key={u.unit}
                      className={`rounded-[18px] border-2 border-line p-4 shadow-[4px_4px_0_#16130f] ${u.bg}`}
                    >
                      <h4 className="mb-1.5 text-base font-bold text-ink">
                        {u.unit}
                      </h4>
                      <p className="text-xs font-medium leading-relaxed text-ink/90">
                        {u.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* What to Expect from a Tutor for 4th Grade */}
      <section className="border-t-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-[720px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Built Around Academic Clarity
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                What to Expect from a{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Tutor for 4th Grade
                </span>
              </h2>
              <p className="text-[16px] text-muted">
                Getting started with a tutor for 4th Grade is a straightforward
                process built around academic clarity.
              </p>
            </div>
            <a
              className={`${btnCoral} shrink-0`}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Match My Child with a 4th Grade Tutor</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHAT_TO_EXPECT_STEPS.map((item, idx) => (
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
                </div>
                <h3 className="mb-2 text-lg font-bold leading-snug">
                  {item.title}
                </h3>
                <p className="mb-4 text-[14px] leading-relaxed text-ink/90">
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

      {/* Blue Graph-Paper Closing CTA */}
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
                4th Grade Free Demo
              </div>
              <span className="hidden rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[10px] font-extrabold sm:inline-block">
                No Contracts
              </span>
            </div>

            <div className="relative px-6 py-10 text-center sm:px-12 sm:py-12">
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-[#FF4422]" />
                Diagnostic Assessment Included
              </span>

              <h2 className="mx-auto max-w-[700px] text-2xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl">
                Ready to Strengthen Your{" "}
                <span className="inline-block bg-[#FF4422] px-2.5 py-0.5 text-white">
                  4th Grader&apos;s
                </span>{" "}
                Foundational Skills?
              </h2>

              <p className="mx-auto mt-4 max-w-[620px] text-[15.5px] leading-relaxed text-muted">
                Meet with an expert 4th grade tutor at Tuitioned. Don&apos;t let
                learning gaps set your child back before middle school. Whether
                they need help catching up in maths or want help with homework,
                Tuitioned provides the personalized lessons they need to master
                the curriculum.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Book Free Demo Class</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link
                  className={btnLav}
                  href="/k-12-tutoring/online-tutoring-3rd-grade"
                >
                  3rd Grade Program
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
            {GRADE4_FAQS.map((faq, index) => {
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
                    href="/k-12-tutoring"
                    className="underline hover:text-white"
                  >
                    K-12 Grades Overview
                  </Link>
                </li>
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
                    href="/k-12-tutoring/4th-grade-tutoring-online"
                    className="underline hover:text-white"
                  >
                    4th Grade Online Tutor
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
                  <Link href="/us-curriculum" className="underline hover:text-white">
                    US Curriculum
                  </Link>
                </li>
                <li>
                  <Link href="/contact-us" className="underline hover:text-white">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/complaint-redressal"
                    className="underline hover:text-white"
                  >
                    Complaint Redressal
                  </Link>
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
