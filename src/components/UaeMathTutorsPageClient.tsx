"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
  MousePointer2,
  ShieldCheck,
  Clock,
  Calculator,
  BookOpen,
  DollarSign,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "uae-lime",
    gridBg: "#A3FF66",
    pillText: "From 37 AED/hr",
    subText: "Dubai · Abu Dhabi · Sharjah · Ajman",
    cursorText: "GST ↔ IST · 90m Sync",
    cursorBg: "#FF4422",
  },
  {
    id: "uae-pink",
    gridBg: "#FBCFE8",
    pillText: "CBSE · ICSE · IGCSE · IB",
    subText: "American & UAE MoE syllabi",
    cursorText: "1-on-1 Math Tutor",
    cursorBg: "#1f4fff",
  },
  {
    id: "uae-sky",
    gridBg: "#BAE6FD",
    pillText: "Free Live Demo Class",
    subText: "Monthly parent progress reports",
    cursorText: "Parent Dashboard",
    cursorBg: "#7c3aed",
  },
] as const;

const MARQUEE_ITEMS = [
  "FROM 37 AED/HR",
  "DUBAI · ABU DHABI · SHARJAH · AJMAN",
  "90 MIN TIME ZONE SYNC (GST ↔ IST)",
  "CBSE & NCERT MASTERY",
  "ICSE CLASS 10 DEPTH",
  "IGCSE CORE & EXTENDED",
  "IB PYP · MYP · DP (AA & AI)",
  "AMERICAN COMMON CORE & SAT",
  "UAE MINISTRY OF EDUCATION",
];

const CURRICULA_CARDS = [
  {
    id: "american",
    title: "American Curriculum",
    badge: "Common Core & SAT",
    body: "American-curriculum students receive support aligned to Common Core expectations, from Grade 1 number sense through pre-algebra, geometry, and pre-calculus, alongside SAT math preparation.",
    bg: "bg-[#BAE6FD]/45",
    pill: "#BAE6FD",
  },
  {
    id: "igcse",
    title: "IGCSE / Cambridge",
    badge: "Cambridge & Edexcel",
    body: "For British-curriculum students we provide IGCSE maths help across Core and Extended tiers (Cambridge and Edexcel), with past-paper practice, mark-scheme discipline, and the applied problem-solving that distinguishes IGCSE from rote learning.",
    bg: "bg-[#A3FF66]/40",
    pill: "#A3FF66",
  },
  {
    id: "ib",
    title: "IB (PYP / MYP / DP)",
    badge: "AA & AI · HL & SL",
    body: "Our IB math tutor team covers PYP numeracy, MYP criterion-based assessment, and DP Mathematics — Analysis & Approaches and Applications & Interpretation at HL and SL — including internal assessment structure and command-term exam drills.",
    bg: "bg-[#FBCFE8]/50",
    pill: "#FBCFE8",
  },
  {
    id: "icse",
    title: "ICSE",
    badge: "Middle School to Class 10",
    body: "ICSE rewards depth and written expression, and our tutors mark accordingly: full solutions, correct terminology, and neat working across the full ICSE mathematics syllabus from middle school to Class 10.",
    bg: "bg-[#FEF08A]/65",
    pill: "#FEF08A",
  },
  {
    id: "cbse",
    title: "CBSE",
    badge: "NCERT & Board Prep",
    body: "Math tutoring for CBSE is our home ground. Tutors teach the NCERT syllabus chapter by chapter, drill previous years' board questions, and prepare Grade 10 and 12 students with mock papers and structured revision.",
    bg: "bg-[#a7f3d0]/45",
    pill: "#a7f3d0",
  },
  {
    id: "moe",
    title: "UAE Ministry of Education",
    badge: "MoE Math in English",
    body: "For Emirati and Arabic-medium schools, tutors support the UAE Ministry of Education mathematics curriculum in English, respecting MoE assessment formats while building the same conceptual foundations.",
    bg: "bg-lav2",
    pill: "#d9c9ff",
  },
] as const;

