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
  CheckCircle2,
  GraduationCap,
  Laptop,
  BarChart3,
  HeartHandshake,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "g1-lime",
    gridBg: "#A3FF66",
    pillText: "Pediatric-Friendly Approach",
    subText: "Math, English, Science, Reading & Writing",
    cursorText: "Ages 6–7 · US Grade 1",
    cursorBg: "#FF4422",
  },
  {
    id: "g1-pink",
    gridBg: "#FBCFE8",
    pillText: "COPPA & FERPA Compliant",
    subText: "1-on-1 or Very Small Group Options",
    cursorText: "30-Day Recordings",
    cursorBg: "#1f4fff",
  },
  {
    id: "g1-sky",
    gridBg: "#BAE6FD",
    pillText: "Free Diagnostic Assessment",
    subText: "CCSS, TEKS, SOL, NGSS & IB PYP Aligned",
    cursorText: "ELL & ESL Welcome",
    cursorBg: "#7c3aed",
  },
] as const;

const HERO_HIGHLIGHTS = [
  "Specialized reading tutors for grade 1 students",
  "Free Demo lessons, flexible scheduling",
  "Syllabus aligned to kids school and board",
  "1 on 1 or very small groups class options",
  "Progress tracking and worksheets",
  "In-house learning management system",
  "Affordable learning plans",
  "Experienced tutors with early elementary teaching backgrounds",
  "Pediatric-friendly teaching approach",
] as const;

const MARQUEE_ITEMS = [
  "EARLY ELEMENTARY TEACHING BACKGROUNDS",
  "PEDIATRIC-FRIENDLY TEACHING APPROACH",
  "COMMON CORE · TEKS · SOL · NGSS · IB PYP",
  "SCIENCE OF READING & PHONICS",
  "NUMBERS TO 120 & MENTAL MATH",
  "30-DAY SESSION RECORDINGS",
  "COPPA & FERPA COMPLIANT",
  "DIBELS & ACADIENCE READING BENCHMARKS",
  "ELL & ESL SUPPORT",
];

const SUBJECT_TABS = [
  { id: "all", label: "All 3 Subjects" },
  { id: "ela", label: "ELA & Literacy" },
  { id: "math", label: "Mathematics" },
  { id: "science", label: "Science" },
] as const;

type SubjectTab = (typeof SUBJECT_TABS)[number]["id"];

const TEACHING_METHODS = [
  {
    title: "The Science of Reading",
    desc: "We use trusted, evidence-based methods like explicit phonics and phonemic awareness to build strong readers.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    title: "Scaffolding & Support",
    desc: "We use scaffolding—this means we give your child a lot of help at first, and slowly let them do it on their own as they gain confidence.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    title: "Spaced Repetition & Positive Reinforcement",
    desc: "We revisit tricky topics over time to help them remember, and we constantly cheer them on!",
    bg: "bg-[#FEF08A]/65",
  },
  {
    title: "Proven Philosophies",
    desc: "We pull the best ideas from the Montessori method and the Waldorf approach to support healthy learning.",
    bg: "bg-[#FBCFE8]/50",
  },
] as const;

const INTERACTIVE_TECH = [
  {
    title: "Voice-Based Tutoring",
    desc: "Kids this age are still learning to type, so our classes rely on talking, listening, and pointing!",
    bg: "bg-[#FEF08A]/65",
  },
  {
    title: "The Best Tools",
    desc: "We use Zoom, a secure LMS (Learning Management System), and interactive screen sharing.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    title: "Interactive Learning Platforms",
    desc: "Your child will get to draw, interact, and play on digital whiteboards.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    title: "Session Recording",
    desc: "Every single class is recorded and saved for 30 days. If your child misses a detail, you can watch it again together!",
    bg: "bg-[#FBCFE8]/50",
  },
] as const;

const PROGRESS_MEASURES = [
  {
    title: "Free Diagnostic Assessment",
    desc: "Before we start, we do a quick, fun check to see what your child already knows.",
  },
  {
    title: "Formative Assessment",
    desc: "During every interactive session, our tutors quietly check your child’s understanding without them even knowing they are being tested.",
  },
  {
    title: "Reading Benchmarks",
    desc: "We track reading growth using official, evidence-based metrics like DIBELS or Acadience Reading.",
  },
  {
    title: "Customized Worksheets",
    desc: "After class, we provide unique worksheets. These act as gentle practice tests to lock in what they just learned.",
  },
  {
    title: "Parent Updates",
    desc: "You will receive regular progress tracking reports so you always know how your child is doing.",
  },
] as const;

