"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Atom,
  BookOpen,
  Calculator,
  Clock,
  Dna,
  FlaskConical,
  Globe,
  GraduationCap,
  Layers,
  MousePointer2,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
  Wallet,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "k12-lime",
    gridBg: "#A3FF66",
    pillText: "Grades K–12 · Common Core",
    subText: "Elementary, Middle & High School 1-on-1",
    cursorText: "Top 3% IIT STEM Tutors",
    cursorBg: "#FF4422",
  },
  {
    id: "k12-pink",
    gridBg: "#FBCFE8",
    pillText: "$8 – $20 / Hour (USD)",
    subText: "Live digital whiteboards & structured plans",
    cursorText: "EST · CST · MST · PST",
    cursorBg: "#1f4fff",
  },
  {
    id: "k12-sky",
    gridBg: "#BAE6FD",
    pillText: "Math · Science · ELA · AP",
    subText: "Diagnostic assessment & dedicated tutor",
    cursorText: "SAT / ACT Prep Included",
    cursorBg: "#7c3aed",
  },
] as const;

const MARQUEE_ITEMS = [
  "US K-12 ONLINE TUTORING",
  "TOP 3% STEM TUTORS FROM ELITE INSTITUTIONS",
  "COMMON CORE STATE STANDARDS ALIGNED",
  "SESSIONS FROM $8 TO $20 / HR",
  "EST · CST · MST · PST TIME ZONES",
  "ELEMENTARY · MIDDLE · HIGH SCHOOL",
  "MATH · PHYSICS · CHEMISTRY · BIOLOGY · ELA",
];

const GRADE_STAGES = [
  {
    stage: "Elementary School Tutors",
    grades: "Kindergarten – 5th Grade",
    desc: "Build a strong academic foundation. Our elementary tutors use visual, interactive methods to teach number sense, basic arithmetic, phonics, and reading comprehension without cognitive overload.",
    bg: "bg-[#FEF08A]/70",
    badgeBg: "bg-gold",
    links: [
      { label: "Kindergarten", href: "/k-12-tutoring/kindergarten" },
      { label: "1st Grade", href: "/k-12-tutoring/1st-grade" },
      { label: "Grade 2", href: "/k-12-tutoring/grade-2" },
      { label: "3rd Grade", href: "/k-12-tutoring/online-tutoring-3rd-grade" },
      { label: "4th Grade", href: "/k-12-tutoring/4th-grade-tutoring-online" },
    ],
  },
  {
    stage: "Middle School",
    grades: "6th Grade – 8th Grade",
    desc: "Transition smoothly into abstract concepts. Middle school tutoring focuses on Pre-Algebra, Earth Sciences, and critical reading skills, fostering independent problem-solving habits.",
    bg: "bg-lav2",
    badgeBg: "bg-lav",
    links: [
      { label: "Pre-Algebra & Algebra", href: "/math/algebra" },
      { label: "Science Program", href: "/science" },
      { label: "English & Writing", href: "/english" },
    ],
  },
  {
    stage: "High School & College Prep",
    grades: "9th Grade – 12th Grade",
    desc: "Master rigorous high school syllabi. We provide specialized tutoring for advanced coursework, including AP classes, Calculus, Physics, and standardized test prep (SAT/ACT).",
    bg: "bg-[#ECFCCB]",
    badgeBg: "bg-[#A3FF66]",
    links: [
      { label: "Algebra 1", href: "/math/algebra-1" },
      { label: "Algebra 2", href: "/math/algebra-2" },
      { label: "IGCSE Prep", href: "/igcse-tutors" },
    ],
  },
] as const;

const SUBJECT_FILTER_TABS = [
  { id: "all", label: "All Core Subjects" },
  { id: "math", label: "Mathematics" },
  { id: "science", label: "Science Tutoring" },
  { id: "english", label: "English Language Arts (ELA)" },
] as const;

