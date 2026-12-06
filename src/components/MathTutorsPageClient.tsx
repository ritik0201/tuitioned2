"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  MousePointer2,
  ShieldCheck,
  Clock,
  Calculator,
  BookOpen,
  DollarSign,
  Video,
  Award,
  Globe2,
  CheckCircle2,
  GraduationCap,
  Target,
  Calendar,
  TrendingUp,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "math-lime",
    gridBg: "#A3FF66",
    pillText: "$20 to $30 / hour (USD)",
    subText: "Top 3% of STEM graduates from elite institutions",
    cursorText: "EST & PST Flexible Slots",
    cursorBg: "#FF4422",
  },
  {
    id: "math-pink",
    gridBg: "#FBCFE8",
    pillText: "Common Core & TEKS Aligned",
    subText: "Elementary, Middle & High School K-12 Math",
    cursorText: "Zoom & Google Meet",
    cursorBg: "#1f4fff",
  },
  {
    id: "math-sky",
    gridBg: "#BAE6FD",
    pillText: "Free Math Trial Class",
    subText: "Interactive digital whiteboards · 1-on-1 Live",
    cursorText: "Homework & Test Prep",
    cursorBg: "#7c3aed",
  },
] as const;

const MARQUEE_ITEMS = [
  "TOP 3% OF STEM GRADUATES",
  "US COMMON CORE & TEKS ALIGNED",
  "$20 TO $30 PER HOUR (USD)",
  "FLEXIBLE EST & PST SCHEDULING",
  "100% LIVE 1-ON-1 SESSIONS",
  "ZOOM & GOOGLE MEET WHITEBOARDS",
  "ELEMENTARY · MIDDLE · HIGH SCHOOL",
  "SAT · ACT · AP CALCULUS PREP",
  "FREE TRIAL CLASS AVAILABLE",
];

const SERVICE_SPECS = [
  {
    label: "Tutor Origins",
    value: "Top 3% of STEM graduates from elite institutions",
    icon: Award,
    bg: "bg-[#A3FF66]/45",
  },
  {
    label: "Target Curricula",
    value: "US Common Core, TEKS, and state aligned math support",
    icon: BookOpen,
    bg: "bg-[#BAE6FD]/50",
  },
  {
    label: "Cost",
    value: "$20 to $30 per hour (USD)",
    icon: DollarSign,
    bg: "bg-[#FEF08A]/70",
  },
  {
    label: "Time Zones",
    value: "Flexible scheduling aligned with EST and PST",
    icon: Clock,
    bg: "bg-[#FBCFE8]/55",
  },
  {
    label: "Format",
    value:
      "100% live, 1-on-1 online sessions via Zoom and Google Meet with interactive digital whiteboards",
    icon: Video,
    bg: "bg-lav2",
  },
] as const;

const LESSON_GOALS = [
  { text: "Understand complex concepts clearly", bg: "bg-[#A3FF66]/40" },
  { text: "Build a strong foundation in math", bg: "bg-[#BAE6FD]/45" },
  { text: "Ask questions freely without judgement", bg: "bg-[#FBCFE8]/50" },
  { text: "Practice with guided support", bg: "bg-[#FEF08A]/65" },
  { text: "Improve problem-solving speed and accuracy", bg: "bg-lav2" },
  { text: "Build confidence over time", bg: "bg-[#a7f3d0]/45" },
] as const;

const WHY_CHOOSE_ITEMS = [
  { text: "Curriculum-aligned personalized support", bg: "bg-[#FEF08A]/65" },
  { text: "Live lessons with full tutor attention", bg: "bg-[#BAE6FD]/45" },
  { text: "Help with homework, classwork, and revision", bg: "bg-[#A3FF66]/40" },
  {
    text: "Math lessons aligned with Common Core and US school standards",
    bg: "bg-[#FBCFE8]/50",
  },
  { text: "Flexible scheduling", bg: "bg-lav2" },
  { text: "Structured, goal-oriented tutoring sessions", bg: "bg-[#a7f3d0]/45" },
  { text: "Math tutors from top STEM institutions", bg: "bg-[#FEF08A]/65" },
  {
    text: "Dedicated support for elementary, middle, and high school students",
    bg: "bg-[#BAE6FD]/45",
  },
  { text: "Trial class availability", bg: "bg-[#A3FF66]/40" },
  {
    text: "A tutoring approach focused on real, measurable improvement",
    bg: "bg-[#FBCFE8]/50",
  },
] as const;

