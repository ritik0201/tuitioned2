"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckSquare,
  Clock,
  Compass,
  CreditCard,
  FileCheck2,
  FileText,
  GraduationCap,
  HeartHandshake,
  Laptop,
  LineChart,
  MessageCircle,
  Mic,
  MousePointer2,
  PenTool,
  ShieldCheck,
  Sparkles,
  Target,
  Volume2,
  Zap,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "ielts-blue",
    gridBg: "#BAE6FD",
    pillText: "IELTS Band 8.5+ & TOEFL 115+",
    subText: "Listening · Reading · Writing · AI-Powered Speaking",
    cursorText: "Full-Length Mock Exams",
    cursorBg: "#1f4fff",
  },
  {
    id: "ielts-gold",
    gridBg: "#FEF08A",
    pillText: "Instant Scoring & Review",
    subText: "Personalized feedback & adaptive practice plans",
    cursorText: "100+ Hrs Expert Tutors",
    cursorBg: "#FF4422",
  },
  {
    id: "ielts-lav",
    gridBg: "#d9c9ff",
    pillText: "1-on-1 Live Coaching",
    subText: "Tailored IELTS Academic/GT & TOEFL iBT preparation",
    cursorText: "Free Trial Class",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "ENGLISH (IELTS & TOEFL) WITH TUITIONED",
  "LISTENING · READING · WRITING · SPEAKING",
  "FULL-LENGTH MOCK EXAMS & INSTANT SCORING",
  "AI-POWERED SPEECH PRONUNCIATION FEEDBACK",
  "100+ HOURS QUALIFIED EXAM TUTORS",
  "CLAIM YOUR FREE IELTS & TOEFL TRIAL",
];

