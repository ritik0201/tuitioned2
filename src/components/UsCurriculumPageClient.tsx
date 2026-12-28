"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  MousePointer2,
  BookOpen,
  Compass,
  GraduationCap,
  ClipboardCheck,
  Landmark,
  Award,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "usc-lime",
    gridBg: "#A3FF66",
    pillText: "13 Academic Years · K–12",
    subText: "3-Tier US Curriculum, Graduation & Testing Guide",
    cursorText: "41 States · CCSS",
    cursorBg: "#FF4422",
  },
  {
    id: "usc-pink",
    gridBg: "#FBCFE8",
    pillText: "TEKS · B.E.S.T. · SOL",
    subText: "State-Specific Standards & Consortium Assessments",
    cursorText: "Parents, Students & NRIs",
    cursorBg: "#1f4fff",
  },
  {
    id: "usc-sky",
    gridBg: "#BAE6FD",
    pillText: "SAT · ACT · AP Pathways",
    subText: "Elementary, Middle & High School Progression",
    cursorText: "STEM & Honors Tracks",
    cursorBg: "#7c3aed",
  },
] as const;

const MARQUEE_ITEMS = [
  "US K-12 CURRICULUM GUIDE (K–12)",
  "41 STATES FOLLOW COMMON CORE (CCSS)",
  "TEXAS (TEKS) · FLORIDA (B.E.S.T.) · VIRGINIA (SOL)",
  "NEW YORK (REGENTS) · CALIFORNIA (CCSS & NGSS)",
  "ELEMENTARY · MIDDLE · HIGH SCHOOL",
  "SAT · ACT · SBAC · PARCC · STAAR · FAST",
  "HONORS & ADVANCED PLACEMENT (AP)",
  "BUILT FOR PARENTS, INTERNATIONAL STUDENTS & NRIs",
];

const GRADE_FILTER_TABS = [
  { id: "all", label: "All K–12 (13 Grades)" },
  { id: "elementary", label: "Elementary (K–5)" },
  { id: "middle", label: "Middle (6–8)" },
  { id: "high", label: "High School (9–12)" },
] as const;

type GradeFilter = (typeof GRADE_FILTER_TABS)[number]["id"];

type GradeSyllabusItem = {
  label: string;
  stage: Exclude<GradeFilter, "all">;
  href?: string;
  tutorHref?: string;
  bg: string;
};

const GRADEWISE_SYLLABUS: GradeSyllabusItem[] = [
  {
    label: "Kindergarten Syllabus",
    stage: "elementary",
    href: "/us-curriculum/kindergarten",
    tutorHref: "/k-12-tutoring/kindergarten",
    bg: "bg-[#FEF08A]/65",
  },
  {
    label: "1st Grade Syllabus",
    stage: "elementary",
    href: "/us-curriculum/1st-grade",
    tutorHref: "/k-12-tutoring/1st-grade",
    bg: "bg-[#A3FF66]/40",
  },
  {
    label: "2nd Grade Syllabus",
    stage: "elementary",
    href: "/us-curriculum/2nd-grade",
    tutorHref: "/k-12-tutoring/grade-2",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    label: "3rd Grade Syllabus",
    stage: "elementary",
    href: "/us-curriculum/3rd-grade",
    tutorHref: "/k-12-tutoring/online-tutoring-3rd-grade",
    bg: "bg-[#FBCFE8]/50",
  },
  {
    label: "4th Grade Syllabus",
    stage: "elementary",
    href: "/us-curriculum/4th-grade",
    tutorHref: "/k-12-tutoring/4th-grade-tutoring-online",
    bg: "bg-lav2",
  },
  {
    label: "5th Grade Syllabus",
    stage: "elementary",
    bg: "bg-[#a7f3d0]/45",
  },
  {
    label: "6th Grade Syllabus",
    stage: "middle",
    bg: "bg-[#FEF08A]/65",
  },
  {
    label: "7th Grade Syllabus",
    stage: "middle",
    bg: "bg-[#A3FF66]/40",
  },
  {
    label: "8th Grade Syllabus",
    stage: "middle",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    label: "9th Grade Syllabus",
    stage: "high",
    bg: "bg-[#FBCFE8]/50",
  },
  {
    label: "10th Grade Syllabus",
    stage: "high",
    bg: "bg-lav2",
  },
  {
    label: "11th Grade Syllabus",
    stage: "high",
    bg: "bg-[#a7f3d0]/45",
  },
  {
    label: "12th Grade Syllabus",
    stage: "high",
    bg: "bg-[#FEF08A]/65",
  },
];