const CURRICULA_TABS = [
  { id: "all", label: "All 6 Curricula" },
  { id: "american", label: "American" },
  { id: "igcse", label: "IGCSE" },
  { id: "ib", label: "IB" },
  { id: "icse", label: "ICSE" },
  { id: "cbse", label: "CBSE" },
  { id: "moe", label: "UAE MoE" },
] as const;

const HOW_STEPS = [
  {
    num: "01",
    title: "Free Demo Class",
    desc: "Meet your tutor, try the interactive whiteboard, and judge the teaching style before paying anything.",
    bg: "bg-[#A3FF66]/35",
  },
  {
    num: "02",
    title: "Diagnostic Assessment",
    desc: "A short, friendly evaluation maps your child's strengths, gaps, and grade-level readiness in your curriculum.",
    bg: "bg-[#FBCFE8]/45",
  },
  {
    num: "03",
    title: "Personalized Learning Plan",
    desc: "A tutor builds a week-by-week plan: school syllabus first, foundations backfilled, and stretch to other competitive goals.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    num: "04",
    title: "Live One-on-One Sessions",
    desc: "Classes run on an interactive online whiteboard with shared problem-solving, instant feedback and support.",
    bg: "bg-[#FEF08A]/55",
  },
  {
    num: "05",
    title: "Progress Reports For Parents",
    desc: "A written monthly report covering topics mastered, accuracy trends, and next steps, plus an open channel to the tutor.",
    bg: "bg-lav2",
  },
] as const;