const STAGE_TABS = [
  { id: "elementary", label: "Elementary (K–5)" },
  { id: "middle", label: "Middle School (6–8)" },
  { id: "high", label: "High School & Test Prep (9–12)" },
] as const;

type StageKey = (typeof STAGE_TABS)[number]["id"];

const STAGE_CONTENT: Record<
  StageKey,
  {
    badge: string;
    heading: string;
    intro: string;
    outro: string;
    bg: string;
    pill: string;
    topics: Array<{ name: string; href?: string }>;
  }
> = {
  elementary: {
    badge: "Grades K–5 · Foundations",
    heading: "Elementary School Math Foundations",
    intro:
      "For elementary students, strong math foundations matter most. Our tutors help younger learners develop confidence with:",
    outro:
      "At this stage, online math tutoring focuses on clarity, repetition, and confidence-building. We help kids understand how numbers work instead of relying on memorization alone.",
    bg: "bg-[#FEF08A]/55",
    pill: "#FEF08A",
    topics: [
      { name: "Addition and subtraction" },
      { name: "Multiplication and division" },
      { name: "Place value" },
      { name: "Fractions and decimals" },
      { name: "Measurement" },
      { name: "Time and money" },
      { name: "Word problems" },
      { name: "Shapes and figures" },
    ],
  },
  middle: {
    badge: "Grades 6–8 · Problem-Solving & Transition",
    heading: "Middle School Math & Pre-Algebra Readiness",
    intro:
      "Our tutors help middle schoolers bridge arithmetic into abstract reasoning, tackling school problem-solving and transitioning smoothly into Pre-Algebra and Algebra:",
    outro:
      "Sessions reinforce classroom assignments while closing weak areas early before high school math begins.",
    bg: "bg-[#A3FF66]/35",
    pill: "#A3FF66",
    topics: [
      { name: "Fractions, decimals & percentages" },
      { name: "Ratios & proportional reasoning" },
      { name: "Integers & rational numbers" },
      { name: "Multi-step word problems" },
      { name: "Pre-Algebra foundations" },
      { name: "Expressions & linear equations" },
      { name: "Introductory geometry" },
      { name: "Data & probability" },
    ],
  },
  high: {
    badge: "Grades 9–12 · Advanced Math & College Admissions",
    heading: "High School Math, AP Calculus & SAT/ACT Prep",
    intro:
      "Tuitioned has advanced subject-matter experts for high school math courses and college admissions tests (SAT and ACT), mentoring teens through:",
    outro:
      "Tutors map directly to your teen's current class syllabus, upcoming quizzes, and standardized exam timelines.",
    bg: "bg-[#BAE6FD]/45",
    pill: "#BAE6FD",
    topics: [
      {
        name: "Algebra 1",
        href: "/math/algebra-1",
      },
      {
        name: "Algebra 2",
        href: "/math/algebra-2",
      },
      {
        name: "Geometry",
        href: "https://tuition-ed.com/blog/is-algebra-harder-than-geometry/",
      },
      { name: "Trigonometry" },
      { name: "Pre-Calculus" },
      { name: "AP Calculus" },
      { name: "SAT Math Prep" },
      { name: "ACT Math Prep" },
    ],
  },
};

const HELP_WITH_ITEMS = [
  { label: "Homework and assignments", bg: "bg-[#FEF08A]/65" },
  { label: "Test and quiz preparation", bg: "bg-[#BAE6FD]/45" },
  { label: "Understanding new class topics", bg: "bg-[#A3FF66]/40" },
  { label: "Revisiting weak concepts", bg: "bg-[#FBCFE8]/50" },
  { label: "Improving accuracy and speed", bg: "bg-lav2" },
  { label: "Building confidence in problem solving", bg: "bg-[#a7f3d0]/45" },
  { label: "Catching up after falling behind", bg: "bg-[#FEF08A]/65" },
  { label: "Getting ahead with regular support", bg: "bg-[#BAE6FD]/45" },
] as const;

const US_STANDARDS_LIST = [
  "Common Core-style learning expectations",
  "TEKS (Texas Essential Knowledge and Skills)",
  "Grade-level math progression",
  "Classroom assignments and school homework",
  "Quizzes and test preparation",
  "Broader K-12 learning standards",
] as const;

const SUPPORT_MODEL_ITEMS = [
  "Math homework completion",
  "Weekly concept review",
  "Targeted concept reinforcement",
  "Test preparation",
  "Math confidence building",
  "Long-term academic progress tracking",
] as const;