const STATE_GUIDES = [
  {
    state: "Texas (TEKS) Curriculum Guide",
    code: "TX · TEKS",
    bg: "bg-[#FEF08A]/65",
  },
  {
    state: "Florida (B.E.S.T.) Curriculum Guide",
    code: "FL · B.E.S.T.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    state: "Virginia (SOL) Curriculum Guide",
    code: "VA · SOL",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    state: "New York (Regents) Curriculum Guide",
    code: "NY · Regents",
    bg: "bg-[#FBCFE8]/50",
  },
  {
    state: "California (CCSS & NGSS) Curriculum Guide",
    code: "CA · CCSS & NGSS",
    bg: "bg-lav2",
  },
] as const;

const STAGE_TABS = [
  { id: "all", label: "All 3 Stages" },
  { id: "elementary", label: "1. Elementary (K–5)" },
  { id: "middle", label: "2. Middle (6–8)" },
  { id: "high", label: "3. High School (9–12)" },
] as const;

type StageTab = (typeof STAGE_TABS)[number]["id"];

const STANDARDS_COMPARISON = [
  {
    title: "Common Core State Standards (CCSS)",
    badge: "41 States",
    desc: "Adopted by 41 states, the CCSS provides a standardized syllabus for Math and ELA, ensuring high school graduates are college and career-ready.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    title: "Texas Essential Knowledge and Skills (TEKS)",
    badge: "Texas",
    desc: "The autonomous curriculum used throughout Texas, known for its distinct sequencing in high school mathematics and state-specific history.",
    bg: "bg-[#FEF08A]/65",
  },
  {
    title: "Florida’s B.E.S.T. Standards",
    badge: "Florida",
    desc: "Benchmarks for Excellent Student Thinking, replacing Common Core with a focus on classical literature and traditional mathematical algorithms.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    title: "Virginia Standards of Learning (SOL)",
    badge: "Virginia",
    desc: "Virginia’s rigorous testing and curriculum framework for core academic subjects.",
    bg: "bg-[#FBCFE8]/50",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function UsCurriculumPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>("all");
  const [stageTab, setStageTab] = useState<StageTab>("all");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  const scene = HERO_SCENES[sceneIdx];
  const visibleGrades =
    gradeFilter === "all"
      ? GRADEWISE_SYLLABUS
      : GRADEWISE_SYLLABUS.filter((g) => g.stage === gradeFilter);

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
            <span>&gt;</span>
            <span className="text-lav">US K-12 Curriculum Guide</span>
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
                  K–12 · 13 ACADEMIC YEARS
                </span>
                <span>3-Tier US Curriculum &amp; Testing Database</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="mt-4 mb-5 text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[52px]"
              >
                US K-12{" "}
                <span className="font-serif italic font-normal text-lav">
                  Curriculum Guide
                </span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="mb-7 max-w-[660px] space-y-3 text-[15.5px] leading-relaxed text-[#c9d1cb]"
              >
                <p>
                  The{" "}
                  <a
                    href="https://en.wikipedia.org/wiki/K%E2%80%9312_education_in_the_United_States"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-lav underline underline-offset-2 hover:text-white"
                  >
                    United States K-12 educational framework
                  </a>{" "}
                  spans 13 academic years from{" "}
                  <Link
                    href="/k-12-tutoring/kindergarten"
                    className="font-semibold text-lav underline underline-offset-2 hover:text-white"
                  >
                    Kindergarten
                  </Link>{" "}
                  to 12th Grade. The US education system operates as a
                  decentralized network governed at the state and local district
                  levels, unlike countries with a centralized national
                  curriculum.
                </p>
                <p>
                  41 states follow the{" "}
                  <a
                    href="https://www.thecorestandards.org/read-the-standards/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-lav underline underline-offset-2 hover:text-white"
                  >
                    Common Core State Standards (CCSS)
                  </a>{" "}
                  for{" "}
                  <a
                    href="https://www.thecorestandards.org/Math/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-lav underline underline-offset-2 hover:text-white"
                  >
                    Mathematics
                  </a>{" "}
                  and{" "}
                  <a
                    href="https://www.thecorestandards.org/ELA-Literacy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-lav underline underline-offset-2 hover:text-white"
                  >
                    English Language Arts (ELA)
                  </a>
                  , while specific regions operate under 3 independent
                  legislative frameworks, such as{" "}
                  <a
                    href="https://tea.texas.gov/academics/curriculum-standards/teks-review/texas-essential-knowledge-and-skills"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-lav underline underline-offset-2 hover:text-white"
                  >
                    TEKS (Texas)
                  </a>
                  ,{" "}
                  <a
                    href="https://www.fldoe.org/academics/standards/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-lav underline underline-offset-2 hover:text-white"
                  >
                    Florida&apos;s Benchmarks for Excellent Student Thinking
                    (B.E.S.T.)
                  </a>
                  , and{" "}
                  <a
                    href="https://www.doe.virginia.gov/teaching-learning-assessment/instruction/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-lav underline underline-offset-2 hover:text-white"
                  >
                    Virginia Standards of Learning (SOL)
                  </a>
                  .
                </p>
                <p>
                  This database provides a 3-tier breakdown of the US
                  curriculum, high school graduation requirements, and
                  standardized testing expectations to help parents,
                  international students, and NRIs navigate American academics.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18 }}
                className="flex flex-wrap gap-3.5"
              >
                <a className={btnCoral} href="#gradewise-curriculum">
                  <span>Browse Gradewise Syllabi</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link
                  className={btnLav}
                  href="/online-tutors-from-india-to-usa"
                >
                  Explore US Tutors
                </Link>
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
                <div className="relative flex h-44 items-center justify-center border-b-2 border-line bg-white p-4">
                  <img
                    src="/illustrations/mathematics-animate.svg"
                    alt="US K-12 Curriculum Guide at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Decentralized US Framework
                  </div>
                  <h2 className="mb-4 text-xl font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <div className="mb-4 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl border border-line bg-[#A3FF66]/45 px-2 py-2">
                      <b className="block text-base font-extrabold text-ink">
                        13
                      </b>
                      <span className="text-[10px] font-bold text-muted">
                        Years (K–12)
                      </span>
                    </div>
                    <div className="rounded-xl border border-line bg-[#FEF08A]/70 px-2 py-2">
                      <b className="block text-base font-extrabold text-ink">
                        41
                      </b>
                      <span className="text-[10px] font-bold text-muted">
                        CCSS States
                      </span>
                    </div>
                    <div className="rounded-xl border border-line bg-[#BAE6FD]/55 px-2 py-2">
                      <b className="block text-base font-extrabold text-ink">
                        3
                      </b>
                      <span className="text-[10px] font-bold text-muted">
                        Dev. Stages
                      </span>
                    </div>
                  </div>
                  <div className="rounded-xl border-[1.5px] border-line bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink">
                    Common Core · TEKS · B.E.S.T. · <b>SOL &amp; Regents</b>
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
          Gradewise Syllabi · State Frameworks · Standardized Assessments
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

      {/* Gradewise K-12 Curriculum + Syllabus by State Standards */}
      <section id="gradewise-curriculum" className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[650px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Subject-by-Subject Curriculum Guides
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                Gradewise{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  K-12 Curriculum
                </span>
              </h2>
              <p className="text-[16px] leading-relaxed text-muted">
                View grade level syllabus or your specific US state below to
                view our comprehensive, subject-by-subject curriculum guides.
              </p>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full border-2 border-line bg-white p-1.5 shadow-[4px_4px_0_#16130f]"
              role="tablist"
              aria-label="Filter Gradewise Curriculum"
            >
              {GRADE_FILTER_TABS.map((tab) => {
                const isActive = gradeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setGradeFilter(tab.id)}
                    className={`relative cursor-pointer rounded-full px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="usGradePill"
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

          <AnimatePresence mode="wait">
            <motion.div
              key={gradeFilter}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
            >
              {visibleGrades.map((grade) => (
                <div
                  key={grade.label}
                  className={`flex flex-col justify-between rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${grade.bg}`}
                >
                  <div>
                    <span className="mb-2 inline-block rounded-full border border-line bg-white px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-ink">
                      {grade.stage === "elementary"
                        ? "Elementary"
                        : grade.stage === "middle"
                          ? "Middle School"
                          : "High School"}
                    </span>
                    <h3 className="text-lg font-bold text-ink">
                      {grade.href ? (
                        grade.href.startsWith("/") ? (
                          <Link
                            href={grade.href}
                            className="underline decoration-2 underline-offset-4 hover:text-blue"
                          >
                            {grade.label}
                          </Link>
                        ) : (
                          <a
                            href={grade.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-2 underline-offset-4 hover:text-blue"
                          >
                            {grade.label}
                          </a>
                        )
                      ) : (
                        grade.label
                      )}
                    </h3>
                  </div>

                  {grade.tutorHref && (
                    <Link
                      href={grade.tutorHref}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold text-blue underline underline-offset-2"
                    >
                      <span>View 1-on-1 Tutoring</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  )}
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Syllabus by State Standards */}
          <div className="mt-14 rounded-[26px] border-2 border-line bg-white p-7 shadow-[7px_7px_0_#16130f] sm:p-9">
            <div className="mb-6">
              <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#BAE6FD] px-3 py-1 text-xs font-extrabold text-ink">
                <Compass className="h-3.5 w-3.5 text-[#FF4422]" />
                Regional Frameworks
              </span>
              <h2 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                Syllabus by State Standards
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {STATE_GUIDES.map((item) => (
                <div
                  key={item.state}
                  className={`flex flex-col justify-between rounded-[18px] border-2 border-line p-4 shadow-[4px_4px_0_#16130f] ${item.bg}`}
                >
                  <span className="mb-3 w-fit rounded-full border border-line bg-white px-2.5 py-0.5 text-[10px] font-extrabold text-ink">
                    {item.code}
                  </span>
                  <h3 className="text-sm font-bold leading-snug text-ink">
                    {item.state}
                  </h3>
                </div>
              ))}
            </div>
          </div>

          {/* Do you Need an Online Tutor Callout */}
          <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[24px] border-2 border-line bg-[#FEF08A] p-7 shadow-[6px_6px_0_#16130f] sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-bold text-ink sm:text-2xl">
                Do you Need an Online Tutor for your Child?
              </h3>
              <p className="mt-1.5 text-[15px] font-medium text-ink/90">
                Book Tuitioned&apos;s{" "}
                <Link
                  href="/online-tutors-from-india-to-usa"
                  className="font-bold text-blue underline underline-offset-2"
                >
                  expert Indian educators
                </Link>{" "}
                trained in Common Core, TEKS, AP, and other U.S. curricula.
              </p>
            </div>
            <a
              className={`${btnCoral} shrink-0`}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Book Free Trial</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* How is US K-12 Educational System Structured */}
      <section className="border-y-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[700px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                3 Primary Developmental Stages
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                How is US K-12 Educational System{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Structured
                </span>
              </h2>
              <p className="text-[15.5px] leading-relaxed text-muted">
                The US K-12 educational system consists of 3 primary
                developmental stages: elementary school, middle school, and high
                school. Advancing through these academic stages requires
                accumulating specific credit hours and maintaining a
                standardized Grade Point Average (GPA).
              </p>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full border-2 border-line bg-cream p-1.5 shadow-[4px_4px_0_#16130f]"
              role="tablist"
              aria-label="US K-12 Stages"
            >
              {STAGE_TABS.map((tab) => {
                const isActive = stageTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setStageTab(tab.id)}
                    className={`relative cursor-pointer rounded-full px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="usStagePill"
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

          <div className="space-y-6">
            {(stageTab === "all" || stageTab === "elementary") && (
              <div className="rounded-[24px] border-2 border-line bg-[#FEF08A]/65 p-7 shadow-[6px_6px_0_#16130f]">
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                  <BookOpen className="h-3.5 w-3.5 text-[#FF4422]" />
                  Stage 01 · Kindergarten to 5th Grade
                </span>
                <h3 className="mb-3 text-2xl font-bold">
                  1. Elementary School (Kindergarten to 5th Grade)
                </h3>
                <p className="text-[15.5px] leading-relaxed text-ink/90">
                  <a
                    href="https://en.wikipedia.org/wiki/Elementary_schools_in_the_United_States"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-blue underline underline-offset-2"
                  >
                    The elementary school
                  </a>{" "}
                  syllabus establishes foundational literacy, phonics (sight
                  words and decoding), and numeracy. Core subjects include
                  reading comprehension, foundational writing, and elementary
                  mathematics, such as addition, subtraction, fractions, and
                  spatial reasoning. Science and Social Studies are introduced
                  through observational, project-based learning.
                </p>
              </div>
            )}

            {(stageTab === "all" || stageTab === "middle") && (
              <div className="rounded-[24px] border-2 border-line bg-[#A3FF66]/40 p-7 shadow-[6px_6px_0_#16130f]">
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                  <GraduationCap className="h-3.5 w-3.5 text-[#FF4422]" />
                  Stage 02 · 6th Grade to 8th Grade
                </span>
                <h3 className="mb-3 text-2xl font-bold">
                  2. Middle School (6th Grade to 8th Grade)
                </h3>
                <p className="text-[15.5px] leading-relaxed text-ink/90">
                  <a
                    href="https://en.wikipedia.org/wiki/Middle_school"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-blue underline underline-offset-2"
                  >
                    The middle school
                  </a>{" "}
                  curriculum develops advanced analytical thinking by
                  introducing specialized, departmentalized subjects.
                  Mathematics progresses into Pre-Algebra and foundational
                  Geometry. The English Language Arts (ELA) syllabus emphasizes
                  essay structure, literature analysis, and evidence-based
                  writing. The science curriculum incorporates 3 core branches
                  aligned with the{" "}
                  <a
                    href="https://www.nextgenscience.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-blue underline underline-offset-2"
                  >
                    Next Generation Science Standards (NGSS)
                  </a>
                  : Earth Science, Life Science, and physical sciences.
                </p>
              </div>
            )}

            {(stageTab === "all" || stageTab === "high") && (
              <div className="rounded-[24px] border-2 border-line bg-[#BAE6FD]/50 p-7 shadow-[6px_6px_0_#16130f]">
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                  <Award className="h-3.5 w-3.5 text-[#FF4422]" />
                  Stage 03 · 9th Grade to 12th Grade
                </span>
                <h3 className="mb-3 text-2xl font-bold">
                  3. High School (9th Grade to 12th Grade)
                </h3>
                <p className="mb-5 text-[15.5px] leading-relaxed text-ink/90">
                  <a
                    href="https://en.wikipedia.org/wiki/High_School_USA!"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-blue underline underline-offset-2"
                  >
                    The high school
                  </a>{" "}
                  syllabus culminates in a High School Diploma, requiring
                  students to complete specific credit requirements across 4
                  core academic disciplines:
                </p>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border-2 border-line bg-white p-5 shadow-[3px_3px_0_#16130f]">
                    <h4 className="mb-1.5 text-base font-extrabold text-ink">
                      Mathematics
                    </h4>
                    <p className="text-sm leading-relaxed text-muted">
                      <Link
                        href="/math/algebra-1"
                        className="font-bold text-blue underline underline-offset-2"
                      >
                        Algebra I
                      </Link>
                      , Geometry,{" "}
                      <Link
                        href="/math/algebra-2"
                        className="font-bold text-blue underline underline-offset-2"
                      >
                        Algebra II
                      </Link>
                      , Pre-Calculus, and Calculus.
                    </p>
                  </div>

                  <div className="rounded-2xl border-2 border-line bg-white p-5 shadow-[3px_3px_0_#16130f]">
                    <h4 className="mb-1.5 text-base font-extrabold text-ink">
                      Sciences
                    </h4>
                    <p className="text-sm leading-relaxed text-muted">
                      <Link
                        href="/k-12-tutoring/science/biology"
                        className="font-bold text-blue underline underline-offset-2"
                      >
                        Biology
                      </Link>
                      ,{" "}
                      <Link
                        href="/k-12-tutoring/science/chemistry"
                        className="font-bold text-blue underline underline-offset-2"
                      >
                        Chemistry
                      </Link>
                      , and{" "}
                      <Link
                        href="/k-12-tutoring/science/physics"
                        className="font-bold text-blue underline underline-offset-2"
                      >
                        Physics
                      </Link>{" "}
                      (including laboratory requirements).
                    </p>
                  </div>

                  <div className="rounded-2xl border-2 border-line bg-white p-5 shadow-[3px_3px_0_#16130f]">
                    <h4 className="mb-1.5 text-base font-extrabold text-ink">
                      Humanities
                    </h4>
                    <p className="text-sm leading-relaxed text-muted">
                      <a
                        href="https://www.khanacademy.org/humanities/us-history"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-blue underline underline-offset-2"
                      >
                        US History
                      </a>
                      , World History, and Government/Civics.
                    </p>
                  </div>

                  <div className="rounded-2xl border-2 border-line bg-white p-5 shadow-[3px_3px_0_#16130f]">
                    <h4 className="mb-1.5 text-base font-extrabold text-ink">
                      Specialized Tracks
                    </h4>
                    <p className="text-sm leading-relaxed text-muted">
                      Accelerate learning by enrolling in Honors classes or{" "}
                      <a
                        href="https://ap.collegeboard.org/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-blue underline underline-offset-2"
                      >
                        Advanced Placement (AP)
                      </a>{" "}
                      courses governed by the College Board to earn early
                      university credits. The curriculum prioritizes STEM
                      (Science, Technology, Engineering, and Mathematics)
                      pathways to prepare students for technical careers.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Standardized Testing and Assessments + Common Core vs State-Specific Standards */}
      <section className="bg-lav2 py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          {/* Standardized Testing */}
          <div className="mb-16">
            <div className="mb-8 max-w-[740px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Measuring Academic Proficiency
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                Standardized Testing and{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Assessments
                </span>
              </h2>
              <p className="text-[16px] leading-relaxed text-muted">
                Standardized testing in the US curriculum measures student
                academic proficiency and school performance. Major assessments
                include:
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-[22px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]">
                <ClipboardCheck className="mb-3 h-6 w-6 text-[#FF4422]" />
                <h3 className="mb-2 text-xl font-bold">
                  National College Exams
                </h3>
                <p className="text-[14.5px] leading-relaxed text-muted">
                  <a
                    href="https://en.wikipedia.org/wiki/SAT"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-blue underline underline-offset-2"
                  >
                    The SAT
                  </a>{" "}
                  and{" "}
                  <a
                    href="https://www.act.org/content/act/en/products-and-services/the-act.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-blue underline underline-offset-2"
                  >
                    ACT
                  </a>
                  , which test mathematics, reading, and science reasoning for
                  university admissions.
                </p>
              </div>

              <div className="rounded-[22px] border-2 border-line bg-[#A3FF66]/40 p-6 shadow-[5px_5px_0_#16130f]">
                <ClipboardCheck className="mb-3 h-6 w-6 text-[#FF4422]" />
                <h3 className="mb-2 text-xl font-bold">
                  Consortium Assessments
                </h3>
                <p className="text-[14.5px] leading-relaxed text-ink/90">
                  <a
                    href="https://en.wikipedia.org/wiki/Smarter_Balanced_Assessment_Consortium"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-blue underline underline-offset-2"
                  >
                    The Smarter Balanced Assessment Consortium (SBAC)
                  </a>{" "}
                  and{" "}
                  <a
                    href="https://osse.dc.gov/parcc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-blue underline underline-offset-2"
                  >
                    PARCC
                  </a>
                  , used by Common Core-aligned states.
                </p>
              </div>

              <div className="rounded-[22px] border-2 border-line bg-[#FEF08A]/70 p-6 shadow-[5px_5px_0_#16130f]">
                <ClipboardCheck className="mb-3 h-6 w-6 text-[#FF4422]" />
                <h3 className="mb-2 text-xl font-bold">State-Specific Exams</h3>
                <p className="text-[14.5px] leading-relaxed text-ink/90">
                  The{" "}
                  <a
                    href="https://tea.texas.gov/student-assessment/staar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-blue underline underline-offset-2"
                  >
                    STAAR
                  </a>{" "}
                  exam in Texas, the{" "}
                  <a
                    href="https://www.nysedregents.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-blue underline underline-offset-2"
                  >
                    NYSED Regents Examinations
                  </a>{" "}
                  in New York, and the{" "}
                  <a
                    href="https://www.fldoe.org/accountability/assessments/k-12-student-assessment/best/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-blue underline underline-offset-2"
                  >
                    FAST (Florida Assessment of Student Thinking)
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>

          {/* Common Core vs State-Specific Standards */}
          <div>
            <div className="mb-8 max-w-[740px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Legislative Frameworks Across the US
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                Common Core vs.{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  State-Specific Standards
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {STANDARDS_COMPARISON.map((std) => (
                <div
                  key={std.title}
                  className={`rounded-[22px] border-2 border-line p-6 shadow-[5px_5px_0_#16130f] ${std.bg}`}
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                      <Landmark className="h-3.5 w-3.5 text-[#FF4422]" />
                      {std.badge}
                    </span>
                  </div>
                  <h3 className="mb-2 text-xl font-bold">{std.title}</h3>
                  <p className="text-[14.5px] leading-relaxed text-ink/90">
                    {std.desc}
                  </p>
                </div>
              ))}
            </div>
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
                US Curriculum Support
              </div>
              <span className="hidden rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[10px] font-extrabold sm:inline-block">
                CCSS · TEKS · AP
              </span>
            </div>

            <div className="relative px-6 py-10 text-center sm:px-12 sm:py-12">
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-[#FF4422]" />
                Common Core, TEKS, B.E.S.T., SOL &amp; AP
              </span>

              <h2 className="mx-auto max-w-[700px] text-2xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl">
                Need an Online Tutor Trained in{" "}
                <span className="inline-block bg-[#FF4422] px-2.5 py-0.5 text-white">
                  U.S. Curricula?
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-[620px] text-[15.5px] leading-relaxed text-muted">
                Book Tuitioned&apos;s expert Indian educators trained in Common
                Core, TEKS, AP, and other U.S. curricula—built to help US
                families, international students, and NRIs succeed across K-12.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Book a Free Trial</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link
                  className={btnLav}
                  href="/online-tutors-from-india-to-usa"
                >
                  Meet US Curriculum Tutors
                </Link>
              </div>
            </div>
          </motion.div>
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
                    href="/k-12-tutoring/4th-grade-tutoring-online"
                    className="underline hover:text-white"
                  >
                    4th Grade Online Tutor
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 font-bold text-white">Resources &amp; Legal</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/us-curriculum"
                    className="underline hover:text-white"
                  >
                    US K-12 Curriculum Guide
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-tutors-from-india-to-usa"
                    className="underline hover:text-white"
                  >
                    Tutors From India To USA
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
                  <Link href="/tutors" className="underline hover:text-white">
                    Our Tutors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact-us"
                    className="underline hover:text-white"
                  >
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
                  <Link href="/terms" className="underline hover:text-white">
                    Terms Of Service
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
              Copyright © 2026 Tuitioned. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
