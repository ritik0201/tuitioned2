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
  GraduationCap,
  Users,
  CalendarClock,
  BadgePoundSterling,
  Microscope,
  PenTool,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "uk-lime",
    gridBg: "#A3FF66",
    pillText: "Maths · English · Science",
    subText: "KS1–KS2 · KS3 · GCSE · A-Level",
    cursorText: "UK After-School Slots",
    cursorBg: "#FF4422",
  },
  {
    id: "uk-pink",
    gridBg: "#FBCFE8",
    pillText: "GCSE & A-Level Prep",
    subText: "UK Curriculum · CBSE · ICSE · IGCSE",
    cursorText: "Top STEM Tutors",
    cursorBg: "#1f4fff",
  },
  {
    id: "uk-sky",
    gridBg: "#BAE6FD",
    pillText: "Free Trial Lesson",
    subText: "Live 1-on-1 classes + Parent updates",
    cursorText: "Parent Progress View",
    cursorBg: "#7c3aed",
  },
] as const;

const MARQUEE_ITEMS = [
  "ONLINE TUTORS FROM INDIA TO UK",
  "KS1 & KS2 PRIMARY TUITION",
  "KEY STAGE 3 SUPPORT",
  "GCSE TUITION ONLINE",
  "A-LEVEL TUITION ONLINE",
  "MATHS · ENGLISH · SCIENCE",
  "CBSE & ICSE BOARDS",
  "UK AFTER-SCHOOL & WEEKEND SLOTS",
  "FREE TRIAL LESSON",
];

const SUBJECT_TABS = [
  { id: "all", label: "All Subjects" },
  { id: "maths", label: "Maths" },
  { id: "english", label: "English" },
  { id: "science", label: "Science & Homework" },
] as const;

const SUBJECT_DETAILS = [
  {
    id: "maths",
    title: "Online Maths Tutors from India to the UK",
    badge: "Most Requested · Core STEM",
    bg: "bg-[#BAE6FD]/45",
    pill: "#BAE6FD",
    icon: "maths" as const,
    ctaText: "Book Maths Trial",
    paragraphs: [
      {
        prefix: "Our online maths tutors from India help students in the UK improve both understanding and performance. ",
        linkLabel: "Maths",
        linkHref: "https://en.wikipedia.org/wiki/Mathematics",
        suffix:
          " can become difficult when a student misses one key concept, and that often affects confidence across future topics. Our tutors work carefully through the student’s level, identify weak areas, and teach step by step so the student can build stronger skills with clarity.",
      },
      {
        text: "We help students with number work, arithmetic, algebra, geometry, fractions, percentages, word problems, and topic-based revision depending on their year group. For older students, classes can also focus on exam preparation, problem-solving methods, and working through practice questions with proper explanations.",
      },
      {
        text: "If you are looking for a maths tutor from India to UK or need maths tuition for a child studying the UK curriculum, CBSE, ICSE, or GCSE, our goal is to provide patient, structured, and results-driven online classes.",
      },
    ],
  },
  {
    id: "english",
    title: "Online English Teachers from India",
    badge: "Reading · Writing · Comprehension",
    bg: "bg-[#FBCFE8]/50",
    pill: "#FBCFE8",
    icon: "english" as const,
    ctaText: "Book English Trial",
    paragraphs: [
      {
        text: "Our online English tutors support students with the key language skills they use in school every day. This includes reading, writing, grammar, vocabulary, comprehension, sentence structure, and written expression. For students who struggle with clarity in writing or confidence in classwork, one-to-one English support can make a major difference over time.",
      },
      {
        text: "Lessons are adapted to the student’s age and level. Younger learners need help with reading fluency and grammar basics, while older students need support with comprehension, essay structure, written answers, and exam preparation. Our tutors focus on building clear language skills rather than rushing through topics.",
      },
      {
        text: "If you need an English teacher online from India for school-level support, we provide structured, interactive lessons aligned to the student’s academic needs.",
      },
    ],
  },
  {
    id: "science",
    title: "Science, Homework Help, and Other Core Subjects",
    badge: "Science · Homework · Assignments",
    bg: "bg-[#A3FF66]/40",
    pill: "#A3FF66",
    icon: "science" as const,
    ctaText: "Plan Multi-Subject Support",
    paragraphs: [
      {
        text: "In addition to Maths and English, we also provide help in Science and other core academic subjects, depending on the student’s level and the tutor selected. Some families also use our service for homework help, topic revision, school assignment support, and general study guidance.",
      },
      {
        text: "If your child needs support across more than one subject, we can help create a tutoring plan that matches their weekly learning needs and school workload.",
      },
    ],
  },
] as const;