const ONE_TO_ONE_BENEFITS = [
  "Full tutor attention during every lesson",
  "Teaching matched to their pace",
  "Time to ask questions without pressure",
  "Lessons adapted to weak areas",
  "Targeted help instead of generalized instruction",
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    num: "01",
    title: "Tell Us About Student",
    desc: "Share your grade, current challenges, and the type of math support you need.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    num: "02",
    title: "Get Matched With a Tutor",
    desc: "We pair your child with a top STEM math tutor aligned to their grade level and US curriculum.",
    bg: "bg-[#FBCFE8]/45",
  },
  {
    num: "03",
    title: "Attend a Free Trial Class",
    desc: "Experience a live 1-to-1 session on Zoom or Google Meet with an interactive whiteboard before committing.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    num: "04",
    title: "Start Regular 1-to-1 Lessons",
    desc: "Begin consistent lessons built around your child’s schedule, school topics, and upcoming tests.",
    bg: "bg-[#FEF08A]/60",
  },
] as const;

const SCHEDULE_SLOTS = [
  { label: "After school", bg: "bg-[#A3FF66]/45" },
  { label: "In the evening", bg: "bg-[#BAE6FD]/50" },
  { label: "On weekends", bg: "bg-[#FBCFE8]/55" },
  { label: "On a regular weekly schedule", bg: "bg-[#FEF08A]/70" },
] as const;

const IMPROVEMENT_PILLARS = [
  "Clear, grade-appropriate explanations",
  "Guided practice with feedback",
  "Mistakes addressed in real time",
  "Steady support over weeks and months",
  "A tutor who teaches at the right level — not above or below it",
] as const;

