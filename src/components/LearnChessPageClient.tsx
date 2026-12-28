"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Brain,
  Compass,
  CreditCard,
  Crown,
  FileText,
  Globe,
  GraduationCap,
  Headphones,
  Laptop,
  MessageCircle,
  MousePointer2,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "chess-lime",
    gridBg: "#A3FF66",
    pillText: "Beginner to Tournament Pro",
    subText: "Board Basics, Openings, Pawn Structure, Endgames & Tactics",
    cursorText: "Free Chess Trial",
    cursorBg: "#FF4422",
  },
  {
    id: "chess-gold",
    gridBg: "#FEF08A",
    pillText: "Cognitive & Strategic Growth",
    subText: "Boost memory, concentration, logic & critical thinking",
    cursorText: "Meet-and-Greet Tutors",
    cursorBg: "#1f4fff",
  },
  {
    id: "chess-lav",
    gridBg: "#d9c9ff",
    pillText: "Customizable 1-on-1 Plans",
    subText: "Flexible packages with professional chess players & coaches",
    cursorText: "Live Online Boards",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "MASTER CHESS WITH EXPERT ONLINE TUTORING",
  "BEGINNER · INTERMEDIATE · ADVANCED TOURNAMENT PREP",
  "OPENINGS · PAWN STRUCTURE · TACTICS · ENDGAMES",
  "PROFESSIONAL CHESS PLAYERS & COACHES",
  "FREE TRIAL CLASSES & MEET-AND-GREET SESSIONS",
  "CHECKMATE YOUR CHESS GOALS WITH TUITIONED",
];