const CURRICULUM_PATHWAYS = [
  {
    id: "primary",
    title: "Primary School Tuition for KS1 and KS2",
    badge: "Ages 5–11 · Strong Foundations",
    summary:
      "Reading, spelling, grammar, comprehension, numeracy, and basic problem-solving taught patiently with confidence-first 1-on-1 guidance.",
    bg: "bg-[#FEF08A]/65",
    pill: "#FEF08A",
  },
  {
    id: "ks3",
    title: "Key Stage 3 Tutoring",
    badge: "Years 7–9 · Core Mastery",
    summary:
      "Bridging primary skills into secondary Maths, English, and Science so students stay ahead before GCSE subject choices begin.",
    bg: "bg-[#BAE6FD]/45",
    pill: "#BAE6FD",
  },
  {
    id: "gcse",
    title: "GCSE Tuition Online",
    badge: "Years 10–11 · Exam Technique",
    summary:
      "Structured topic revision, worked exam questions, clear step-by-step explanations, and confidence building ahead of GCSE papers.",
    bg: "bg-[#A3FF66]/40",
    pill: "#A3FF66",
  },
  {
    id: "alevel",
    title: "A-Level Tuition Online",
    badge: "Years 12–13 · Deep Concept Clarity",
    summary:
      "Focused one-to-one support for demanding sixth-form topics, problem-solving discipline, and consistent exam-grade progression.",
    bg: "bg-[#FBCFE8]/50",
    pill: "#FBCFE8",
  },
  {
    id: "cbse-icse",
    title: "CBSE / ICSE Tuitions",
    badge: "Indian Boards in the UK",
    summary:
      "Dedicated coaching for families in the UK following CBSE or ICSE textbooks, assignments, and assessment standards.",
    bg: "bg-lav2",
    pill: "#d9c9ff",
  },
] as const;

const WHY_CARDS = [
  {
    title: "One-to-One Attention for Better Progress",
    desc: "In a one-to-one lesson, the tutor can focus entirely on the student’s pace, strengths, and weaknesses. This often leads to better understanding, more confidence, and faster improvement than general group learning.",
    bg: "bg-[#A3FF66]/45",
    badge: "1-on-1 Pace",
    icon: Users,
  },
  {
    title: "Flexible Timings That Work for UK Families",
    desc: "We offer online tuition slots that are arranged around UK schedules. This helps families fit lessons into after-school hours, evenings, weekends, or other suitable times.",
    bg: "bg-[#BAE6FD]/50",
    badge: "UK Timings",
    icon: CalendarClock,
  },
  {
    title: "Affordable Tuition Without Compromising Quality",
    desc: "Our service is designed to offer excellent academic support at a cost that remains practical for families. The goal is not just lower pricing, but better value through structured teaching, personalised help, and consistent tutor support.",
    bg: "bg-[#FBCFE8]/55",
    badge: "High Value",
    icon: BadgePoundSterling,
  },
] as const;

const HOW_STEPS = [
  {
    num: "01",
    title: "Book a Free Trial Lesson",
    desc: "You can start by requesting a free trial or introductory session. This gives you a chance to understand how the classes work, meet the tutor, and see whether the teaching style is the right fit for your child.",
    bg: "bg-[#A3FF66]/35",
  },
  {
    num: "02",
    title: "Get Matched with the Right Tutor",
    desc: "After learning more about the student’s subject, year group, and academic needs, we recommend a suitable tutor. The match is based on level, teaching approach, and the kind of support the student needs most.",
    bg: "bg-[#FBCFE8]/45",
  },
  {
    num: "03",
    title: "Attend Live Interactive Online Classes",
    desc: "Classes are taught live online, so students can ask questions in real time, work through examples, and receive direct explanation during the lesson. Sessions are interactive and focused on actual learning, not passive watching.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    num: "04",
    title: "Track Progress with Parent Feedback",
    desc: "Where possible, we provide regular updates so parents know how the student is doing, what areas are improving, and what should be practised between sessions. This helps create better consistency and accountability.",
    bg: "bg-[#FEF08A]/55",
  },
] as const;