const SUBJECT_CARDS = [
  {
    category: "math",
    categoryLabel: "Mathematics",
    title: "Mathematics",
    desc: "From counting and fractions to AP Calculus and Trigonometry",
    href: "/math",
    trialHref: "https://new.tuition-ed.com/get-a-free-trial",
    icon: Calculator,
    cardBg: "bg-white",
    pillBg: "bg-[#BAE6FD]",
  },
  {
    category: "science",
    categoryLabel: "Science Tutoring",
    title: "Physics",
    desc: "Unlock the mysteries of the universe with our engaging Physics course.",
    href: "/k-12-tutoring/science/physics",
    trialHref: "https://new.tuition-ed.com/get-a-free-trial?category_name=science",
    icon: Atom,
    cardBg: "bg-lav2",
    pillBg: "bg-lav",
  },
  {
    category: "science",
    categoryLabel: "Science Tutoring",
    title: "Chemistry",
    desc: "Dive into the fascinating world of atoms and molecules with Chemistry.",
    href: "/k-12-tutoring/science/chemistry",
    trialHref: "https://new.tuition-ed.com/get-a-free-trial?category_name=science",
    icon: FlaskConical,
    cardBg: "bg-[#FFF4CC]",
    pillBg: "bg-gold",
  },
  {
    category: "science",
    categoryLabel: "Science Tutoring",
    title: "Biology",
    desc: "Explore the wonders of life with our captivating Biology course.",
    href: "/k-12-tutoring/science/biology",
    trialHref: "https://new.tuition-ed.com/get-a-free-trial?category_name=science",
    icon: Dna,
    cardBg: "bg-[#ECFCCB]",
    pillBg: "bg-[#A3FF66]",
  },
  {
    category: "english",
    categoryLabel: "English Language Arts (ELA)",
    title: "English",
    desc: "Refine your language skills and unlock new opportunities with English.",
    href: "/english",
    trialHref: "https://new.tuition-ed.com/get-a-free-trial",
    icon: BookOpen,
    cardBg: "bg-[#FBCFE8]/45",
    pillBg: "bg-[#FBCFE8]",
  },
] as const;

const TRUST_REASONS = [
  {
    title: "Academically Elite Tutors",
    desc: "We exclusively hire tutors from premier engineering and science universities. Your child is learning from tutors who scored in the top 1% of highly competitive national exams.",
    icon: GraduationCap,
    bg: "bg-white",
    badgeBg: "bg-gold",
  },
  {
    title: "The Currency Arbitrage Advantage",
    desc: "By leveraging global economic differences, we offer you Ivy-League-equivalent educators for $5 to $15 per hour. You receive world-class expertise at a fraction of the domestic cost.",
    icon: Wallet,
    bg: "bg-[#A3FF66]/35",
    badgeBg: "bg-[#A3FF66]",
  },
  {
    title: "100% Live & Interactive",
    desc: "No pre-recorded videos. All classes are live 1-on-1 sessions utilizing digital whiteboards, screen sharing, and real-time feedback to ensure maximum engagement.",
    icon: Video,
    bg: "bg-lav2",
    badgeBg: "bg-lav",
  },
  {
    title: "Seamless Time Zone Alignment",
    desc: "The 9.5 to 12.5-hour time difference means our tutors are wide awake and highly energetic during your child’s after-school hours and weekends (EST, CST, MST, PST).",
    icon: Clock,
    bg: "bg-[#BAE6FD]/45",
    badgeBg: "bg-[#BAE6FD]",
  },
] as const;