const CHESS_LEVELS = [
  {
    id: "beginner",
    title: "Beginner Level",
    pkg: "Beginner Package",
    badge: "Foundations & Checkmate Patterns",
    lessonPlan:
      "Introduction to the chessboard, understanding the movements of the pieces, and essential basic checkmate patterns.",
    outcome:
      "Build board confidence, rule fluency, and cognitive concentration in fun 1-on-1 interactive lessons.",
    pkgDesc:
      "Ideal for learners new to Chess — covering the fundamentals cleanly step by step.",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
  {
    id: "intermediate",
    title: "Intermediate Level",
    pkg: "Intermediate Package",
    badge: "Openings, Pawn Structure & Endgames",
    lessonPlan:
      "Introduction to basic openings, understanding pawn structure, tactical patterns, and core endgame techniques.",
    outcome:
      "Think multiple moves ahead with clear opening development and disciplined middlegame planning.",
    pkgDesc:
      "Designed for players familiar with rules who want stronger strategic understanding.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    id: "advanced",
    title: "Advanced Level",
    pkg: "Advanced Package",
    badge: "Strategy & Tournament Readiness",
    lessonPlan:
      "Deep positional strategies, complex endgames, game calculation, and tournament preparation.",
    outcome:
      "Sharpen tournament resilience, complex endgame precision, and competitive rating performance.",
    pkgDesc:
      "Perfect for aspiring tournament competitors seeking structured in-depth coaching.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    num: "01",
    title: "Sign Up",
    desc: "Create your account on Tuitioned in minutes — quick and straightforward.",
  },
  {
    num: "02",
    title: "Choose Your Package",
    desc: "Browse Beginner, Intermediate, Advanced, or customizable hourly/package plans.",
  },
  {
    num: "03",
    title: "Schedule Your Sessions",
    desc: "Pick lesson slots aligned smoothly with your weekly school or work calendar.",
  },
  {
    num: "04",
    title: "Meet Your Tutor",
    desc: "Attend a friendly meet-and-greet session to connect and set shared chess goals.",
  },
  {
    num: "05",
    title: "Start Learning",
    desc: "Begin interactive live Chess lessons over interactive boards and enjoy every move.",
  },
] as const;

const CHESS_FAQS = [
  {
    q: "What levels of Chess do you teach?",
    a: "We teach all levels — Beginner (board basics, piece movements, checkmate patterns), Intermediate (openings, pawn structure, basic endgames), and Advanced (complex strategies, advanced endgames, and tournament preparation).",
  },
  {
    q: "How are the classes conducted?",
    a: "Classes are conducted live 1-on-1 online using interactive chess boards, screen sharing, and real-time voice/video coaching on our user-friendly classroom platform.",
  },
  {
    q: "What is the duration of each session?",
    a: "Session duration and cadence adapt smoothly to age and learning goals under customizable weekly schedules — confirm your ideal lesson length during trial booking.",
  },
  {
    q: "Can I choose my tutor?",
    a: "Yes. We even offer a meet-and-greet session with your matched chess coach so you can ask questions and confirm the right teaching fit.",
  },
  {
    q: "What are the payment methods?",
    a: "We accept major payment methods including credit cards, debit cards, bank transfers, and digital wallets through a straightforward checkout flow.",
  },
  {
    q: "Are there any hidden charges?",
    a: "No hidden charges. Hourly rates and package rates are listed transparently before you enroll.",
  },
  {
    q: "What is the refund policy?",
    a: "Refund requests follow Tuitioned’s transparent Refund Policy (available on our Refund Policy page), and free trial sessions let you evaluate our methodology first at zero cost.",
  },
  {
    q: "What if I face technical issues during a session?",
    a: "Our dedicated customer support team is available via email and phone to diagnose and resolve technical glitches promptly so learning continues smoothly.",
  },
  {
    q: "What are the system requirements for the online sessions?",
    a: "All you need is a stable internet connection, a computer or tablet, and a quiet space to focus on the board.",
  },
  {
    q: "How can I contact customer support?",
    a: "Reach our support team anytime via email, phone, or our online Contact Us form for questions about curriculum, tutors, scheduling, or pricing.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function LearnChessPageClient() {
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
            <span className="text-[#FEF08A]">Chess</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>Enjoy a free trial on an exclusive Chess course</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[50px]">
                Tuitioned: Master{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Chess
                </span>{" "}
                with Expert Online Tutoring
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Chess is more than a game — it builds memory, sharper focus,
                strategic foresight, and logical decision-making. Train 1-on-1
                with experienced Chess coaches from Beginner rules through
                tournament preparation.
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
                <a href="#chess-curriculum" className={btnLav}>
                  Explore Chess Levels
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
                <div className="relative flex h-48 items-center justify-center border-b-2 border-line bg-white p-5">
                  <img
                    src="/enrichment/chess.svg"
                    alt="Online Chess Tutoring at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Learn Chess With Tuitioned
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <p className="text-xs leading-relaxed text-muted">
                    Personalized 1-on-1 instruction with free trial classes and
                    coach meet-and-greets.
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

      {/* Welcome, Cognitive Development, About & Why Choose Us */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-ink">
                <Brain className="h-4 w-4 text-[#FF4422]" />
                <span>Importance in Cognitive Development</span>
              </div>
              <h2 className="text-2xl font-extrabold text-ink">
                Memory, Concentration &amp; Logical Strategy
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Chess strengthens memory, sustained focus, pattern recognition,
                and critical decision-making — making learning enjoyable and
                beneficial at any age or skill level.
              </p>
            </div>
            <div className="rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-ink">
                <Crown className="h-4 w-4 text-blue" />
                <span>Our Chess Program &amp; Free Trials</span>
              </div>
              <h2 className="text-2xl font-extrabold text-ink">
                Try Our Teaching Methodology Firsthand
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Individualized learning plans, interactive live sessions, and
                no-cost free trial classes let you experience our coaching
                style before committing.
              </p>
              <a
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnCoral} mt-5 text-sm`}
              >
                <span>Claim Your Free Trial</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* 5 Why Choose Tuitioned / About Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                title: "Our Mission & Vision",
                desc: "Make Chess accessible, enjoyable, and empowering for learners of every age worldwide.",
                icon: Compass,
              },
              {
                title: "Professional Tutors",
                desc: "Accomplished Chess coaches combining competitive game depth with engaging pedagogy.",
                icon: GraduationCap,
              },
              {
                title: "Benefits of Online Chess",
                desc: "Flexible scheduling, focused 1-on-1 attention, and interactive digital analysis boards.",
                icon: Laptop,
              },
              {
                title: "Why Tuitioned Stands Out",
                desc: "Structured yet adaptable curriculum paired with free trial classes from day one.",
                icon: Sparkles,
              },
              {
                title: "Quality Commitment",
                desc: "Continuous tutor training and updated lesson plans to checkmate your learning goals.",
                icon: ShieldCheck,
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-2xl border-2 border-line bg-cream p-4 shadow-[4px_4px_0_#16130f]"
                >
                  <div className="mb-2.5 grid h-9 w-9 place-items-center rounded-lg border border-line bg-white">
                    <Icon className="h-4 w-4 text-ink" />
                  </div>
                  <h3 className="text-sm font-extrabold text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Chess Curriculum, Sample Lesson Plans & Packages */}
      <section
        id="chess-curriculum"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[700px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Curriculum, Sample Lesson Plans &amp; Packages
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                Our Chess Program &amp;{" "}
                <span className="font-serif italic font-normal text-blue">
                  Skill Levels
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CHESS_LEVELS.map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setActiveLevel(lvl.id)}
                  className={`cursor-pointer rounded-full border-2 border-line px-4 py-1.5 text-xs font-extrabold transition ${
                    activeLevel === lvl.id
                      ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                      : "bg-white text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                  }`}
                >
                  {lvl.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {CHESS_LEVELS.map((lvl) => {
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
                  <span
                    className={`inline-block rounded-full border border-line ${lvl.pill} px-3 py-0.5 text-[11px] font-extrabold text-ink`}
                  >
                    {lvl.badge}
                  </span>
                  <h3 className="mt-3 text-xl font-extrabold text-ink">
                    {lvl.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink/85">
                    <strong>Lesson Plan:</strong> {lvl.lessonPlan}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    <strong>Outcome:</strong> {lvl.outcome}
                  </p>
                  <div className="mt-4 rounded-xl border border-line bg-white px-3.5 py-2.5 text-xs">
                    <span className="font-extrabold text-blue">
                      {lvl.pkg}:
                    </span>{" "}
                    <span className="text-muted">{lvl.pkgDesc}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Tutors + Pricing Overview */}
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]">
              <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue">
                <Trophy className="h-4 w-4" />
                <span>Meet Our Tutors · Meet-and-Greet Included</span>
              </div>
              <h3 className="text-xl font-extrabold text-ink">
                Professional Chess Players &amp; Educators
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Every coach is selected for deep chess mastery and patient,
                adaptive teaching — complete with a meet-and-greet session to
                confirm personality and style fit before starting.
              </p>
              <Link href="/tutors" className={`${btnLav} mt-4 text-xs`}>
                Browse Tutor Directory →
              </Link>
            </div>

            <div className="rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f]">
              <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FF4422]">
                <CreditCard className="h-4 w-4" />
                <span>Transparent Pricing &amp; Custom Plans</span>
              </div>
              <h3 className="text-xl font-extrabold text-ink">
                Hourly &amp; Multi-Session Package Rates
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Clear, competitive pricing across hourly rates, Beginner /
                Intermediate / Advanced packages, or customizable session counts
                and schedules matched to your budget.
              </p>
              <a
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnCoral} mt-4 text-xs`}
              >
                <span>Claim Your Free Trial</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works (5 Steps) + Support */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-9 max-w-[720px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Step-by-Step Guide on How to Start
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              How It{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Works
              </span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-[18px] border-2 border-line bg-cream p-5 shadow-[4px_4px_0_#16130f]"
              >
                <span className="inline-block rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
                  Step {step.num}
                </span>
                <h3 className="mt-3 text-base font-extrabold text-ink">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Tech Requirements + Customer Support + Download Syllabus */}
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="rounded-[18px] border-2 border-line bg-[#BAE6FD]/45 p-5 shadow-[4px_4px_0_#16130f]">
              <Laptop className="mb-2 h-5 w-5 text-ink" />
              <h3 className="text-base font-extrabold text-ink">
                Simple System Requirements
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                All you need is a stable internet connection, computer or
                tablet, and a quiet space to play and learn cleanly.
              </p>
            </div>
            <div className="rounded-[18px] border-2 border-line bg-lav2 p-5 shadow-[4px_4px_0_#16130f]">
              <Headphones className="mb-2 h-5 w-5 text-ink" />
              <h3 className="text-base font-extrabold text-ink">
                Technical &amp; Customer Support
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Reach our team via email or phone for prompt assistance with
                connectivity, scheduling, or board tools.
              </p>
            </div>
            <div className="rounded-[18px] border-2 border-line bg-[#FFF4CC] p-5 shadow-[4px_4px_0_#16130f]">
              <FileText className="mb-2 h-5 w-5 text-ink" />
              <h3 className="text-base font-extrabold text-ink">
                Download Full Syllabus
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Review topic breakdowns, learning outcomes, and coaching methods
                across every Chess tier before starting.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10 Chess FAQs */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[820px] px-5">
          <div className="text-center">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Quick Answers Before Your First Move
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Chess Tutoring{" "}
              <span className="font-serif italic font-normal">FAQ</span>
            </h2>
          </div>

          <div className="mt-9 space-y-3">
            {CHESS_FAQS.map((faq, index) => {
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
        <div className="mx-auto w-full max-w-[840px] px-5 text-center">
          <div className="rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
              <MessageCircle className="h-3.5 w-3.5 text-[#FF4422]" />
              Enroll for a Free Trial Class
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Checkmate Your{" "}
              <span className="font-serif italic font-normal text-blue">
                Chess Goals
              </span>{" "}
              Today
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-[15px] text-muted">
              Meet a professional Tuitioned chess coach in a complimentary live
              trial class and build lasting strategic confidence.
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
              <p className="leading-relaxed">
                1-on-1 online Chess coaching from board basics and tactics to
                competitive openings, endgames, and tournament readiness.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Enrichment</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/learn-chess"
                    className="underline hover:text-white"
                  >
                    Chess Coaching
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-coding-tutors"
                    className="underline hover:text-white"
                  >
                    Coding Courses
                  </Link>
                </li>
                <li>
                  <Link
                    href="/art-and-craft-courses"
                    className="underline hover:text-white"
                  >
                    Art &amp; Crafts Courses
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-language-tutors"
                    className="underline hover:text-white"
                  >
                    Language Courses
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