const WELCOME_PILLARS = [
  {
    title: "Welcome to Tuitioned",
    desc: "Your personalized gateway to achieving success in IELTS and TOEFL — benchmarks trusted by universities, immigration departments, and employers worldwide.",
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
  {
    title: "Our Goal",
    desc: "Equip you with the knowledge, skills, and confidence for your target scores through interactive lessons, full-length practice tests, and personalized tutor feedback.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    title: "Learn English IELTS & TOEFL",
    desc: "You’re not just preparing for an exam; you’re embarking on a structured pathway to academic and professional success with dedicated support at every step.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    title: "Join the Tuitioned Family",
    desc: "Transform the way you prepare for TOEFL and IELTS with Tuitioned! Our online tutors are ready to guide you on your journey and unlock your potential.",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
] as const;

const EXAM_SECTIONS = [
  {
    id: "listening",
    code: "a) Listening",
    title: "Listening Mastery",
    desc: "Assesses your ability to understand spoken English in diverse academic and everyday contexts. Tuitioned provides access to a wide range of audio materials to practice across real-world scenarios.",
    icon: Volume2,
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
  {
    id: "reading",
    code: "b) Reading",
    title: "Reading Comprehension",
    desc: "Tests your ability to interpret and analyze written English. Our platform features a vast library of reading materials covering diverse topics and text types to sharpen comprehension speed and accuracy.",
    icon: BookOpen,
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    id: "writing",
    code: "c) Writing",
    title: "Academic & Task Writing",
    desc: "Evaluates your ability to write clearly in academic or professional contexts. Practice with structured writing prompts and receive detailed line-by-line tutor feedback to boost coherence and score.",
    icon: PenTool,
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    id: "speaking",
    code: "d) Speaking",
    title: "AI-Powered Speaking Practice",
    desc: "Assesses spoken English fluency and clarity. Practice speaking using Tuitioned’s AI-powered speech recognition technology for instant feedback on pronunciation, fluency, and pacing alongside live tutor coaching.",
    icon: Mic,
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
] as const;

const PRACTICE_TEST_FEATURES = [
  {
    code: "a) Full-Length Practice Tests",
    desc: "A complete series of IELTS and TOEFL practice tests mirroring the actual exam experience — adhering to official time limits across all four sections.",
    icon: Clock,
  },
  {
    code: "b) Instant Scoring with Tuitioned",
    desc: "Receive an instant score report immediately after completing each test so you can track progress over time and pinpoint priority study areas.",
    icon: Zap,
  },
  {
    code: "c) Detailed Explanations",
    desc: "Every question includes detailed explanations clarifying why an answer is correct or incorrect, deepening your grasp of exam patterns.",
    icon: FileCheck2,
  },
  {
    code: "d) Review & Feedback Sessions",
    desc: "Exclusive 1-on-1 post-test review sessions where experienced tutors analyze your performance, strengths, and exact action plan.",
    icon: Target,
  },
] as const;

const TUITIONED_ADVANTAGE = [
  {
    code: "a) Individual Feedback",
    desc: "After every practice test, experienced tutors deliver a detailed breakdown of your answers — highlighting strengths and pinpointing weak areas.",
    icon: CheckSquare,
  },
  {
    code: "b) Personalized Study Plan",
    desc: "Built around your diagnostic results and target score, mapping the exact topics and curated platform resources to focus on next.",
    icon: Compass,
  },
  {
    code: "c) Progress Tracking",
    desc: "Track how your section and overall scores improve across practice tests in real time as you approach your target band.",
    icon: LineChart,
  },
  {
    code: "d) Adaptive Learning Resources",
    desc: "Struggling with a specific question type? Our adaptive platform surfaces targeted extra drills and resources to master it faster.",
    icon: Sparkles,
  },
  {
    code: "e) Advanced Interactive Tools",
    desc: "Collaborate over digital whiteboards, screen sharing, and live chat so complex writing and speaking drills feel natural and interactive.",
    icon: Laptop,
  },
  {
    code: "f) Private Online Sessions",
    desc: "Learn in a secure, distraction-free 1-on-1 environment where you can ask questions freely and get instant feedback from IELTS & TOEFL specialists.",
    icon: ShieldCheck,
  },
] as const;

const FINAL_PREP_CARDS = [
  {
    code: "a) Comprehensive Review Materials",
    desc: "High-yield revision guides covering every core IELTS and TOEFL topic to consolidate your preparation cleanly.",
  },
  {
    code: "b) Full-Length Mock Exams",
    desc: "Realistic mock exams simulating test-day conditions so you walk in familiar with stamina, pacing, and interface flow.",
  },
  {
    code: "c) Exam Tips & Strategies",
    desc: "Practical tutor strategies on time management, avoiding trap distractors, and staying calm under test pressure.",
  },
  {
    code: "d) Dedicated Tutor Support",
    desc: "Even in your final countdown week, tutors remain available to answer last-minute doubts and polish weak sections.",
  },
] as const;

const PRICING_OPTIONS = [
  {
    title: "Individual Courses",
    desc: "Enroll in our Beginner, Intermediate, or Advanced IELTS & TOEFL preparation tiers individually — inclusive of all learning materials, live classes, and assessments.",
  },
  {
    title: "Course Bundles",
    desc: "Committed to reaching your target score? Bundle two or more levels or exam modules together at a discounted rate.",
  },
  {
    title: "Trial Lessons",
    desc: "Experience our teaching methodology, AI speaking feedback, and live 1-on-1 coaching before committing to a full program.",
  },
  {
    title: "Discount Packages",
    desc: "Special discount packages available for students, seniors, and group learners preparing together with friends or classmates.",
  },
  {
    title: "Payment Methods",
    desc: "Secure, hassle-free checkout supporting credit/debit cards, bank transfers, and digital wallets across global currencies.",
  },
] as const;

type StoryFilter = "all" | "ielts" | "toefl";

const SUCCESS_STORIES = [
  {
    exam: "ielts",
    badge: "IELTS · Band 8.5 Overall",
    name: "Ravi Kumar",
    location: "India",
    quote:
      "Tuitioned has been a game-changer for my IELTS preparation. The personalized study plan and detailed feedback from the tutors helped me identify my weak areas and improve them. I scored an overall band of 8.5 in my first attempt.",
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
  {
    exam: "ielts",
    badge: "IELTS · Band 9 in Reading",
    name: "Maria Gonzalez",
    location: "Spain",
    quote:
      "Preparing for IELTS was a daunting task until I found Tuitioned. The platform’s comprehensive resources, coupled with the tutors’ expertise, made my preparation smooth and enjoyable. I achieved a band score of 9 in Reading, which was my weakest.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    exam: "toefl",
    badge: "TOEFL · 115 Score",
    name: "Chen Li",
    location: "China",
    quote:
      "Tuitioned’s TOEFL preparation course was instrumental in helping me achieve a high score. The practice tests were incredibly helpful, and the instant feedback on speaking and writing was invaluable. I scored 115 on my TOEFL.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    exam: "toefl",
    badge: "TOEFL · 28 in Listening",
    name: "Sophie Martin",
    location: "France",
    quote:
      "I was struggling with the listening section of the TOEFL until I started using Tuitioned. The wide range of audio materials and detailed explanations helped me improve significantly. I scored 28 in the listening section!",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function IeltsToeflPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeSkill, setActiveSkill] = useState<string>("listening");
  const [storyFilter, setStoryFilter] = useState<StoryFilter>("all");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  const scene = HERO_SCENES[sceneIdx];
  const visibleStories =
    storyFilter === "all"
      ? SUCCESS_STORIES
      : SUCCESS_STORIES.filter((s) => s.exam === storyFilter);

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
            <span className="text-[#FEF08A]">English (IELTS &amp; TOEFL)</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>Enjoy a free trial on exclusive IELTS &amp; TOEFL courses</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[48px]">
                Tuitioned: Personalized Online{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  IELTS &amp; TOEFL
                </span>{" "}
                Success
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Your dedicated online gateway to high IELTS bands and TOEFL iBT
                scores. Prepare across Listening, Reading, Writing, and
                AI-supported Speaking with interactive lessons, full-length mock
                exams, instant scoring, and personalized tutor feedback.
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
                <a href="#exam-structure" className={btnLav}>
                  Decode Exam Structure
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
                    src="/illustrations/ielts-toefl.svg"
                    alt="Online IELTS and TOEFL Exam Coaching at Tuitioned"
                    className="block h-full w-full object-cover"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    English Proficiency Mastery
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <p className="text-xs leading-relaxed text-muted">
                    Trusted benchmarks for university admissions, skilled
                    immigration, and global employment.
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

      {/* Welcome & Goal */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Welcome to Tuitioned
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                Built for{" "}
                <span className="font-serif italic font-normal text-blue">
                  Target Score
                </span>{" "}
                Breakthroughs
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-muted">
                Transform how you prepare for IELTS and TOEFL with structured
                1-on-1 guidance, adaptive drills, and realistic practice tests.
              </p>
            </div>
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

      {/* Decoding the IELTS and TOEFL Exam Structure */}
      <section
        id="exam-structure"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 max-w-[780px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              4 Core Exam Modules + Techniques
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Decoding the{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                IELTS &amp; TOEFL
              </span>{" "}
              Exam Structure
            </h2>
            <p className="mt-2.5 text-[15px] text-muted">
              Both exams test four essential sections — plus we train you on
              question-type mastery, time management, and overcoming test
              anxiety.
            </p>
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            {EXAM_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActiveSkill(sec.id)}
                className={`cursor-pointer rounded-full border-2 border-line px-4 py-1.5 text-xs font-extrabold transition ${
                  activeSkill === sec.id
                    ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                    : "bg-white text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                }`}
              >
                {sec.code}
              </button>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {EXAM_SECTIONS.map((sec) => {
              const Icon = sec.icon;
              const isSelected = activeSkill === sec.id;
              return (
                <div
                  key={sec.id}
                  onClick={() => setActiveSkill(sec.id)}
                  className={`cursor-pointer rounded-[20px] border-2 border-line ${sec.bg} p-6 transition ${
                    isSelected
                      ? "-translate-y-0.5 shadow-[7px_7px_0_#16130f]"
                      : "opacity-90 shadow-[4px_4px_0_#16130f]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`inline-block rounded-full border border-line ${sec.pill} px-3 py-0.5 text-xs font-extrabold text-ink`}
                    >
                      {sec.code}
                    </span>
                    <div className="grid h-10 w-10 place-items-center rounded-xl border-2 border-line bg-white shadow-[2px_2px_0_#16130f]">
                      <Icon className="h-5 w-5 text-ink" />
                    </div>
                  </div>
                  <h3 className="mt-3 text-xl font-extrabold text-ink">
                    {sec.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {sec.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Vocabulary & Grammar Mastery */}
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]">
              <span className="inline-block rounded-full border border-line bg-[#BAE6FD] px-3 py-0.5 text-xs font-extrabold text-ink">
                a) Vocabulary Mastery
              </span>
              <h3 className="mt-3 text-xl font-extrabold text-ink">
                High-Frequency Academic &amp; Topic Vocabulary
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Build topic-specific vocabulary (environment, education,
                technology, and more), idiomatic expressions, and phrasal verbs
                with interactive exercises focused on natural usage in context.
              </p>
            </div>
            <div className="rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f]">
              <span className="inline-block rounded-full border border-line bg-gold px-3 py-0.5 text-xs font-extrabold text-ink">
                b) Grammar Mastery
              </span>
              <h3 className="mt-3 text-xl font-extrabold text-ink">
                Real-Time Grammar &amp; Structure Training
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Detailed lessons on tenses, modal verbs, conditionals, passive
                voice, and reported speech — paired with instant-feedback
                grammar exercises so you apply structures accurately under exam
                pressure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Tests & Exam Readiness */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-[700px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Your Key to Exam Readiness
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                IELTS &amp; TOEFL{" "}
                <span className="font-serif italic font-normal text-blue">
                  Practice Tests
                </span>
              </h2>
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

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRACTICE_TEST_FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.code}
                  className="rounded-[18px] border-2 border-line bg-cream p-5 shadow-[5px_5px_0_#16130f]"
                >
                  <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl border-2 border-line bg-white shadow-[2px_2px_0_#16130f]">
                    <Icon className="h-5 w-5 text-blue" />
                  </div>
                  <h3 className="text-base font-extrabold text-ink">
                    {item.code}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* The Tuitioned Advantage + Tutor Profiles + Final Review */}
      <section className="border-b-2 border-line bg-lav2/65 py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[760px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Personalized Feedback &amp; Improvement
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              The{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Tuitioned Advantage
              </span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TUITIONED_ADVANTAGE.map((adv) => {
              const Icon = adv.icon;
              return (
                <div
                  key={adv.code}
                  className="rounded-[18px] border-2 border-line bg-white p-5 shadow-[4px_4px_0_#16130f]"
                >
                  <div className="mb-2.5 flex items-center gap-2.5">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-[#FFF4CC]">
                      <Icon className="h-4 w-4 text-ink" />
                    </div>
                    <h3 className="text-sm font-extrabold text-ink">
                      {adv.code}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-muted">
                    {adv.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Tutors + Final Countdown Review */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[22px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[6px_6px_0_#16130f] lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-blue" />
                IELTS &amp; TOEFL Tutors
              </span>
              <h3 className="mt-3 text-2xl font-extrabold text-ink">
                100+ Hours Qualified Exam Mentors
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Academically qualified tutors with advanced degrees and over
                100+ hours of tutoring experience, rigorously selected for subject
                expertise and personalized coaching skill.
              </p>
              <Link href="/tutors" className={`${btnLav} mt-5 text-sm`}>
                <span>Browse Tutor Directory</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-[22px] border-2 border-line bg-white p-6 shadow-[6px_6px_0_#16130f] lg:col-span-7">
              <div className="mb-4">
                <span className="inline-block rounded-full border border-line bg-[#A3FF66] px-3 py-0.5 text-xs font-extrabold text-ink">
                  Final Review &amp; Exam Tips
                </span>
                <h3 className="mt-2 text-xl font-extrabold text-ink">
                  Your Companion Before Exam Day
                </h3>
              </div>
              <div className="grid gap-3.5 sm:grid-cols-2">
                {FINAL_PREP_CARDS.map((card) => (
                  <div
                    key={card.code}
                    className="rounded-xl border-2 border-line bg-cream p-3.5"
                  >
                    <div className="text-xs font-extrabold text-ink">
                      {card.code}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {card.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Verified Score Breakthroughs
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                IELTS &amp; TOEFL{" "}
                <span className="font-serif italic font-normal text-blue">
                  Success Stories
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: "All Stories (4)" },
                  { id: "ielts", label: "IELTS (2)" },
                  { id: "toefl", label: "TOEFL (2)" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStoryFilter(tab.id)}
                  className={`cursor-pointer rounded-full border-2 border-line px-3.5 py-1.5 text-xs font-extrabold transition ${
                    storyFilter === tab.id
                      ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                      : "bg-cream text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {visibleStories.map((story) => (
              <div
                key={story.name}
                className={`rounded-[20px] border-2 border-line ${story.bg} p-6 shadow-[5px_5px_0_#16130f]`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full border border-line ${story.pill} px-3 py-0.5 text-xs font-extrabold text-ink`}
                  >
                    {story.badge}
                  </span>
                  <Award className="h-5 w-5 text-ink" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink/90">
                  “{story.quote}”
                </p>
                <div className="mt-4 border-t border-black/10 pt-3 text-xs font-extrabold text-ink">
                  {story.name}{" "}
                  <span className="font-semibold text-muted">
                    — from {story.location}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing + 3 Steps */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[740px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Flexible Plans &amp; Packages
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Pricing &amp; Packages for{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                English (IELTS &amp; TOEFL)
              </span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PRICING_OPTIONS.map((pkg) => (
              <div
                key={pkg.title}
                className="rounded-[18px] border-2 border-line bg-white p-5 shadow-[4px_4px_0_#16130f]"
              >
                <CreditCard className="mb-2.5 h-5 w-5 text-blue" />
                <h3 className="text-base font-extrabold text-ink">
                  {pkg.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {pkg.desc}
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
                desc: "Get a complete overview of our IELTS and TOEFL curriculum before starting.",
                icon: FileText,
                bg: "bg-white",
              },
              {
                step: "Step 02",
                title: "Book a Free Trial",
                desc: "Meet our tutors live, experience AI speaking practice, and explore our test tools.",
                icon: Calendar,
                bg: "bg-lav2",
              },
              {
                step: "Step 03",
                title: "Join Us Now",
                desc: "Dive into structured IELTS or TOEFL prep with weekly score tracking toward test day.",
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

      {/* Closing CTA */}
      <section className="bg-graph-paper-blue py-16">
        <div className="mx-auto w-full max-w-[840px] px-5 text-center">
          <div className="rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
              <MessageCircle className="h-3.5 w-3.5 text-[#FF4422]" />
              Beginner · High School · College · Professionals
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Start Your{" "}
              <span className="font-serif italic font-normal text-blue">
                IELTS &amp; TOEFL
              </span>{" "}
              Journey Today
            </h2>
            <p className="mx-auto mt-3 max-w-[580px] text-[15px] text-muted">
              Whether you’re aiming for top university admissions, immigration
              benchmarks, or career growth — transform the way you prepare with
              Tuitioned’s experienced English tutors.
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
                Personalized online IELTS &amp; TOEFL coaching, full-length mock
                exams, and 1-on-1 feedback across 10+ countries.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Languages</h4>
              <ul className="space-y-2 text-xs">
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