const K12_FAQS = [
  {
    q: "Do your tutors teach the US Common Core?",
    a: "Yes. Every K-12 program at Tuitioned is aligned with the US Common Core State Standards (CCSS), as well as NGSS for Science and state-specific frameworks including TEKS (Texas), B.E.S.T. (Florida), and SOL (Virginia).",
  },
  {
    q: "Is a $8/hour tutor highly qualified?",
    a: "Yes. Because our tutors teach from India, families benefit from global currency differences without sacrificing tutor pedigree. We select the top 3% of STEM graduates from premier institutions such as IITs, NITs, and DTU after rigorous screening.",
  },
  {
    q: "Do you offer test prep for the SAT or ACT?",
    a: "Yes. Our High School & College Prep tutors provide dedicated coaching for SAT Math and Reading/Writing, ACT preparation, AP coursework, and state assessments alongside regular school assignments.",
  },
  {
    q: "How are students and tutors matched?",
    a: "Every family begins with a free 1-on-1 trial session and diagnostic review. Based on your child's grade level, US school curriculum, subject goals, and learning style, we pair them with a dedicated specialist tutor every week.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function K12TutoringPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeSubjectTab, setActiveSubjectTab] = useState<string>("all");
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
  const visibleSubjects =
    activeSubjectTab === "all"
      ? SUBJECT_CARDS
      : SUBJECT_CARDS.filter((s) => s.category === activeSubjectTab);

  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
      <Navbar />

      {/* Dark Hero Section */}
      <header className="relative overflow-hidden rounded-b-[40px] bg-dark pt-10 pb-16 text-white md:pt-14 md:pb-20">
        <div className="hero-dot-glow pointer-events-none absolute inset-0" />

        <div className="relative z-10 mx-auto w-full max-w-[1120px] px-5">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-medium text-[#aeb8b1]"
          >
            <Link href="/" className="underline hover:text-white">
              Home
            </Link>
            <span>»</span>
            <span className="text-white">K-12 Tutors</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  K–12 US
                </span>
                <span>Top 3% STEM Educators · Common Core Aligned</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[52px]">
                Affordable{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  K-12 Online Tutoring:
                </span>{" "}
                Elite 1-on-1 Educators for US Students
              </h1>

              <p className="mt-5 max-w-[610px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Tuitioned provides personalized,{" "}
                <Link
                  href="/"
                  className="font-semibold text-white underline underline-offset-2"
                >
                  1-on-1 online tutoring
                </Link>{" "}
                for US K-12 students. We connect your child with the top 3% of
                STEM-educated tutors from elite Indian institutions (like IIT)
                to deliver high-quality academic support. Fully aligned with the{" "}
                <a
                  href="https://www.thecorestandards.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#A3FF66] underline underline-offset-2"
                >
                  US Common Core State Standards
                </a>{" "}
                and available in EST, CST, and PST time zones, our interactive
                live sessions start at just{" "}
                <strong className="text-white">$8 to $20 per hour</strong>.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnCoral}
                >
                  <span>Book a Free K-12 Trial</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link href="/us-curriculum" className={btnLav}>
                  Explore US K-12 Curriculum
                </Link>
              </div>

              {/* 4 Key Stats */}
              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border-2 border-[#2a332e] bg-[#161e1a] p-3">
                  <div className="text-lg font-extrabold text-[#A3FF66]">
                    Top 3%
                  </div>
                  <div className="text-[11px] font-medium text-[#aeb8b1]">
                    IIT &amp; STEM Tutors
                  </div>
                </div>
                <div className="rounded-xl border-2 border-[#2a332e] bg-[#161e1a] p-3">
                  <div className="text-lg font-extrabold text-[#FEF08A]">
                    $8 – $20
                  </div>
                  <div className="text-[11px] font-medium text-[#aeb8b1]">
                    Per Hour (USD)
                  </div>
                </div>
                <div className="rounded-xl border-2 border-[#2a332e] bg-[#161e1a] p-3">
                  <div className="text-lg font-extrabold text-[#BAE6FD]">
                    K – 12
                  </div>
                  <div className="text-[11px] font-medium text-[#aeb8b1]">
                    Common Core Aligned
                  </div>
                </div>
                <div className="rounded-xl border-2 border-[#2a332e] bg-[#161e1a] p-3">
                  <div className="text-lg font-extrabold text-[#FBCFE8]">
                    EST–PST
                  </div>
                  <div className="text-[11px] font-medium text-[#aeb8b1]">
                    US Time Zones
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Showcase Card */}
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
                <div className="relative flex h-48 items-center justify-center border-b-2 border-line bg-white p-4">
                  <img
                    src="/illustrations/kids-studying-from-home-animate.svg"
                    alt="K-12 Live 1-on-1 Online Tutoring"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    US Curriculum Specialists
                  </div>
                  <h2 className="mb-4 text-xl font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <ul className="space-y-2.5 text-sm font-medium">
                    <li className="flex items-center gap-2.5">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px] border-line bg-[#A3FF66] text-[11px] font-extrabold">
                        ✓
                      </span>
                      <span>Interactive digital whiteboards</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px] border-line bg-[#BAE6FD] text-[11px] font-extrabold">
                        ✓
                      </span>
                      <span>Same dedicated STEM tutor weekly</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px] border-line bg-[#FBCFE8] text-[11px] font-extrabold">
                        ✓
                      </span>
                      <span>Homework, test prep &amp; concept mastery</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Marquee Ribbon */}
      <div className="ribbon" aria-hidden="true">
        <div>
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`}>{item}</span>
          ))}
        </div>
      </div>

      {/* Personalized Tutoring for Every K-12 Grade Level */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[780px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Grade-Aligned Pedagogy
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
              Personalized Tutoring for Every{" "}
              <span className="font-serif italic font-normal text-blue">
                K-12 Grade Level
              </span>
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
              Children require different pedagogical approaches as they grow.
              Our curriculum experts have mapped our tutoring methodologies to
              exact US grade-level milestones, ensuring cognitive alignment from
              foundational learning to advanced college prep.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {GRADE_STAGES.map((item) => (
              <div
                key={item.stage}
                className={`flex flex-col justify-between rounded-[20px] border-2 border-line ${item.bg} p-6 shadow-[5px_5px_0_#16130f]`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full border-[1.5px] border-line ${item.badgeBg} px-3 py-1 text-xs font-extrabold text-ink shadow-[1.5px_1.5px_0_#16130f]`}
                  >
                    {item.grades}
                  </span>
                  <h3 className="mt-4 text-xl font-extrabold tracking-tight text-ink">
                    {item.stage}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-5 border-t border-black/10 pt-4">
                  <div className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-muted">
                    Explore Grade Tracks
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {item.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-2.5 py-1 text-xs font-bold text-ink shadow-[1.5px_1.5px_0_#16130f] transition hover:-translate-y-0.5 hover:bg-cream"
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expert Online Tutoring for Core US Curriculum Subjects */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[680px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Subject-Matter Specialists
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                Expert Online Tutoring for{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Core US Curriculum
                </span>{" "}
                Subjects
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
                We do not use generic educators. Your child is matched with a
                subject-matter expert who holds a specialized degree in the
                exact field they teach.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {SUBJECT_FILTER_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSubjectTab(tab.id)}
                  className={`cursor-pointer rounded-full border-2 border-line px-3.5 py-1.5 text-xs font-extrabold transition ${
                    activeSubjectTab === tab.id
                      ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                      : "bg-white text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleSubjects.map((subject) => {
              const Icon = subject.icon;
              return (
                <div
                  key={subject.title}
                  className={`flex flex-col justify-between rounded-[20px] border-2 border-line ${subject.cardBg} p-6 shadow-[5px_5px_0_#16130f] transition hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#16130f]`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full border border-line ${subject.pillBg} px-2.5 py-0.5 text-[11px] font-extrabold text-ink`}
                      >
                        {subject.categoryLabel}
                      </span>
                      <div className="grid h-10 w-10 place-items-center rounded-xl border-2 border-line bg-white shadow-[2px_2px_0_#16130f]">
                        <Icon className="h-5 w-5 text-ink" />
                      </div>
                    </div>

                    <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-ink">
                      <Link
                        href={subject.href}
                        className="underline decoration-2 underline-offset-4 hover:text-blue"
                      >
                        {subject.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {subject.desc}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-black/10 pt-4">
                    <Link
                      href={subject.href}
                      className="text-xs font-extrabold text-ink underline underline-offset-2 hover:text-blue"
                    >
                      View Program →
                    </Link>
                    <a
                      href={subject.trialHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border-2 border-line bg-[#FF4422] px-3 py-1.5 text-xs font-bold text-white shadow-[2px_2px_0_#16130f] transition hover:translate-x-[1px] hover:translate-y-[1px]"
                    >
                      Book a Free Trial
                    </a>
                  </div>
                </div>
              );
            })}

            {/* Other Subjects / Request a Course Card */}
            <div className="flex flex-col justify-between rounded-[20px] border-2 border-line bg-dark p-6 text-white shadow-[5px_5px_0_#16130f]">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#FEF08A] px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
                  <Layers className="h-3 w-3" />
                  Custom Subject Request
                </span>
                <h3 className="mt-4 text-xl font-extrabold leading-snug text-white">
                  Want a Tutor for Other Subjects Not Mentioned Here?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#cfd7d1]">
                  Expand your knowledge. Let us know your subject, request a
                  custom K-12 course tutor, and start learning!
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5 pt-2">
                <a
                  href="https://tuition-ed.com/request-a-course/?category_name=K-12+(School+time)"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border-2 border-line bg-[#A3FF66] px-4 py-2.5 text-xs font-extrabold text-ink shadow-[3px_3px_0_#16130f] transition hover:-translate-y-0.5"
                >
                  <span>Request a Course</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-1.5 rounded-xl border-2 border-white/30 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/20"
                >
                  Let us know your subject
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why US Parents Trust Our Tutors */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[700px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              The Tuitioned Advantage
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
              Why US Parents{" "}
              <span className="font-serif italic font-normal text-blue">
                Trust
              </span>{" "}
              Our Tutors
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {TRUST_REASONS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex items-start gap-4 rounded-[20px] border-2 border-line ${item.bg} p-6 shadow-[5px_5px_0_#16130f]`}
                >
                  <div
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border-2 border-line ${item.badgeBg} shadow-[2px_2px_0_#16130f]`}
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

      {/* FAQ Accordion */}
      <section className="border-b-2 border-line bg-lav2/60 py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[820px] px-5">
          <div className="text-center">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Quick Answers to Commonly Asked Questions
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Frequently Asked{" "}
              <span className="font-serif italic font-normal">Questions</span>
            </h2>
          </div>

          <div className="mt-9 space-y-3">
            {K12_FAQS.map((faq, index) => {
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
              <Users className="h-3.5 w-3.5 text-[#FF4422]" />
              Matched to Your Child&apos;s Exact Grade
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Start Your{" "}
              <span className="font-serif italic font-normal text-blue">
                1-on-1 K-12 Trial
              </span>{" "}
              Today
            </h2>
            <p className="mx-auto mt-3 max-w-[540px] text-[15px] text-muted">
              Experience live digital whiteboards, personalized Common Core
              support, and dedicated mentorship from the top 3% of STEM tutors.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3.5">
              <a
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
                className={btnCoral}
              >
                <span>Book a Free Trial Session</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <Link href="/contact-us" className={btnLav}>
                Contact Admissions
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
                Live one-to-one online K-12 tutoring for US students aligned
                with Common Core State Standards.
              </p>
              <div className="mt-3 flex items-center gap-1.5 text-xs text-white">
                <ShieldCheck className="h-4 w-4 text-[#A3FF66]" />
                <span>COPPA &amp; FERPA Mindful Platform</span>
              </div>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Subjects</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/math" className="underline hover:text-white">
                    Mathematics
                  </Link>
                </li>
                <li>
                  <Link
                    href="/math/algebra"
                    className="underline hover:text-white"
                  >
                    Algebra Programs
                  </Link>
                </li>
                <li>
                  <Link href="/science" className="underline hover:text-white">
                    Science (Physics, Chem, Bio)
                  </Link>
                </li>
                <li>
                  <Link href="/english" className="underline hover:text-white">
                    English Language Arts
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Grade Programs</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/k-12-tutoring/kindergarten"
                    className="underline hover:text-white"
                  >
                    Kindergarten Tutors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/k-12-tutoring/1st-grade"
                    className="underline hover:text-white"
                  >
                    1st Grade Tutors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/k-12-tutoring/grade-2"
                    className="underline hover:text-white"
                  >
                    2nd Grade Tutors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/k-12-tutoring/online-tutoring-3rd-grade"
                    className="underline hover:text-white"
                  >
                    3rd Grade Tutors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/k-12-tutoring/4th-grade-tutoring-online"
                    className="underline hover:text-white"
                  >
                    4th Grade Tutors
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Company &amp; Support</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/us-curriculum"
                    className="underline hover:text-white"
                  >
                    US Curriculum Guide
                  </Link>
                </li>
                <li>
                  <Link
                    href="/igcse-tutors"
                    className="underline hover:text-white"
                  >
                    IGCSE Tutors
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
              <Globe className="h-3.5 w-3.5" />
              <span>© 2026 Tuitioned. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