const EASY_STEPS = [
  {
    num: "01",
    title: "Book a Free Class",
    desc: "Pick a time that fits your schedule. Our online tutors will play fun games with your child to see what they already know.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    num: "02",
    title: "Meet Your Match",
    desc: "We will pair your child with the perfect 1st grade tutor for their learning style.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    num: "03",
    title: "Pick Your Plan",
    desc: "Choose an affordable hourly rate or save money with a monthly subscription.",
    bg: "bg-[#FEF08A]/65",
  },
] as const;

const GRADE1_FAQS = [
  {
    q: "Are Tuitioned teachers trained to work with 5, 6 and 7-year-olds?",
    a: "Yes! Teaching young children requires special skills. Our experienced 1st grade tutors have backgrounds in early elementary teaching and use a pediatric-friendly approach to keep young kids smiling and focused on the screen.",
  },
  {
    q: "How long are the classes?",
    a: "Sessions are paced for 6 and 7-year-old learners (typically 40–50 minutes for early elementary classes) using play-based, voice-first interaction and digital whiteboards—plus every class is recorded and saved for 30 days.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function FirstGradeTutorsPageClient() {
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
            <Link href="/k-12-tutoring" className="underline hover:text-white">
              K-12 Tutoring
            </Link>
            <span>»</span>
            <span className="text-lav">1st Grade Tutors</span>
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
                  GRADE 1 · AGES 6–7
                </span>
                <span>Pediatric-Friendly Early Elementary Tutors</span>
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
                  1st Graders
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="mb-4 max-w-[650px] text-lg font-semibold leading-snug text-[#e4eae5]"
              >
                Help Your Child Build a Solid Foundation in Math, English,
                Reading, and Writing
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.14 }}
                className="mb-5 max-w-[650px] text-[15.5px] leading-relaxed text-[#c9d1cb]"
              >
                Tuitioned offers private, live online classes to develop a
                strong foundation in Math, English, Science, Reading and
                Writing. Our experienced{" "}
                <a
                  href="https://en.wikipedia.org/wiki/First_grade"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-lav underline underline-offset-2 hover:text-white"
                >
                  1st-grade
                </a>{" "}
                tutors have{" "}
                <a
                  href="https://en.wikipedia.org/wiki/Primary_education"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-lav underline underline-offset-2 hover:text-white"
                >
                  early elementary
                </a>{" "}
                teaching experience and follow pediatric-friendly teaching
                approach. Perfect for kids in US.
              </motion.p>

              <motion.ul
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.17 }}
                className="mb-5 grid grid-cols-1 gap-2 text-xs font-medium text-[#e4eae5] sm:grid-cols-2"
              >
                {HERO_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full border border-line bg-[#A3FF66] text-[10px] font-extrabold text-ink">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </motion.ul>

              <p className="mb-6 text-xs text-[#aeb8b1]">
                Our tutoring program complies with the{" "}
                <a
                  href="https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-lav underline"
                >
                  Children’s Online Privacy Protection Act
                </a>{" "}
                (COPPA) and the{" "}
                <a
                  href="https://studentprivacy.ed.gov/ferpa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-lav underline"
                >
                  Family Educational Rights and Privacy Act
                </a>{" "}
                (FERPA).
              </p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.22 }}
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
                <a className={btnLav} href="#grade1-teach">
                  What Our Tutors Teach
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
                    src="/illustrations/daily-class.svg"
                    alt="Online Tutoring for 1st Graders at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Early Learners (Ages 6–7)
                  </div>
                  <h2 className="mb-4 text-xl font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <div className="rounded-xl border-[1.5px] border-line bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink">
                    1-on-1 &amp; Small Group · <b>COPPA &amp; FERPA Safe</b>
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
          Aligned with CCSS, TEKS, SOL, NGSS &amp; IB PYP · Safe Early Elementary Online Learning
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

      {/* What Our Tutors Teach */}
      <section id="grade1-teach" className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[700px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Local School Standards Aligned
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                What Our{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Tutors Teach
                </span>
              </h2>
              <p className="text-[15.5px] leading-relaxed text-muted">
                Our lessons match local school standards, including{" "}
                <a
                  href="https://www.thecorestandards.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue underline underline-offset-2"
                >
                  Common Core State Standards
                </a>{" "}
                (CCSS),{" "}
                <a
                  href="https://tea.texas.gov/academics/curriculum-standards/teks-review/texas-essential-knowledge-and-skills"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue underline underline-offset-2"
                >
                  TEKS
                </a>{" "}
                (Texas),{" "}
                <a
                  href="https://www.doe.virginia.gov/teaching-learning-assessment/k-12-standards-instruction/science/standards-of-learning"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue underline underline-offset-2"
                >
                  SOL (Virginia)
                </a>
                ,{" "}
                <a
                  href="https://en.wikipedia.org/wiki/Next_Generation_Science_Standards"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue underline underline-offset-2"
                >
                  NGSS
                </a>
                , and{" "}
                <a
                  href="https://www.ibo.org/programmes/primary-years-programme/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue underline underline-offset-2"
                >
                  IB PYP
                </a>
                . Here is exactly what your child will learn in our{" "}
                <Link
                  href="/"
                  className="font-semibold text-blue underline underline-offset-2"
                >
                  1-on-1 online tutoring
                </Link>{" "}
                or small group classes:
              </p>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full border-2 border-line bg-white p-1.5 shadow-[4px_4px_0_#16130f]"
              role="tablist"
              aria-label="1st Grade Subjects"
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
                    className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition sm:text-sm ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="g1SubjectPill"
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

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {(subjectTab === "all" || subjectTab === "ela") && (
              <div className="rounded-[22px] border-2 border-line bg-[#FEF08A]/65 p-6 shadow-[5px_5px_0_#16130f]">
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                  <BookOpen className="h-3.5 w-3.5 text-[#FF4422]" />
                  ELA &amp; Literacy
                </span>
                <h3 className="mb-2 text-2xl font-bold">
                  English Language Arts (ELA) &amp; Literacy
                </h3>
                <p className="mb-4 text-sm font-medium text-ink/85">
                  Our reading tutors for 1st grade cover all the skills your
                  child needs.
                </p>
                <div className="space-y-3 text-sm">
                  <div className="rounded-xl border border-line bg-white p-3.5">
                    <b className="block text-ink">Early Reading Basics:</b>
                    <span className="text-muted">
                      Mastering phonics, sight words, vowels and sounding out
                      tough words.
                    </span>
                  </div>
                  <div className="rounded-xl border border-line bg-white p-3.5">
                    <b className="block text-ink">Reading Comprehension:</b>
                    <span className="text-muted">
                      We explore both fun reading literature (storybooks) and
                      real-world informational texts (facts and science books).
                    </span>
                  </div>
                  <div className="rounded-xl border border-line bg-white p-3.5">
                    <b className="block text-ink">Grammar &amp; Writing:</b>
                    <span className="text-muted">
                      We teach the conventions of standard English, improve
                      their handwriting, practice spelling, and focus on
                      vocabulary acquisition so they can speak and write
                      clearly.
                    </span>
                  </div>
                </div>
              </div>
            )}

            {(subjectTab === "all" || subjectTab === "math") && (
              <div className="rounded-[22px] border-2 border-line bg-[#A3FF66]/40 p-6 shadow-[5px_5px_0_#16130f]">
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                  <Calculator className="h-3.5 w-3.5 text-[#FF4422]" />
                  Visual Tools &amp; Games
                </span>
                <h3 className="mb-2 text-2xl font-bold">Mathematics</h3>
                <p className="mb-4 text-sm font-medium text-ink/85">
                  We make math make sense using visual tools and fun games.
                </p>
                <div className="space-y-3 text-sm">
                  <div className="rounded-xl border border-line bg-white p-3.5">
                    <b className="block text-ink">
                      Number Sense &amp; Place Value:
                    </b>
                    <span className="text-muted">
                      Our 1st grade{" "}
                      <Link
                        href="/math"
                        className="font-bold text-blue underline underline-offset-2"
                      >
                        math teachers
                      </Link>{" "}
                      will teach counting, reading numbers up to 120, and
                      understanding Number and Operations in Base Ten.
                    </span>
                  </div>
                  <div className="rounded-xl border border-line bg-white p-3.5">
                    <b className="block text-ink">
                      Operations and Algebraic Thinking:
                    </b>
                    <span className="text-muted">
                      Your child will master basic addition and basic
                      subtraction using mental math and visual blocks.
                    </span>
                  </div>
                  <div className="rounded-xl border border-line bg-white p-3.5">
                    <b className="block text-ink">
                      Geometry &amp; Real-World Math:
                    </b>
                    <span className="text-muted">
                      We cover 2D and 3D shapes, measurement and data, and
                      telling time on a clock.
                    </span>
                  </div>
                </div>
              </div>
            )}

            {(subjectTab === "all" || subjectTab === "science") && (
              <div className="rounded-[22px] border-2 border-line bg-[#BAE6FD]/50 p-6 shadow-[5px_5px_0_#16130f]">
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                  <Microscope className="h-3.5 w-3.5 text-[#FF4422]" />
                  Discovery &amp; Inquiry
                </span>
                <h3 className="mb-2 text-2xl font-bold">Science</h3>
                <p className="mb-4 text-sm font-medium text-ink/85">
                  Hands-on concepts for curious young learners.
                </p>
                <div className="rounded-xl border border-line bg-white p-4 text-sm leading-relaxed">
                  <b className="mb-1 block text-ink">First Grade Science:</b>
                  <span className="text-muted">
                    Explore the physical sciences (like light and sound), life
                    sciences (plants and animal habitats), and earth sciences
                    (like sun and moon patterns).
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 flex justify-center">
            <Link
              className={btnCoral}
              href="/us-curriculum/1st-grade"
            >
              <span>View Grade 1 Curriculum</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Specially Designed Program for Early Learners (Ages 6–7) + Teaching Approaches */}
      <section className="border-y-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          {/* Ages 6-7 */}
          <div className="mb-14 rounded-[26px] border-2 border-line bg-lav2 p-7 shadow-[7px_7px_0_#16130f] sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-[700px]">
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink">
                  <HeartHandshake className="h-3.5 w-3.5" />
                  ELL &amp; ESL Welcome · Summer Slide Prevention
                </span>
                <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                  Specially Designed Program for{" "}
                  <span className="font-serif italic font-normal text-[#FF4422]">
                    Early Learners
                  </span>{" "}
                  (Ages 6–7)
                </h2>
                <p className="mb-3 text-[15.5px] leading-relaxed text-ink/90">
                  Going from{" "}
                  <Link
                    href="/k-12-tutoring/kindergarten"
                    className="font-bold text-blue underline underline-offset-2"
                  >
                    kindergarten
                  </Link>{" "}
                  to 1st grade is a big step. This is the year when early
                  elementary students shift from just playing to building real
                  foundational skills. Whether your child needs homework help,
                  after-school enrichment, or summer slide prevention,
                  Tuitioned is here to help. Our Grade 1 online tutoring service
                  is designed specifically for 6 and 7 year old kids.
                </p>
                <p className="text-[15px] font-semibold text-ink">
                  We warmly welcome all types of learners and also provide
                  dedicated help for ELL and ESL (English as a Second Language)
                  students.
                </p>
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
          </div>

          {/* Teaching Approaches */}
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-[720px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Play-Based &amp; Multisensory Learning
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                Tuitioned Approaches to Teaching{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  1st Grade Students
                </span>
              </h2>
              <p className="text-[15.5px] leading-relaxed text-muted">
                We do not use a &ldquo;one-size-fits-all&rdquo; script. Every
                child learns differently, so every 1st grader gets their own
                personalized lesson plan. Because primary school students learn
                best when they are having fun, we use play based and
                multisensory learning.
              </p>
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

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEACHING_METHODS.map((method) => (
              <div
                key={method.title}
                className={`rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${method.bg}`}
              >
                <CheckCircle2 className="mb-3 h-5 w-5 text-[#FF4422]" />
                <h3 className="mb-2 text-lg font-bold leading-snug">
                  {method.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-ink/90">
                  {method.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Tech + How We Measure Progress + Platform Safety */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          {/* Interactive Tech */}
          <div className="mb-16">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                  Top-Tier Remote Learning Tools
                </div>
                <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                  The Interactive Tech Tuitioned Uses to{" "}
                  <span className="font-serif italic font-normal text-[#FF4422]">
                    Teach Kids
                  </span>
                </h2>
              </div>
              <a
                className={`${btnCoral} shrink-0`}
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Book Free Demo Class</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {INTERACTIVE_TECH.map((tech) => (
                <div
                  key={tech.title}
                  className={`rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${tech.bg}`}
                >
                  <Laptop className="mb-3 h-5 w-5 text-[#FF4422]" />
                  <h3 className="mb-2 text-lg font-bold">{tech.title}</h3>
                  <p className="text-[14px] leading-relaxed text-ink/90">
                    {tech.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* How We Measure Progress + Platform Safety */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-white p-7 shadow-[6px_6px_0_#16130f] sm:p-8 lg:col-span-7">
              <div>
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink">
                  <BarChart3 className="h-3.5 w-3.5" />
                  Gentle Check-Ins — No Scary Tests
                </span>
                <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                  How We Measure Progress
                </h2>
                <p className="mb-5 text-[15px] leading-relaxed text-muted">
                  We want you to see exactly how much your child is improving.
                  Our tutors do not use scary tests. Instead, they use gentle
                  check-ins to measure a student&apos;s progress.
                </p>

                <div className="space-y-3">
                  {PROGRESS_MEASURES.map((pm) => (
                    <div
                      key={pm.title}
                      className="rounded-xl border border-line bg-cream px-4 py-3 text-sm"
                    >
                      <b className="text-ink">{pm.title}:</b>{" "}
                      <span className="text-muted">{pm.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Get Your Child&apos;s Personalized Lesson Plan</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-[#FEF08A] p-7 shadow-[6px_6px_0_#16130f] sm:p-8 lg:col-span-5">
              <div>
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#FF4422]" />
                  Industry-Leading Safety
                </span>
                <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                  Platform Safety and Features
                </h2>
                <p className="mb-5 text-[15px] leading-relaxed text-ink/85">
                  We know parents are busy. That is why we offer flexible
                  choices to fit your life, paired with the highest safety
                  standards in the industry.
                </p>

                <div className="space-y-3">
                  <div className="rounded-2xl border-2 border-line bg-white p-4 shadow-[3px_3px_0_#16130f]">
                    <h3 className="mb-1 text-base font-bold text-ink">
                      100% Safe &amp; Secure
                    </h3>
                    <p className="text-xs leading-relaxed text-muted">
                      Our platform is fully COPPA and FERPA compliant to ensure
                      the absolute privacy and security of our students.
                    </p>
                  </div>
                  <div className="rounded-2xl border-2 border-line bg-white p-4 shadow-[3px_3px_0_#16130f]">
                    <h3 className="mb-1 text-base font-bold text-ink">
                      The Best Online Tutors
                    </h3>
                    <p className="text-xs leading-relaxed text-muted">
                      Early elementary specialists vetted for warmth, patience,
                      and pediatric-friendly teaching.
                    </p>
                  </div>
                  <div className="rounded-2xl border-2 border-line bg-white p-4 shadow-[3px_3px_0_#16130f]">
                    <h3 className="mb-1 text-base font-bold text-ink">
                      Flexible Times
                    </h3>
                    <p className="text-xs leading-relaxed text-muted">
                      Schedule around school, homework, and family routines.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <a
                  className={`${btnCoral} w-full`}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Claim Your Free Introductory Class</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blue Graph-Paper Closing CTA: Start Learning in 3 Easy Steps! */}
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

        <div className="relative z-10 mx-auto w-full max-w-[920px] px-5">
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
                Grade 1 Getting Started
              </div>
              <span className="hidden rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[10px] font-extrabold sm:inline-block">
                COPPA &amp; FERPA Safe
              </span>
            </div>

            <div className="relative px-6 py-10 text-center sm:px-10 sm:py-12">
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-[#FF4422]" />
                Free Diagnostic Game &amp; Personalized Plan
              </span>

              <h2 className="mx-auto max-w-[700px] text-2xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl">
                Start Learning in{" "}
                <span className="inline-block bg-[#FF4422] px-2.5 py-0.5 text-white">
                  3 Easy Steps!
                </span>
              </h2>

              <div className="mt-7 grid grid-cols-1 gap-4 text-left md:grid-cols-3">
                {EASY_STEPS.map((step) => (
                  <div
                    key={step.num}
                    className={`rounded-2xl border-2 border-line p-4 shadow-[4px_4px_0_#16130f] ${step.bg}`}
                  >
                    <span className="mb-2 inline-block rounded-full border border-line bg-white px-2.5 py-0.5 text-[11px] font-extrabold">
                      Step {step.num}
                    </span>
                    <h3 className="mb-1 text-base font-bold text-ink">
                      {step.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-ink/90">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Unlock Your Child&apos;s Learning Confidence</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link className={btnLav} href="/k-12-tutoring/kindergarten">
                  Kindergarten Program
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
            {GRADE1_FAQS.map((faq, index) => {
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