const UK_FAQS = [
  {
    q: "Are online tutors from India suitable for UK students?",
    a: "Yes. Parents across the UK choose our Indian tutors for their strong subject mastery in Maths, English, and Science, patient step-by-step teaching, and ability to adapt lessons to your child’s pace and learning style in live one-to-one classes.",
  },
  {
    q: "Do your tutors teach the UK curriculum?",
    a: "Yes. Our classes are planned around the British Curriculum — covering KS1, KS2, Key Stage 3, GCSE, and A-Level expectations — rather than using a generic one-size-fits-all syllabus.",
  },
  {
    q: "Can I find an online maths tutor from India for CBSE, ICSE, IGCSE, GCSE or A-Level?",
    a: "Yes. Tuitioned provides experienced Maths, English, and Science tutors across UK national pathways (KS1–KS3, GCSE, A-Level) as well as IGCSE, CBSE, and ICSE syllabi.",
  },
  {
    q: "Which year groups do you teach?",
    a: "We teach K-12 students across primary school (KS1 and KS2), secondary school (Key Stage 3), GCSE, and sixth-form A-Level, as well as equivalent CBSE, ICSE, and IGCSE grades.",
  },
  {
    q: "How are tutors matched to students?",
    a: "Before recommending a tutor, Tuitioned reviews your child’s year group, curriculum, subject difficulty, confidence level, and academic goals so the match fits both their level and learning style from day one.",
  },
  {
    q: "What platform do you use for online classes?",
    a: "Sessions are delivered live online with real-time video interaction and shared interactive problem-solving so students can ask questions freely, work through examples together, and stay engaged from home.",
  },
  {
    q: "Do parents receive progress updates?",
    a: "Yes. We aim to keep parents informed with regular feedback on how the student is progressing, which strengths are developing, and which topics need practice between sessions.",
  },
  {
    q: "Is there a free trial or demo lesson?",
    a: "Yes. Every family can start by booking a free trial lesson or introductory demo session to meet the tutor, experience the interactive teaching style, and choose a suitable weekly schedule.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function UkTutorsPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeSubject, setActiveSubject] = useState<string>("all");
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
    activeSubject === "all"
      ? SUBJECT_DETAILS
      : SUBJECT_DETAILS.filter((s) => s.id === activeSubject);

  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
      {/* Shared Sticky Navbar */}
      <Navbar />

      {/* Dark Editorial Hero with Auto-Cycling Pixel-Grid Showcase */}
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
                UK · K-12 TUITION
              </span>
              <span>KS1–KS2 · KS3 · GCSE · A-Level</span>
              <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="mt-4 mb-5 text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[54px]"
            >
              Online Tutors from India to{" "}
              <span className="font-serif italic font-normal text-lav">
                UK Students
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="mb-3.5 max-w-[650px] text-[15.5px] leading-relaxed text-[#c9d1cb]"
            >
              Looking for reliable online tutors from India to the{" "}
              <a
                href="https://www.wikidata.org/wiki/Q145"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-lav underline underline-offset-4"
              >
                UK
              </a>
              ? At{" "}
              <a
                href="https://tuition-ed.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-lav underline underline-offset-4"
              >
                Tuitioned
              </a>
              , we help UK students learn with{" "}
              <a
                href="https://tuition-ed.com/tutors/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-lav underline underline-offset-4"
              >
                expert Indian tutors
              </a>{" "}
              through live one-to-one online classes tailored to their level,
              subject, and academic goals. Whether your child needs support with
              Maths, English, Science, homework, revision, GCSE preparation, or
              A-Level study, our tutors provide structured lessons that fit
              around your family&apos;s schedule.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="mb-3.5 max-w-[650px] text-[15.5px] leading-relaxed text-[#c9d1cb]"
            >
              Our online tuition is designed for UK school students who need
              personal attention, better concept clarity, and consistent academic
              support in core academic subjects Maths, English, and Science from
              experienced STEM tutors. With flexible class timings,
              subject-specific teaching, and regular progress updates, we make
              it easier for parents in the UK to find the right tutor without
              the stress of searching through countless options.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="mb-7 max-w-[650px] text-[15.5px] leading-relaxed text-[#c9d1cb]"
            >
              If you want affordable, high-quality online tuition in the UK from
              India with a clear focus on results, we&apos;re here to help.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="mb-8 flex flex-wrap gap-3.5"
            >
              <a
                className={btnCoral}
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Book a Free Trial Lesson</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a className={btnLav} href="#subjects-uk">
                Explore Subjects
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
                  alt="Online Tutoring for UK School Students"
                  className="h-full w-full object-contain"
                />
                <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                  {scene.pillText}
                </span>
              </div>
              <div className="p-6">
                <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                  United Kingdom · K–12
                </div>
                <h2 className="mb-4 text-xl font-bold leading-snug tracking-tight">
                  1-on-1 Classes Tailored to Your Year Group
                </h2>
                <ul className="mb-5 space-y-2.5 text-sm font-medium">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px] border-line bg-[#A3FF66] text-[11px] font-extrabold">
                      ✓
                    </span>
                    <span>Primary (KS1 &amp; KS2), KS3, GCSE &amp; A-Level</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px] border-line bg-[#BAE6FD] text-[11px] font-extrabold">
                      ✓
                    </span>
                    <span>UK Curriculum, IGCSE, CBSE &amp; ICSE</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px] border-line bg-[#FBCFE8] text-[11px] font-extrabold">
                      ✓
                    </span>
                    <span>After-school, evening &amp; weekend UK timings</span>
                  </li>
                </ul>
                <div className="rounded-xl border-[1.5px] border-line bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink">
                  {scene.subText} · <b>Free Trial Included</b>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </header>

      {/* Infinite Marquee */}
      <div className="overflow-hidden border-y-2 border-line bg-white py-5">
        <div className="mx-auto mb-3 max-w-[1120px] px-5 text-center text-xs font-extrabold uppercase tracking-widest text-muted">
          Supporting Primary, Secondary, GCSE &amp; A-Level Learners Across the UK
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

      {/* Trusted Online Tutors from India + Who Are Our Classes For (Graph-Paper Canvas) */}
      <section className="py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-start gap-10 px-5 lg:grid-cols-12">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-6"
          >
            <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Personalised · Interactive · Structured
            </div>
            <h2 className="mb-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              Trusted Online Tutors from{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                India
              </span>
            </h2>

            <div className="space-y-4 text-[15.5px] leading-relaxed text-muted">
              <p>
                Parents in the UK choose online tutors from{" "}
                <a
                  href="https://www.wikidata.org/wiki/Q668"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue underline underline-offset-2"
                >
                  India
                </a>{" "}
                because they want a practical mix of quality, flexibility, and
                one-to-one support. At Tuitioned, we connect British students
                with experienced Indian tutors who understand how to teach
                clearly, adapt lessons to individual learning styles, and build
                strong foundations in academic subjects.
              </p>

              <p>
                Our tutors do not use one fixed method for every child. At
                Tuitioned, we look at the student&apos;s year group, curriculum,
                subject difficulty, confidence level, and academic goals before
                recommending the right tutor. This helps create a better learning
                experience from the beginning, whether the student needs help
                catching up, improving grades, or preparing for important exams.
              </p>

              <p>
                Because classes are taught online, students can learn from home
                in a comfortable environment while still receiving live
                interaction, real-time feedback, and structured lesson guidance.
              </p>
            </div>

            <div className="mt-7 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]">
              <h3 className="mb-2 text-xl font-bold">
                What Students Get from Our Online Tuition
              </h3>
              <p className="mb-3 text-[15px] leading-relaxed text-muted">
                Students receive live one-to-one classes with a tutor matched to
                their subject and level. Lessons can focus on concept building,
                homework support, revision, school topics, exam preparation, or
                confidence building in weaker areas. We also aim to keep parents
                informed with updates on progress, strengths, and areas that
                need more attention.
              </p>
              <p className="mb-5 text-[15px] leading-relaxed text-muted">
                Instead of generic sessions, each class is designed to move the
                student forward with clear teaching, direct explanation, and
                regular reinforcement.
              </p>
              <a
                className={btnCoral}
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Meet Your Tutor</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>

          {/* Right Graph-Paper Multiplayer Canvas */}
          <div className="lg:col-span-6">
            <div className="bg-graph-paper relative overflow-hidden rounded-[24px] border-2 border-line p-6 shadow-[7px_7px_0_#16130f] sm:p-8">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="relative z-10 rounded-2xl border-2 border-line bg-[#A3FF66] p-5 shadow-[4px_4px_0_#16130f]"
              >
                <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider">
                  <GraduationCap className="h-4 w-4" />
                  <span>Who Are Our Tuition Classes For?</span>
                </div>
                <p className="text-[14.5px] leading-relaxed font-medium text-ink/90">
                  Our online classes from India are ideal for K-12 students across
                  the United Kingdom at{" "}
                  <a
                    href="https://en.wikipedia.org/wiki/Education_in_England"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-blue underline underline-offset-2"
                  >
                    different stages of school life
                  </a>
                  . We support children in primary school, secondary school,
                  GCSE, CBSE, ICSE, and A-Level. Some students come to us for
                  weekly academic support, while others need focused revision
                  before exams or extra help in a subject they find difficult.
                </p>
                <p className="mt-3 text-[14.5px] leading-relaxed font-medium text-ink/90">
                  Our online tuition class is also a strong fit for parents who
                  want a dependable private tutor from India, flexible
                  scheduling, and a personalised learning experience.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: 0.1 }}
                className="relative z-20 mt-6 ml-auto max-w-[330px] rounded-2xl border-2 border-line bg-white p-4 shadow-[4px_4px_0_#16130f]"
              >
                <div className="mb-2 flex items-center gap-2 border-b border-black/10 pb-2 text-xs font-extrabold">
                  <Clock className="h-4 w-4 text-[#FF4422]" />
                  <span>UK Family-Friendly Format</span>
                </div>
                <ul className="space-y-1.5 text-xs font-semibold text-ink">
                  <li className="rounded-lg bg-[#BAE6FD]/50 px-2.5 py-1.5">
                    ✓ Matched by year group, curriculum &amp; goal
                  </li>
                  <li className="rounded-lg bg-[#FEF08A]/70 px-2.5 py-1.5">
                    ✓ Real-time feedback from home — zero travel
                  </li>
                  <li className="rounded-lg bg-[#FBCFE8]/60 px-2.5 py-1.5">
                    ✓ Weekly support or focused exam revision
                  </li>
                </ul>
              </motion.div>

              {/* Drifting Cursor 1 */}
              <motion.div
                animate={{ x: [0, 18, 4, 0], y: [0, -10, 8, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden="true"
                className="pointer-events-none mt-5 flex items-center gap-1.5"
              >
                <MousePointer2 className="h-5 w-5 fill-[#FF4422] text-line" />
                <div className="flex items-center gap-1.5 rounded-full border-2 border-line bg-[#FF4422] py-1 pr-3 pl-1 text-xs font-bold text-white shadow-[2px_2px_0_#16130f]">
                  <img
                    src="/tutors/Rakshit-tutor.webp"
                    alt=""
                    className="h-5 w-5 rounded-full border border-white object-cover"
                  />
                  <span>STEM Tutor · UK</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects We Teach Online (layoutId Spring Tabs) */}
      <section
        id="subjects-uk"
        className="border-y-2 border-line bg-white py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[640px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Subject-Specific 1-on-1 Teaching
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
                Subjects We Teach{" "}
                <span className="font-serif italic font-normal">Online</span>
              </h2>
              <p className="text-[16.5px] leading-relaxed text-muted">
                We provide online tuition in Maths, English and Science to
                students in the UK from GCSE, CBSE, ICSE, and A-Level who need
                extra support, stronger fundamentals, or exam-focused
                preparation. Our most requested subjects include Maths and
                English, with additional support available in other academic
                areas.
              </p>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full border-2 border-line bg-cream p-1.5 shadow-[4px_4px_0_#16130f]"
              role="tablist"
              aria-label="UK Subjects"
            >
              {SUBJECT_TABS.map((tab) => {
                const isActive = activeSubject === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSubject(tab.id)}
                    className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition sm:text-sm ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="ukSubjectPill"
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
              key={activeSubject}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className={`grid grid-cols-1 gap-6 ${
                visibleSubjects.length === 1
                  ? "max-w-[780px]"
                  : "lg:grid-cols-3"
              }`}
            >
              {visibleSubjects.map((subj, idx) => {
                const IconComp =
                  subj.icon === "maths"
                    ? Calculator
                    : subj.icon === "english"
                    ? PenTool
                    : Microscope;
                return (
                  <motion.div
                    key={subj.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    whileHover={{ y: -4 }}
                    className={`group flex h-full flex-col rounded-[18px] border-2 border-line p-6 shadow-[5px_5px_0_#16130f] transition-shadow hover:shadow-[8px_8px_0_#16130f] ${subj.bg}`}
                  >
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line px-3 py-0.5 text-[11px] font-extrabold text-ink"
                        style={{ backgroundColor: subj.pill }}
                      >
                        <IconComp className="h-3.5 w-3.5" />
                        {subj.badge}
                      </span>
                    </div>
                    <h3 className="mb-3 text-xl font-bold leading-snug">
                      {subj.title}
                    </h3>
                    <div className="mb-5 space-y-3 text-[14.5px] leading-relaxed text-muted">
                      {subj.paragraphs.map((p, pIdx) =>
                        "linkHref" in p ? (
                          <p key={pIdx}>
                            {p.prefix}
                            <a
                              href={p.linkHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-blue underline underline-offset-2"
                            >
                              {p.linkLabel}
                            </a>
                            {p.suffix}
                          </p>
                        ) : (
                          <p key={pIdx}>{p.text}</p>
                        )
                      )}
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <a
                        href="https://new.tuition-ed.com/get-a-free-trial"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-extrabold text-[#FF4422] underline underline-offset-4"
                      >
                        {subj.ctaText}
                      </a>
                      <ArrowRight className="h-5 w-5 text-ink transition-transform duration-200 group-hover:translate-x-1.5" />
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          <div className="mt-9">
            <a
              className={btnCoral}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Claim Your Free Trial</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* Our Curriculum and Exam Support */}
      <section id="curriculum-uk" className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="max-w-[780px]">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              British Curriculum · CBSE · ICSE
            </div>
            <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              Our Curriculum and{" "}
              <span className="font-serif italic font-normal">
                Exam Support
              </span>
            </h2>
            <p className="text-[16.5px] leading-relaxed text-muted">
              Our tutoring classes are also designed for British Curriculum. That
              means lessons are planned around the student&apos;s school level,
              academic expectations, and upcoming assessments rather than using
              a one-size-fits-all teaching model. We support students who need
              help with daily schoolwork as well as those preparing for major
              exams.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CURRICULUM_PATHWAYS.map((pathway, idx) => (
              <motion.div
                key={pathway.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
                whileHover={{ y: -4 }}
                className={`group flex flex-col rounded-[18px] border-2 border-line p-6 shadow-[5px_5px_0_#16130f] transition-shadow hover:shadow-[8px_8px_0_#16130f] ${pathway.bg}`}
              >
                <span
                  className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full border-[1.5px] border-line px-3 py-0.5 text-[11px] font-extrabold text-ink"
                  style={{ backgroundColor: pathway.pill }}
                >
                  <BookOpen className="h-3 w-3" />
                  {pathway.badge}
                </span>
                <h3 className="mb-2.5 text-xl font-bold leading-snug">
                  {pathway.title}
                </h3>
                <p className="mb-5 text-[14.5px] leading-relaxed text-muted">
                  {pathway.summary}
                </p>
                <div className="mt-auto flex items-center justify-between">
                  <a
                    href="https://new.tuition-ed.com/get-a-free-trial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-extrabold text-[#FF4422] underline underline-offset-4"
                  >
                    Book Trial
                  </a>
                  <ArrowRight className="h-4 w-4 text-ink transition-transform duration-200 group-hover:translate-x-1.5" />
                </div>
              </motion.div>
            ))}

            {/* Highlight Callout for Young Learners */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: 0.2 }}
              className="flex flex-col justify-between rounded-[18px] border-2 border-line bg-dark p-6 text-white shadow-[5px_5px_0_#16130f]"
            >
              <div>
                <span className="mb-3 inline-block rounded-full border border-white/25 bg-[#FF4422] px-3 py-0.5 text-[11px] font-extrabold text-white">
                  Confidence First
                </span>
                <h3 className="mb-2.5 text-xl font-bold text-white">
                  Building Early Confidence
                </h3>
                <p className="text-[14px] leading-relaxed text-[#c9d1cb]">
                  For younger learners, strong foundations matter. Our tutors
                  help primary school students strengthen Maths and English
                  through clear teaching, repetition where needed, and
                  age-appropriate methods — so children feel comfortable asking
                  questions in a 1-on-1 setting.
                </p>
              </div>
              <a
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#A3FF66] underline underline-offset-4"
              >
                Start with a free assessment <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why UK Parents Choose Indian Tutors Online */}
      <section className="border-y-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Personal · Flexible · Effective
              </div>
              <h2 className="mb-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                Why UK Parents Choose{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Indian Tutors Online
                </span>
              </h2>
              <a
                className={btnCoral}
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Claim Your Free Trial</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            <div className="space-y-4 text-[15.5px] leading-relaxed text-muted lg:col-span-7">
              <p>
                There are several reasons UK families choose Indian tutors
                online, but the most important is usually simple: they want
                high-quality support that is personal, flexible, and effective.
                One-to-one online tuition gives students the chance to ask
                questions freely, work at their own pace, and receive direct
                attention that is hard to get in a classroom.
              </p>
              <p>
                Parents also value the convenience of online classes. There is
                no travel time, no need to coordinate home visits, and lessons
                can often be scheduled around school hours, homework time, and
                other family commitments. This makes tutoring easier to maintain
                consistently over time.
              </p>
              <p>
                Another key reason is value. Parents want strong teaching and
                genuine academic support without paying unnecessarily high
                rates. With the right tutor, students can receive focused
                guidance, regular encouragement, and measurable progress in a
                format that suits modern family life.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {WHY_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  whileHover={{ y: -4 }}
                  className={`group flex flex-col rounded-[20px] border-2 border-line p-6 shadow-[5px_5px_0_#16130f] transition-shadow hover:shadow-[8px_8px_0_#16130f] ${card.bg}`}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border-2 border-line bg-white shadow-[2px_2px_0_#16130f]">
                      <Icon className="h-5 w-5 text-[#FF4422]" />
                    </span>
                    <span className="rounded-full border-[1.5px] border-line bg-white px-2.5 py-0.5 text-[11px] font-extrabold">
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="mb-2.5 text-xl font-bold leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-muted">
                    {card.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How Online Tuition from India to UK Works */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="max-w-[780px]">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Simple 4-Step Process
            </div>
            <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              How Online Tuition from India{" "}
              <span className="font-serif italic font-normal">
                to UK Works
              </span>
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_STEPS.map((item, idx) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className={`group flex flex-col rounded-[18px] border-2 border-line p-6 shadow-[4px_4px_0_#16130f] transition-shadow hover:shadow-[7px_7px_0_#16130f] ${item.bg}`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-line bg-white text-xs font-extrabold shadow-[2px_2px_0_#16130f]">
                    {item.num}
                  </span>
                  <span className="rounded-full border-[1.5px] border-line bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase">
                    Step {item.num}
                  </span>
                </div>
                <h3 className="mb-2.5 text-lg font-bold leading-snug">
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

      {/* Meet Our Qualified Indian Tutors + Fees, Packages, and Scheduling */}
      <section className="border-y-2 border-line bg-lav2 py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-stretch gap-8 px-5 lg:grid-cols-12">
          {/* Meet Our Qualified Indian Tutors inside Layered Mint-Green Pixel Grid Frame */}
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
              className="relative z-10 flex flex-col justify-between rounded-[22px] border-2 border-line bg-white p-7 shadow-[6px_6px_0_#16130f]"
            >
              <div>
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink">
                  <ShieldCheck className="h-4 w-4" />
                  Top STEM Institutes of India
                </span>
                <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                  Meet Our Qualified Indian Tutors
                </h2>
                <p className="mb-4 text-[15px] leading-relaxed text-muted">
                  At Tuitioned, we work with{" "}
                  <a
                    href="https://tuition-ed.com/tutors/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue underline underline-offset-2"
                  >
                    tutors
                  </a>{" "}
                  who are chosen for their subject understanding, teaching
                  ability, and communication style. We recruit tutors from the
                  top STEM institutes of India. Our Indian tutors have
                  experience teaching school students, supporting exam
                  preparation, and delivering one-to-one tuition online.
                  Depending on the subject and level, we aim to match students
                  with tutors who can provide both academic guidance and a
                  supportive learning environment.
                </p>
                <p className="mb-6 text-[15px] leading-relaxed text-muted">
                  For parents, trust matters. That is why tutor quality,
                  reliability, and teaching clarity should always be part of the
                  decision, not just price alone.
                </p>
              </div>

              <div>
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Book Your Free Demo Class</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Fees, Packages, and Scheduling Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.08 }}
            className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-[#FEF08A] p-7 shadow-[6px_6px_0_#16130f] lg:col-span-5"
          >
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold">
                <CalendarClock className="h-3.5 w-3.5 text-[#FF4422]" />
                Plans &amp; Timings
              </span>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight">
                Fees, Packages, and{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Scheduling
                </span>
              </h2>
              <div className="mb-6 space-y-3 text-[14.5px] leading-relaxed text-ink/85">
                <p>
                  We offer flexible tuition options based on the student&apos;s
                  needs, subject, and lesson frequency.
                </p>
                <p>
                  Some parents prefer one lesson per week for ongoing support,
                  while others choose more frequent sessions during exam periods
                  or when a student needs short-term intensive help.
                </p>
                <p>
                  A trial lesson or introductory session can help determine the
                  best starting point. From there, parents can choose a schedule
                  that works for both the student&apos;s academic goals and the
                  family&apos;s routine. Transparent planning and consistent
                  lesson times often lead to better results over time.
                </p>
                <p>
                  For current pricing, package details, and available slots,
                  please contact{" "}
                  <a
                    href="https://tuition-ed.com/book-a-free-trial/?course_name=Mathematics"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue underline underline-offset-2"
                  >
                    Tuitioned
                  </a>{" "}
                  directly.
                </p>
              </div>
            </div>

            <a
              className={`${btnCoral} w-full`}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Book Your Free Slot</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>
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
            {UK_FAQS.map((faq, index) => {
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
                UK Free Trial Lesson
              </div>
              <span className="hidden rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[10px] font-extrabold sm:inline-block">
                1-on-1 Live Classes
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
                  London Parent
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
                  UK Tutor Match
                </span>
              </motion.div>

              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
                KS1 · KS2 · KS3 · GCSE · A-Level
              </span>

              <h2 className="mx-auto max-w-[700px] text-2xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl">
                Book an Online Tutor from India{" "}
                <span className="inline-block bg-[#FF4422] px-2.5 py-0.5 text-white">
                  for the UK
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-[620px] text-[15.5px] leading-relaxed text-muted">
                If your child needs extra support in Maths, English, or another
                school subject, Tuitioned provides the right online tutor from
                India to the UK. Our online classes are designed for students who
                benefit from one-to-one attention, flexible lesson times, and
                structured academic support that fits their level and goals.
              </p>

              <p className="mx-auto mt-3 max-w-[620px] text-[15.5px] leading-relaxed text-muted">
                Whether you are looking for weekly tuition, exam preparation, or
                need help building strong foundations in a difficult subject,
                Tuitioned is ready to support your child with personalised
                online tutoring in the United Kingdom.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Book a Free Trial Lesson</span>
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
                Live one-to-one online tuition from India to K-12 students
                across the United Kingdom in Maths, English, and Science.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">UK Pathways</h4>
              <ul className="space-y-2">
                <li>Primary (KS1 &amp; KS2)</li>
                <li>Key Stage 3</li>
                <li>GCSE &amp; A-Level</li>
                <li>CBSE &amp; ICSE</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Regional Pages</h4>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/online-tutors-from-india-to-uk"
                    className="underline hover:text-white"
                  >
                    UK Students Tutoring
                  </Link>
                </li>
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
                    Book Free Trial Lesson
                  </a>
                </li>
                <li>1-on-1 Live Classes</li>
                <li>Regular Parent Updates</li>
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