const MATH_FAQS: Array<{
  q: string;
  answer: React.ReactNode;
}> = [
  {
    q: "Do you offer tutoring for advanced high school math like Calculus, Trigonometry, or SAT prep?",
    answer: (
      <>
        Tuitioned has advanced subject-matter experts for all high school math
        courses and college admissions tests (SAT and ACT). Our expert tutors
        mentor your teen to master complex subjects, including{" "}
        <a
          href="https://tuition-ed.com/blog/is-algebra-harder-than-geometry/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-blue underline underline-offset-2"
        >
          Geometry
        </a>
        ,{" "}
        <a
          href="https://tuition-ed.com/k-12-tutoring/math/algebra-2/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-blue underline underline-offset-2"
        >
          Algebra 2
        </a>
        , Trigonometry, Pre-Calculus, and AP Calculus.
      </>
    ),
  },
  {
    q: "Which is the best online tuition for maths?",
    answer:
      "The best online math tuition matches your child with a dedicated 1-on-1 tutor who adapts to their grade level, pace, and school syllabus. At Tuitioned, students learn live on Zoom or Google Meet with interactive digital whiteboards from the top 3% of STEM graduates, aligned to US Common Core, TEKS, and state standards — starting with a free trial class.",
  },
  {
    q: "How many hours a week do I need a maths tutor?",
    answer:
      "That depends on whether your child needs short-term catch-up for an upcoming quiz or year-round consistency. Most families attend regular weekly sessions after school, in the evening, or on weekends aligned with EST and PST, and we help tailor the weekly schedule during your free trial.",
  },
  {
    q: "How quickly will I see results from online math tutoring?",
    answer:
      "Students typically gain immediate clarity on current homework and class topics from their very first sessions, while steady 1-to-1 support over weeks and months builds problem-solving speed, accuracy, and long-term confidence.",
  },
  {
    q: "What grade levels do you offer online math tutoring for?",
    answer:
      "We provide specialized 1-on-1 online math tutoring from Kindergarten through 12th grade — covering elementary foundations, middle school problem-solving, and high school courses including Algebra, Geometry, Trigonometry, Pre-Calculus, AP Calculus, and SAT/ACT prep.",
  },
  {
    q: "Can your tutors help middle school students transition into Pre-Algebra and Algebra?",
    answer:
      "Yes. Our tutors map each grade level to the appropriate cognitive stage and US curriculum expectations, strengthening fractions, decimals, ratios, and word problems so middle school students transition smoothly and confidently into Pre-Algebra and Algebra.",
  },
];

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function MathTutorsPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeStage, setActiveStage] = useState<StageKey>("elementary");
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
  const currentStage = STAGE_CONTENT[activeStage];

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
            className="mb-6 flex items-center gap-2 text-xs font-medium text-[#aeb8b1]"
          >
            <Link href="/" className="underline hover:text-white">
              Home
            </Link>
            <span>»</span>
            <a
              href="https://tuition-ed.com/k-12-tutoring/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white"
            >
              K-12 Tutoring
            </a>
            <span>»</span>
            <span className="text-lav">Online Math Tutor</span>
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
                  K-12 · $20–$30/HR USD
                </span>
                <span>1-to-1 Online Math Tutoring</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="mt-4 mb-5 text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[50px]"
              >
                Online Math Tutor{" "}
                <span className="block text-2xl font-bold text-[#e4eae5] sm:text-3xl lg:text-[32px] mt-2 leading-snug">
                  1-to-1 Online Math Tutoring for{" "}
                  <span className="font-serif italic font-normal text-lav">
                    Elementary, Middle, and High School Students
                  </span>
                </span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="mb-6 max-w-[650px] space-y-3 text-[15.5px] leading-relaxed text-[#c9d1cb]"
              >
                <p>
                  Tuitioned connects{" "}
                  <a
                    href="https://en.wikipedia.org/wiki/United_States"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-lav underline underline-offset-2 hover:text-white"
                  >
                    US
                  </a>{" "}
                  families with a dedicated online math tutor for personalized
                  1-to-1 live lessons. Whether your child is building number
                  sense in elementary school, tackling problem-solving in middle
                  school, or working through{" "}
                  <Link
                    href="/math/algebra"
                    className="font-semibold text-lav underline underline-offset-2 hover:text-white"
                  >
                    algebra
                  </Link>{" "}
                  and geometry in high school, our tutors deliver K-12 math
                  tutoring that maps directly to what your child is learning in
                  class.
                </p>
                <p>
                  Every session is built around your child&apos;s grade level,
                  current school topics, weak areas, and upcoming tests. Our
                  online math tutoring covers homework help, quiz and test prep,
                  concept clarity, and long-term progress — all taught live on
                  Zoom and Google Meet with interactive digital whiteboards.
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
                  <span>Connect With a Math Tutor</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a className={btnLav} href="#k12-stages">
                  Explore K-12 Stages
                </a>
              </motion.div>
            </div>

            {/* Right Cycling Pixel-Grid Math Showcase */}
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
                    alt="Online Math Tutor Live 1-to-1 Session at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Our Online Math Tutoring Services
                  </div>
                  <h2 className="mb-4 text-xl font-bold leading-snug tracking-tight">
                    100% Live 1-on-1 US K-12 Support
                  </h2>
                  <div className="mb-4 flex items-center gap-2">
                    <div className="flex -space-x-2">
                      <img
                        src="/tutors/amrit-tutor.webp"
                        alt="Amrit"
                        className="h-9 w-9 rounded-full border-2 border-line object-cover"
                      />
                      <img
                        src="/tutors/Rakshit-tutor.webp"
                        alt="Rakshit"
                        className="h-9 w-9 rounded-full border-2 border-line object-cover"
                      />
                      <img
                        src="/tutors/Dr-ALka-mishra.webp"
                        alt="Alka Mishra"
                        className="h-9 w-9 rounded-full border-2 border-line object-cover"
                      />
                    </div>
                    <span className="text-xs font-bold text-muted">
                      Top 3% of STEM Graduates · Free Trial
                    </span>
                  </div>
                  <div className="rounded-xl border-[1.5px] border-line bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink">
                    {scene.subText} · <b>EST &amp; PST</b>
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
          Live 1-to-1 Math Tutoring Built for US K-12 Families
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

      {/* Our Online Math Tutoring Services (Overview Matrix) */}
      <section className="py-16 md:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Program Overview
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                Our Online Math{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Tutoring Services
                </span>
              </h2>
            </div>
            <a
              className={btnCoral}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Connect With a Math Tutor - Free Trial</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICE_SPECS.map((spec, idx) => {
              const Icon = spec.icon;
              return (
                <motion.div
                  key={spec.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  whileHover={{ y: -4 }}
                  className={`flex flex-col rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] transition-shadow hover:shadow-[7px_7px_0_#16130f] ${spec.bg}`}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-full border border-line bg-white px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-ink">
                      {spec.label}
                    </span>
                    <Icon className="h-4 w-4 text-[#FF4422]" />
                  </div>
                  <p className="text-[14px] font-semibold leading-snug text-ink">
                    {spec.value}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Personalized Online Math Help for K-12 Students */}
      <section className="border-y-2 border-line bg-white py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-center gap-10 px-5 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-6"
          >
            <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Individual Support Built Around Real Goals
            </div>
            <h2 className="mb-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              Personalized Online Math Help for{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                K-12 Students
              </span>
            </h2>

            <div className="space-y-4 text-[15.5px] leading-relaxed text-muted">
              <p>
                Math can become difficult for different reasons. Some students
                fall behind when a topic moves too fast in school. Others
                understand the basics but struggle to apply them in homework,
                quizzes, and tests. Many simply need more one-to-one attention
                than a classroom can provide.
              </p>
              <p className="font-bold text-ink">
                That is where Tuitioned steps in.
              </p>
              <p>
                Our online math tutors give students focused, flexible,
                individual support built around real academic goals. Instead of
                generic lesson delivery, we work on the student&apos;s actual
                foundational challenges, weak areas, and academic needs.
              </p>
            </div>
          </motion.div>

          {/* Right Graph-Paper Canvas */}
          <div className="lg:col-span-6">
            <div className="bg-graph-paper relative overflow-hidden rounded-[24px] border-2 border-line p-6 shadow-[7px_7px_0_#16130f] sm:p-8">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="relative z-10 rounded-2xl border-2 border-line bg-white p-6 shadow-[4px_4px_0_#16130f]"
              >
                <div className="mb-4 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-muted">
                  <Target className="h-4 w-4 text-[#FF4422]" />
                  <span>Each lesson is designed to help students:</span>
                </div>
                <ul className="space-y-2.5 text-sm font-semibold text-ink">
                  {LESSON_GOALS.map((goal) => (
                    <li
                      key={goal.text}
                      className={`flex items-center gap-2.5 rounded-xl border border-line/20 px-3.5 py-2.5 ${goal.bg}`}
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF4422]" />
                      <span>{goal.text}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                animate={{ x: [0, 14, 4, 0], y: [0, -8, 6, 0] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                aria-hidden="true"
                className="pointer-events-none mt-5 flex items-center gap-1.5"
              >
                <MousePointer2 className="h-5 w-5 fill-[#FF4422] text-line" />
                <span className="rounded-full border-2 border-line bg-[#FF4422] px-3 py-1 text-xs font-bold text-white shadow-[2px_2px_0_#16130f]">
                  Live 1-to-1 Whiteboard Session
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Tuitioned for Online Math Tutoring */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-[740px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Expert STEM Math Tutors
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                Why Choose Tuitioned for{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Online Math Tutoring
                </span>
              </h2>
              <p className="text-[16px] leading-relaxed text-muted">
                Tuitioned has expert STEM Math tutors who combine one-to-one
                teaching, flexible scheduling, and student-focused learning
                support in one place. With our online math tutoring, students
                get:
              </p>
            </div>
            <a
              className={`${btnCoral} shrink-0`}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Claim Your Free Math Trial</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <motion.div
                key={item.text}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: (idx % 5) * 0.04 }}
                whileHover={{ y: -3 }}
                className={`flex flex-col justify-between rounded-[18px] border-2 border-line p-4 shadow-[4px_4px_0_#16130f] ${item.bg}`}
              >
                <span className="mb-3 grid h-7 w-7 place-items-center rounded-full border-[1.5px] border-line bg-white text-xs font-extrabold">
                  ✓
                </span>
                <p className="text-sm font-bold leading-snug text-ink">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border-2 border-line bg-white p-6 text-center shadow-[5px_5px_0_#16130f]">
            <p className="text-base font-bold text-ink sm:text-lg">
              Our goal is not just to help students finish assignments, but to
              help them become stronger and more independent math learners.
            </p>
          </div>
        </div>
      </section>

      {/* Math Tutoring for Every K-12 Stage */}
      <section id="k12-stages" className="border-y-2 border-line bg-lav2 py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[660px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Kindergarten to 12th Grade
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                Math Tutoring for Every{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  K-12 Stage
                </span>
              </h2>
              <p className="text-[16px] leading-relaxed text-muted">
                We provide specialized 1-on-1 online math tutoring from
                kindergarten to 12th grade, mapping each grade level to the
                appropriate cognitive stage and US curriculum expectations.
              </p>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full border-2 border-line bg-white p-1.5 shadow-[4px_4px_0_#16130f]"
              role="tablist"
              aria-label="K-12 Grade Stages"
            >
              {STAGE_TABS.map((tab) => {
                const isActive = activeStage === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStage(tab.id)}
                    className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition sm:text-sm ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="mathStagePill"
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
              key={activeStage}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className={`rounded-[24px] border-2 border-line p-7 shadow-[7px_7px_0_#16130f] sm:p-9 ${currentStage.bg}`}
            >
              <div className="flex flex-col justify-between gap-4 border-b-2 border-line/15 pb-6 md:flex-row md:items-center">
                <div>
                  <span
                    className="mb-2 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line px-3 py-1 text-xs font-extrabold text-ink"
                    style={{ backgroundColor: currentStage.pill }}
                  >
                    <GraduationCap className="h-3.5 w-3.5" />
                    {currentStage.badge}
                  </span>
                  <h3 className="text-2xl font-bold sm:text-3xl">
                    {currentStage.heading}
                  </h3>
                </div>
                <a
                  className={`${btnCoral} shrink-0`}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Claim Your Free Math Trial</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>

              <p className="mt-6 text-[15.5px] font-medium leading-relaxed text-ink">
                {currentStage.intro}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {currentStage.topics.map((topic) => (
                  <div
                    key={topic.name}
                    className="flex items-center gap-2.5 rounded-xl border-2 border-line bg-white px-4 py-3 text-sm font-bold text-ink shadow-[3px_3px_0_#16130f]"
                  >
                    <Calculator className="h-4 w-4 shrink-0 text-[#FF4422]" />
                    {topic.href ? (
                      topic.href.startsWith("/") ? (
                        <Link
                          href={topic.href}
                          className="text-blue underline underline-offset-2"
                        >
                          {topic.name}
                        </Link>
                      ) : (
                        <a
                          href={topic.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue underline underline-offset-2"
                        >
                          {topic.name}
                        </a>
                      )
                    ) : (
                      <span>{topic.name}</span>
                    )}
                  </div>
                ))}
              </div>

              <p className="mt-6 rounded-xl border border-line bg-white/85 px-4 py-3.5 text-[14.5px] leading-relaxed text-ink/90">
                {currentStage.outro}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* What Our Online Math Tutors Help With + Common Core and US School-Aligned Math Support */}
      <section className="bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          {/* What Our Online Math Tutors Help With */}
          <div className="mb-16">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-[660px]">
                <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                  Real School Challenges
                </div>
                <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                  What Our Online Math{" "}
                  <span className="font-serif italic font-normal text-[#FF4422]">
                    Tutors Help With
                  </span>
                </h2>
                <p className="text-[16px] leading-relaxed text-muted">
                  Our tutors support the real math challenges students face in
                  school. We help with:
                </p>
              </div>
              <a
                className={`${btnCoral} shrink-0`}
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Claim Your Free Math Trial</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {HELP_WITH_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.25, delay: (idx % 4) * 0.04 }}
                  className={`flex items-center gap-3 rounded-[16px] border-2 border-line p-4 shadow-[4px_4px_0_#16130f] ${item.bg}`}
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line bg-white text-xs font-extrabold text-ink">
                    ✓
                  </span>
                  <span className="text-sm font-bold text-ink">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>

            <p className="mt-6 text-[15.5px] font-medium text-muted">
              This makes our online math tutoring useful for both students who
              need extra help and students who want to stay ahead all year.
            </p>
          </div>

          {/* Common Core and US School-Aligned Math Support */}
          <div className="rounded-[26px] border-2 border-line bg-cream p-7 shadow-[7px_7px_0_#16130f] sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#BAE6FD] px-3 py-1 text-xs font-extrabold text-ink">
                  <Globe2 className="h-3.5 w-3.5" />
                  Common Core &amp; TEKS Aligned
                </span>
                <h2 className="mb-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                  Common Core and US School-Aligned{" "}
                  <span className="font-serif italic font-normal text-[#FF4422]">
                    Math Support
                  </span>
                </h2>
                <p className="mb-4 text-[15.5px] leading-relaxed text-muted">
                  Tuitioned delivers math lessons built for students learning
                  within the US school system. Our tutors support the way math
                  is taught in American classrooms and help students work
                  through the exact question types they see in school.
                </p>
                <p className="text-[15px] leading-relaxed text-ink/90">
                  This is what makes our Common Core math tutor approach
                  practical — lessons connect directly to what your child is
                  already learning in school, so tutoring reinforces classroom
                  instruction instead of running parallel to it. Families in
                  Texas get the same alignment through our TEKS math tutoring
                  track.
                </p>
              </div>

              <div className="rounded-2xl border-2 border-line bg-white p-6 shadow-[4px_4px_0_#16130f] lg:col-span-5">
                <div className="mb-3 text-xs font-extrabold uppercase tracking-wider text-muted">
                  We provide support that aligns with:
                </div>
                <ul className="space-y-2.5 text-sm font-semibold text-ink">
                  {US_STANDARDS_LIST.map((std) => (
                    <li
                      key={std}
                      className="flex items-start gap-2.5 rounded-xl bg-lav2/60 px-3.5 py-2"
                    >
                      <span className="mt-0.5 text-[#FF4422]">✓</span>
                      <span>{std}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Online Math Homework Help, Test Prep & Long-Term Progress + One Size Fits All */}
      <section className="border-y-2 border-line bg-lav2 py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-stretch gap-8 px-5 lg:grid-cols-12">
          {/* Layered Mint-Green Pixel-Grid Frame */}
          <div className="relative flex px-2 py-4 sm:px-5 sm:py-5 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              <div
                className="absolute inset-x-2 inset-y-1 rounded-3xl border-2 border-line/20"
                style={{
                  backgroundColor: "#d1fae5",
                  backgroundImage:
                    "linear-gradient(to right, rgba(16,185,129,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.22) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              />
              <div className="absolute -top-1 left-10 h-6 w-14 border border-line/20 bg-[#A3FF66]" />
              <div className="absolute -bottom-1 right-10 h-6 w-16 border border-line/20 bg-[#A3FF66]" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="relative z-10 flex w-full flex-col justify-between rounded-[22px] border-2 border-line bg-white p-7 shadow-[6px_6px_0_#16130f]"
            >
              <div>
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink">
                  <ShieldCheck className="h-4 w-4" />
                  Short-Term Catch-Up or Year-Round Consistency
                </span>
                <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                  Online Math Homework Help, Test Prep, and Long-Term Progress
                </h2>
                <p className="mb-5 text-[15px] leading-relaxed text-muted">
                  Some families come to us because their child is struggling in
                  one topic. Others want ongoing support to keep grades
                  consistent all year. Our tutors support students with:
                </p>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {SUPPORT_MODEL_ITEMS.map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-line bg-cream px-3.5 py-2.5 text-xs font-bold text-ink"
                    >
                      ✔ {item}
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-[14.5px] leading-relaxed text-muted">
                  This flexibility lets families choose the support model that
                  fits their child best — short-term catch-up or year-round
                  consistency.
                </p>
              </div>

              <div className="mt-6">
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Claim Your Free Math Trial</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* A Better Fit Than One Size Fits All Learning */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.08 }}
            className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-[#FEF08A] p-7 shadow-[6px_6px_0_#16130f] lg:col-span-5"
          >
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold">
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
                Personalized Pace
              </span>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight">
                A Better Fit Than{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  One Size Fits All
                </span>{" "}
                Learning
              </h2>
              <p className="mb-4 text-[15px] leading-relaxed text-ink/85">
                Not every child learns math the same way. Some need slower
                explanations. Some need more practice. Some need a tutor who can
                explain one concept in three different ways until it finally
                clicks.
              </p>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-wider text-ink/80">
                With Tuitioned, your child gets:
              </p>
              <ul className="mb-6 space-y-2 text-sm font-semibold text-ink">
                {ONE_TO_ONE_BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4422]" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              className={`${btnCoral} w-full`}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Connect With a Math Tutor</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* How Our Online Math Tutoring Works */}
      <section className="bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-[700px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                4 Simple Steps to Start
              </div>
              <h2 className="mb-2 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
                How Our Online Math{" "}
                <span className="font-serif italic font-normal">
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
              <span>Start Your Free Trial</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((item, idx) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className={`group flex flex-col rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] transition-shadow hover:shadow-[7px_7px_0_#16130f] ${item.bg}`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-line bg-white text-xs font-extrabold shadow-[2px_2px_0_#16130f]">
                    {item.num}
                  </span>
                  <span className="rounded-full border-[1.5px] border-line bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase">
                    Step {item.num}
                  </span>
                </div>
                <h3 className="mb-2 text-lg font-bold leading-snug">
                  {item.title}
                </h3>
                <p className="mb-4 text-[14px] leading-relaxed text-muted">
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

      {/* Built for Busy US Families + Why Students Improve With One-to-One Math Tutoring */}
      <section className="border-t-2 border-line py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 gap-8 px-5 lg:grid-cols-2">
          {/* Built for Busy US Families */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-white p-7 shadow-[6px_6px_0_#16130f] sm:p-8"
          >
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#BAE6FD] px-3 py-1 text-xs font-extrabold text-ink">
                <Calendar className="h-3.5 w-3.5" />
                EST &amp; PST Family Routines
              </span>
              <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                Built for Busy{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  US Families
                </span>
              </h2>
              <p className="mb-5 text-[15.5px] leading-relaxed text-muted">
                Families often need tutoring that fits around school,
                activities, and home schedules. Tuitioned offers flexible online
                math tutoring so students can learn in a way that fits real
                family routines.
              </p>

              <div className="mb-3 text-xs font-extrabold uppercase tracking-wider text-muted">
                Students can attend tutoring sessions:
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SCHEDULE_SLOTS.map((slot) => (
                  <div
                    key={slot.label}
                    className={`rounded-xl border-2 border-line px-4 py-3 text-sm font-bold text-ink shadow-[3px_3px_0_#16130f] ${slot.bg}`}
                  >
                    ✓ {slot.label}
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 text-[14.5px] font-medium text-muted">
              This makes it easier for families to get consistent academic
              support without adding unnecessary stress.
            </p>
          </motion.div>

          {/* Why Students Improve With One-to-One Math Tutoring */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.08 }}
            className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-[#A3FF66]/35 p-7 shadow-[6px_6px_0_#16130f] sm:p-8"
          >
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                <TrendingUp className="h-3.5 w-3.5 text-[#FF4422]" />
                Right Support at the Right Time
              </span>
              <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                Why Students Improve With{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  One-to-One
                </span>{" "}
                Math Tutoring
              </h2>
              <p className="mb-5 text-[15.5px] leading-relaxed text-ink/85">
                Improvement in math is rarely about working harder. It is about
                getting the right kind of support at the right time. Students
                tend to improve when they have:
              </p>

              <ul className="space-y-2.5">
                {IMPROVEMENT_PILLARS.map((pillar) => (
                  <li
                    key={pillar}
                    className="flex items-start gap-2.5 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-bold text-ink shadow-[2px_2px_0_#16130f]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4422]" />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-6 text-[14.5px] font-bold text-ink">
              That is exactly what our online tutoring is designed to provide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blue Graph-Paper Collaborative Document Closing CTA */}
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
                Online Math Trial
              </div>
              <span className="hidden rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[10px] font-extrabold sm:inline-block">
                $20–$30/hr USD
              </span>
            </div>

            <div className="relative px-6 py-10 text-center sm:px-12 sm:py-12">
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
                Limited Time Offer · Enjoy a free trial of an exclusive Math
                class
              </span>

              <h2 className="mx-auto max-w-[700px] text-2xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl">
                Connect Your Child With the{" "}
                <span className="inline-block bg-[#FF4422] px-2.5 py-0.5 text-white">
                  Right Math Tutor
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-[620px] text-[15.5px] leading-relaxed text-muted">
                <a
                  href="https://tuition-ed.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue underline underline-offset-2"
                >
                  Tuitioned
                </a>{" "}
                connects US students with one-to-one online math tutors who
                match their grade level, learning pace, and academic needs.
                Whether your child needs help with homework, class topics, or
                test preparation, we provide personalized math tutors who help
                them build confidence and improve steadily.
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
                <Link className={btnLav} href="/">
                  Back to Home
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
            {MATH_FAQS.map((faq, index) => {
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
                          {faq.answer}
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
                  <Link
                    href="/math/algebra-1"
                    className="underline hover:text-white"
                  >
                    Online Algebra 1 Tutors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/math/algebra-2"
                    className="underline hover:text-white"
                  >
                    Online Algebra 2 Tutors
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 font-bold text-white">
                International Tutors
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/online-tutors-from-india-to-usa"
                    className="underline hover:text-white"
                  >
                    Tutors From India To USA
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-tutors-from-india-to-uk"
                    className="underline hover:text-white"
                  >
                    Tutors From India To UK
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-math-tutors-from-india-to-uae"
                    className="underline hover:text-white"
                  >
                    Indian Math Tutors UAE
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-tutors-from-india-to-australia"
                    className="underline hover:text-white"
                  >
                    Indian Tutors in Australia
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