const UAE_FAQS = [
  {
    q: "How qualified are the math tutors at Tuitioned?",
    a: "Every tutor passes credential verification, a subject exam, a live teaching audition, and a background screening. Most hold postgraduate degrees in mathematics or a related field and bring years of school and one-to-one teaching experience; full profiles with specializations are on our website.",
  },
  {
    q: "Is online math tutoring from India effective for school students?",
    a: "Yes. One-to-one live instruction lets students ask questions whenever they arise without waiting in a class of thirty. Combined with a diagnostic assessment, week-by-week learning plan, interactive whiteboard, and monthly parent progress reports, students build steady conceptual clarity and exam confidence.",
  },
  {
    q: "Which curricula do you cover?",
    a: "Our math tutors cover American (Common Core & SAT), IGCSE / Cambridge (Core & Extended, Cambridge and Edexcel), IB (PYP, MYP, DP Analysis & Approaches and Applications & Interpretation at HL and SL), ICSE, CBSE (NCERT & board prep), and the UAE Ministry of Education mathematics curriculum in English.",
  },
  {
    q: "Are class timings suitable for students in Dubai, Abu Dhabi, Sharjah, and Ajman?",
    a: "Yes. India runs just 90 minutes ahead of Gulf Standard Time, so mid-afternoon and after-school slots in Dubai, Abu Dhabi, Sharjah, and Ajman align naturally with early-evening IST classes.",
  },
  {
    q: "Can we try a class before enrolling?",
    a: "Yes — every family starts with a free live demo class so you can meet your tutor, test the interactive whiteboard, and experience the teaching style before paying anything.",
  },
  {
    q: "Do Tuitioned tutors help with math homework and exam preparation?",
    a: "Yes. Every lesson maps directly to your school's textbook and assessment style — supporting daily homework, backfilling foundational gaps, and preparing for board exams, IGCSE past papers, SAT math, IB internal assessments, and MoE assessments.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function UaeMathTutorsPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeCurriculum, setActiveCurriculum] = useState<string>("all");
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
  const visibleCurricula =
    activeCurriculum === "all"
      ? CURRICULA_CARDS
      : CURRICULA_CARDS.filter((c) => c.id === activeCurriculum);

  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
      {/* Shared Sticky Navbar */}
      <Navbar />

      {/* Dark Editorial Hero with Auto-Cycling Pixel-Grid Card */}
      <header className="relative overflow-hidden rounded-b-[40px] bg-dark pt-14 pb-16 text-white md:pt-20 md:pb-20">
        <div className="hero-dot-glow pointer-events-none absolute inset-0" />

        <div className="relative z-10 mx-auto grid w-full max-w-[1120px] grid-cols-1 items-center gap-10 px-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]"
            >
              <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                UAE · K-12 MATH
              </span>
              <span>Dubai · Abu Dhabi · Sharjah · Ajman</span>
              <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="mt-4 mb-5 text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[54px]"
            >
              Online Math Tutors From India{" "}
              <span className="font-serif italic font-normal text-lav">
                to UAE
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="mb-3.5 max-w-[650px] text-[15.5px] leading-relaxed text-[#c9d1cb]"
            >
              Tuitioned delivers live, one-to-one online math classes from India
              to K-12 students in Dubai, Abu Dhabi, Sharjah, and Ajman — and to
              learners in 10+ countries — with structured lesson plans, monthly
              parent reports, and a free demo class to start.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="mb-7 max-w-[650px] text-[15.5px] leading-relaxed text-[#c9d1cb]"
            >
              Whether you follow CBSE, ICSE, IGCSE, IB, American, or the{" "}
              <a
                href="https://web.khda.gov.ae/en/Educational-Consultation-for-Parents/UAE-Ministry-of-Education-Curriculum"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-lav underline underline-offset-4"
              >
                UAE Ministry of Education curriculum
              </a>
              , a private math tutor from our panel is trained for exactly that
              syllabus.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="mb-8 flex flex-wrap gap-3.5"
            >
              <a
                className={btnCoral}
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Book a Free Demo Class Today</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a className={btnLav} href="#curricula-uae">
                Explore Curricula
              </a>
            </motion.div>

            <div className="grid max-w-[640px] grid-cols-2 gap-5 border-t border-white/15 pt-6 sm:grid-cols-4">
              <div>
                <b className="block text-2xl font-bold text-lav">4.9/5</b>
                <small className="text-xs font-medium text-[#9aa59e]">
                  Parent Rating
                </small>
              </div>
              <div>
                <b className="block text-2xl font-bold text-lav">17,938+</b>
                <small className="text-xs font-medium text-[#9aa59e]">
                  Hours taught
                </small>
              </div>
              <div>
                <b className="block text-2xl font-bold text-lav">315+</b>
                <small className="text-xs font-medium text-[#9aa59e]">
                  Registered Tutors
                </small>
              </div>
              <div>
                <b className="block text-2xl font-bold text-lav">10+</b>
                <small className="text-xs font-medium text-[#9aa59e]">
                  Countries Serving
                </small>
              </div>
            </div>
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
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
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
                  alt="Online Mathematics Tutoring for UAE Students"
                  className="h-full w-full object-contain"
                />
                <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                  {scene.pillText}
                </span>
              </div>
              <div className="p-6">
                <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                  UAE K–12 Mathematics
                </div>
                <h2 className="mb-4 text-xl font-bold leading-snug tracking-tight">
                  1-on-1 Classes Tailored to Your School
                </h2>
                <ul className="mb-5 space-y-2.5 text-sm font-medium">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px] border-line bg-[#A3FF66] text-[11px] font-extrabold">
                      ✓
                    </span>
                    <span>CBSE, ICSE, IGCSE, IB, American &amp; UAE MoE</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px] border-line bg-[#BAE6FD] text-[11px] font-extrabold">
                      ✓
                    </span>
                    <span>90-min IST ↔ GST sync for after-school slots</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px] border-line bg-[#FBCFE8] text-[11px] font-extrabold">
                      ✓
                    </span>
                    <span>Structured lesson plans &amp; monthly reports</span>
                  </li>
                </ul>
                <div className="rounded-xl border-[1.5px] border-line bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink">
                  {scene.subText} · <b>From 37 AED/hr</b>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </header>

      {/* Infinite Marquee */}
      <div className="overflow-hidden border-y-2 border-line bg-white py-5">
        <div className="mx-auto mb-3 max-w-[1120px] px-5 text-center text-xs font-extrabold uppercase tracking-widest text-muted">
          Trusted across Dubai, Abu Dhabi, Sharjah &amp; Ajman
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

      {/* Why an Indian Math Tutor Is the Smart Choice for UAE Students */}
      <section className="py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-center gap-10 px-5 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-6"
          >
            <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Pedagogy · Economics · Time Zone
            </div>
            <h2 className="mb-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              Why an Indian Math Tutor Is the Smart Choice for{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                UAE Students
              </span>
            </h2>

            <div className="space-y-4 text-[15.5px] leading-relaxed text-muted">
              <p>
                <a
                  href="https://www.wikidata.org/wiki/Q668"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue underline underline-offset-2"
                >
                  India&apos;s
                </a>{" "}
                education system is fiercely competitive, and its{" "}
                <a
                  href="https://www.quora.com/Why-are-Indian-math-tutors-very-good"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue underline underline-offset-2"
                >
                  math teachers
                </a>{" "}
                emerge fluent in algebra, geometry, mental arithmetic, and exam
                technique. Instruction at{" "}
                <a
                  href="https://tuition-ed.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue underline underline-offset-2"
                >
                  Tuitioned
                </a>{" "}
                is entirely English-medium and paced to your child&apos;s needs.
                Your child can ask questions whenever they arise, without
                waiting for a turn in a class of thirty students.
              </p>

              <p>
                The economics are just as persuasive. A private math tutor based
                in the{" "}
                <a
                  href="https://www.wikidata.org/wiki/Q878"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue underline underline-offset-2"
                >
                  UAE
                </a>{" "}
                typically charges a premium for in-person hourly work, while
                live one-to-one tutoring from India offers the same
                interactivity and better continuity at a fraction of the cost,
                with no hidden fees. Then there is the time zone: India runs
                just 90 minutes ahead of Gulf Standard Time, so a mid-afternoon
                school pick-up in Dubai maps neatly to an early-evening IST
                class. After-school slots feel local, because effectively they
                are.
              </p>

              <p>
                Curriculum fluency completes the case. Many of{" "}
                <a
                  href="https://tuition-ed.com/tutors/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue underline underline-offset-2"
                >
                  our tutors
                </a>{" "}
                grew up inside CBSE and ICSE classrooms and later trained on
                Cambridge, IB, and American syllabi — they are effectively
                bilingual in the language of curricula. For Indian expat
                families, that means seamless continuity when life moves you
                between Dubai and Delhi. For Emirati and international families,
                it means a tutor who understands both the global syllabus and
                the Gulf school calendar.
              </p>
            </div>
          </motion.div>

          {/* Right Graph-Paper Multiplayer Canvas */}
          <div className="lg:col-span-6">
            <div className="bg-graph-paper relative min-h-[420px] overflow-hidden rounded-[24px] border-2 border-line p-6 shadow-[7px_7px_0_#16130f] sm:p-8">
              {/* Time-zone Card */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="relative z-10 max-w-[290px] rounded-2xl border-2 border-line bg-[#A3FF66] p-4 shadow-[4px_4px_0_#16130f]"
              >
                <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider">
                  <Clock className="h-3.5 w-3.5" />
                  <span>After-School Time Sync</span>
                </div>
                <div className="text-lg font-extrabold">
                  4:00 PM GST = 5:30 PM IST
                </div>
                <p className="mt-1 text-xs font-medium text-ink/85">
                  Only 90 minutes apart — local-feeling slots across Dubai, Abu
                  Dhabi, Sharjah &amp; Ajman.
                </p>
              </motion.div>

              {/* Curriculum Fluency Card */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: 0.1 }}
                className="relative z-20 mt-5 ml-auto max-w-[290px] rounded-2xl border-2 border-line bg-white p-4 shadow-[4px_4px_0_#16130f]"
              >
                <div className="mb-2 flex items-center gap-2 border-b border-black/10 pb-2 text-xs font-extrabold">
                  <Calculator className="h-4 w-4 text-[#FF4422]" />
                  <span>1-on-1 Math Focus</span>
                </div>
                <ul className="space-y-1.5 text-xs font-semibold text-ink">
                  <li className="rounded-lg bg-[#BAE6FD]/50 px-2.5 py-1.5">
                    ✓ English-medium, paced to your child
                  </li>
                  <li className="rounded-lg bg-[#FEF08A]/70 px-2.5 py-1.5">
                    ✓ Algebra, geometry &amp; exam technique
                  </li>
                  <li className="rounded-lg bg-[#FBCFE8]/60 px-2.5 py-1.5">
                    ✓ Zero commute, zero hidden fees
                  </li>
                </ul>
              </motion.div>

              {/* Drifting Cursor 1 */}
              <motion.div
                animate={{ x: [0, 22, 6, 0], y: [0, -12, 10, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden="true"
                className="pointer-events-none absolute top-10 right-6 z-30 flex items-center gap-1.5"
              >
                <MousePointer2 className="h-5 w-5 fill-[#FF4422] text-line" />
                <div className="flex items-center gap-1.5 rounded-full border-2 border-line bg-[#FF4422] py-1 pr-3 pl-1 text-xs font-bold text-white shadow-[2px_2px_0_#16130f]">
                  <img
                    src="/tutors/Rakshit-tutor.webp"
                    alt=""
                    className="h-5 w-5 rounded-full border border-white object-cover"
                  />
                  <span>Rakshit · Math</span>
                </div>
              </motion.div>

              {/* Drifting Cursor 2 */}
              <motion.div
                animate={{ x: [0, -18, 12, 0], y: [0, 14, -8, 0] }}
                transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 left-6 z-30 flex items-center gap-1.5"
              >
                <MousePointer2 className="h-5 w-5 fill-[#BAE6FD] text-line" />
                <span className="rounded-full border-2 border-line bg-[#BAE6FD] px-3 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                  Dubai Parent · GST
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Curricula We Cover with layoutId Lime-Green Tabs */}
      <section
        id="curricula-uae"
        className="border-y-2 border-line bg-white py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[620px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Syllabus-Exact Math Coaching
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
                Curricula We{" "}
                <span className="font-serif italic font-normal">Cover</span>
              </h2>
              <p className="text-[16.5px] leading-relaxed text-muted">
                Our Indian math tutors provide online tuition from CBSE to the
                UAE Ministry of Education syllabus. Your child&apos;s tutor maps
                every lesson to the exact textbook, assessment style, and exam
                board school uses.
              </p>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full border-2 border-line bg-cream p-1.5 shadow-[4px_4px_0_#16130f]"
              role="tablist"
              aria-label="UAE Curricula"
            >
              {CURRICULA_TABS.map((tab) => {
                const isActive = activeCurriculum === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCurriculum(tab.id)}
                    className={`relative cursor-pointer rounded-full px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="uaeBoardPill"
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
              key={activeCurriculum}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className={`grid grid-cols-1 gap-6 ${
                visibleCurricula.length === 1
                  ? "max-w-[680px]"
                  : "md:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {visibleCurricula.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
                  whileHover={{ y: -4 }}
                  className={`group flex h-full flex-col rounded-[18px] border-2 border-line p-6 shadow-[5px_5px_0_#16130f] transition-shadow hover:shadow-[8px_8px_0_#16130f] ${item.bg}`}
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line px-3 py-0.5 text-[11px] font-extrabold text-ink"
                      style={{ backgroundColor: item.pill }}
                    >
                      <BookOpen className="h-3 w-3" />
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mb-2.5 text-xl font-bold">{item.title}</h3>
                  <p className="mb-5 text-[14.5px] leading-relaxed text-muted">
                    {item.body}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-2">
                    <a
                      href="https://new.tuition-ed.com/get-a-free-trial"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-extrabold text-[#FF4422] underline underline-offset-4"
                    >
                      Try {item.title}
                    </a>
                    <ArrowRight className="h-5 w-5 text-ink transition-transform duration-200 group-hover:translate-x-1.5" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-9">
            <a
              className={btnCoral}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Book A Free Demo Class</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* How Our One-on-One Online Math Tutoring From India Works */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="max-w-[820px]">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Transparent 5-Step Method
            </div>
            <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              How Our One-on-One Online Math Tutoring{" "}
              <span className="font-serif italic font-normal">
                From India Works
              </span>
            </h2>
            <p className="text-[16.5px] leading-relaxed text-muted">
              Our online math tutoring India-to-UAE programme follows five clear
              steps — so you always know what is being taught, why, and how well
              your child is absorbing it.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {HOW_STEPS.map((item, idx) => (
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
                  <span className="rounded-full border-[1.5px] border-line bg-white px-2 py-0.5 text-[10px] font-bold uppercase">
                    Step {item.num}
                  </span>
                </div>
                <h3 className="mb-2 text-[16.5px] font-bold leading-snug">
                  {item.title}
                </h3>
                <p className="mb-4 text-[13.5px] leading-relaxed text-muted">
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

      {/* Pricing & Safety/Parent Controls (Layered Mint-Green Trust Grid Frame) */}
      <section className="border-y-2 border-line bg-lav2 py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-stretch gap-8 px-5 lg:grid-cols-12">
          {/* Pricing Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-[#FEF08A] p-7 shadow-[6px_6px_0_#16130f] lg:col-span-5"
          >
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold">
                <DollarSign className="h-3.5 w-3.5 text-[#FF4422]" />
                Pricing
              </span>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Starting from{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  37 AED/hr
                </span>
              </h2>
              <p className="mb-4 text-[15px] leading-relaxed text-ink/85">
                Our plans are flexible and start from 37AED/hr. For context,
                hiring a private math tutor physically based in the UAE usually
                costs several times more per hour than live one-to-one tutoring
                from India, once institute fees and travel are counted.
              </p>
              <p className="mb-6 text-[14.5px] leading-relaxed text-muted">
                There are no registration traps and no lock-ins beyond the plan
                you choose, and if the first month does not convince you, our
                refund policy is straightforward.
              </p>
            </div>

            <a
              className={`${btnCoral} w-full`}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Start Your Learning Today</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>

          {/* Safety & Parent Controls inside Layered Mint-Green Pixel Grid Frame */}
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
              transition={{ delay: 0.08 }}
              className="relative z-10 flex flex-col justify-between rounded-[22px] border-2 border-line bg-white p-7 shadow-[6px_6px_0_#16130f]"
            >
              <div>
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink">
                  <ShieldCheck className="h-4 w-4" />
                  Safety and Parent Controls
                </span>
                <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                  Built for Safe, Parent-Supervised Learning
                </h2>
                <p className="mb-4 text-[14.5px] leading-relaxed text-muted">
                  Online safety for minors is a design requirement. Every
                  session is available to parents; classes run on supervised
                  classroom software with chat and contact controls, and tutors
                  never contact students through personal channels. Our
                  child-safeguarding policy adds background screening,
                  code-of-conduct training, and an incident-response process
                  overseen by our academic leadership.
                </p>
                <p className="mb-5 text-[14.5px] leading-relaxed text-muted">
                  Parents hold the controls. You receive session invites, can
                  join any class silently, and can review attendance and
                  progress reports from one parent dashboard. Personal data is
                  used only for scheduling and teaching, protected under our{" "}
                  <a
                    href="https://tuition-ed.com/privacy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue underline underline-offset-2"
                  >
                    privacy policy
                  </a>
                  , and never sold.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <div className="rounded-xl border border-line bg-cream px-3 py-2 text-xs font-bold">
                  ✓ Silent parent join
                </div>
                <div className="rounded-xl border border-line bg-cream px-3 py-2 text-xs font-bold">
                  ✓ Background screened
                </div>
                <div className="rounded-xl border border-line bg-cream px-3 py-2 text-xs font-bold">
                  ✓ Zero personal DMs
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="py-20">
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
            {UAE_FAQS.map((faq, index) => {
              const isOpen = openFaqs.includes(index);
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-[14px] border-2 border-line bg-white shadow-[3px_3px_0_#16130f]"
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
                UAE Free Demo Session
              </div>
              <span className="hidden rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[10px] font-extrabold sm:inline-block">
                From 37 AED/hr
              </span>
            </div>

            <div className="relative px-6 py-10 text-center sm:px-12 sm:py-12">
              <motion.div
                animate={{ x: [0, 14, -6, 0], y: [0, -8, 4, 0] }}
                transition={{
                  duration: 4.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                aria-hidden="true"
                className="pointer-events-none absolute top-5 left-6 hidden items-center gap-1 sm:flex"
              >
                <MousePointer2 className="h-4 w-4 fill-[#FF4422] text-line" />
                <span className="rounded-full border border-line bg-[#FBCFE8] px-2.5 py-0.5 text-[11px] font-bold text-ink shadow-[2px_2px_0_#16130f]">
                  Abu Dhabi Parent
                </span>
              </motion.div>

              <motion.div
                animate={{ x: [0, -14, 8, 0], y: [0, 6, -6, 0] }}
                transition={{
                  duration: 5.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                aria-hidden="true"
                className="pointer-events-none absolute right-8 bottom-5 hidden items-center gap-1 sm:flex"
              >
                <MousePointer2 className="h-4 w-4 fill-[#A3FF66] text-line" />
                <span className="rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[11px] font-bold text-ink shadow-[2px_2px_0_#16130f]">
                  Math Mentor
                </span>
              </motion.div>

              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
                Dubai · Abu Dhabi · Sharjah · Ajman
              </span>

              <h2 className="mx-auto max-w-[700px] text-2xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl">
                Proudly Parent Rated One of The Best{" "}
                <span className="inline-block bg-[#FF4422] px-2.5 py-0.5 text-white">
                  Online Tutoring Services
                </span>{" "}
                <span className="font-serif italic font-normal">in India</span>
              </h2>

              <p className="mx-auto mt-4 max-w-[600px] text-[15.5px] leading-relaxed text-muted">
                Book your free, live demo class for CBSE, ICSE, IGCSE, IB,
                American, and UAE Ministry of Education students across Dubai,
                Abu Dhabi, Sharjah, and Ajman.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Book Free Demo Session</span>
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

      {/* Dark #111111 Footer */}
      <footer className="bg-[#111111] pb-10 text-sm text-[#aeb8b1]">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="grid grid-cols-1 gap-8 border-t border-[#2a332e] py-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h4 className="mb-3 font-bold text-white">Tuitioned</h4>
              <p className="leading-relaxed">
                Live one-to-one online math classes from India to K-12 students
                across Dubai, Abu Dhabi, Sharjah, and Ajman.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">UAE Curricula</h4>
              <ul className="space-y-2">
                <li>CBSE &amp; ICSE</li>
                <li>IGCSE / Cambridge</li>
                <li>IB (PYP / MYP / DP)</li>
                <li>American &amp; UAE MoE</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Regional Pages</h4>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/online-tutors-from-india-to-australia"
                    className="underline hover:text-white"
                  >
                    Australia Tutoring
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-math-tutors-from-india-to-uae"
                    className="underline hover:text-white"
                  >
                    UAE Math Tutoring
                  </Link>
                </li>
                <li>
                  <Link href="/" className="underline hover:text-white">
                    Main Home
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Start Learning</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://new.tuition-ed.com/get-a-free-trial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-white"
                  >
                    Book Free Demo
                  </a>
                </li>
                <li>From 37 AED/hr</li>
                <li>Monthly Parent Reports</li>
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
