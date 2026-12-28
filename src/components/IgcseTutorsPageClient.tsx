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
  Languages,
  Briefcase,
  FileSpreadsheet,
  Layers,
  CalendarDays,
  Star,
  Award,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "igcse-lime",
    gridBg: "#A3FF66",
    pillText: "Cambridge CAIE & Edexcel",
    subText: "Target A* / Grade 9 across 20+ IGCSE subjects",
    cursorText: "CAIE 0580 · 0625 · 0620",
    cursorBg: "#FF4422",
  },
  {
    id: "igcse-pink",
    gridBg: "#FBCFE8",
    pillText: "Past Paper & ATP Mastery",
    subText: "Mark-scheme phrasing & structured answers",
    cursorText: "Edexcel 4MA1 · 9–1",
    cursorBg: "#1f4fff",
  },
  {
    id: "igcse-sky",
    gridBg: "#BAE6FD",
    pillText: "Core & Extended Tiers",
    subText: "May/June & Oct/Nov exam sessions",
    cursorText: "1-on-1 Live Coaching",
    cursorBg: "#7c3aed",
  },
] as const;

const MARQUEE_ITEMS = [
  "CAMBRIDGE CAIE (A*–G)",
  "PEARSON EDEXCEL (9–1)",
  "IGCSE MATHS (0580 / 0606 / 4MA1)",
  "PHYSICS (0625) & CHEMISTRY (0620)",
  "BIOLOGY (0610) & ENGLISH (0522)",
  "ECONOMICS (0455) & BUSINESS (0450)",
  "ALTERNATIVE TO PRACTICAL (ATP)",
  "CORE & EXTENDED TIERS",
  "MAY/JUNE & OCT/NOV EXAMS",
];

const QUICK_FACTS = [
  {
    label: "Exam Sessions",
    value: "May/June and October/November. Some subjects also offer a February/March session.",
    bg: "bg-[#A3FF66]/45",
  },
  {
    label: "Student Age",
    value: "Typically ages 14–16 (Year 10 & Year 11 / Grade 9 & 10).",
    bg: "bg-[#BAE6FD]/50",
  },
  {
    label: "Recognised In",
    value: "160+ countries. Accepted by top universities in the UK, USA, Australia, Canada, UAE, and more.",
    bg: "bg-[#FEF08A]/70",
  },
  {
    label: "Grading",
    value: "Cambridge: A* to G scale. Edexcel: 9–1 scale. Both with Core and Extended tiers.",
    bg: "bg-[#FBCFE8]/55",
  },
  {
    label: "Subjects Available",
    value: "70+ subjects across Sciences, Humanities, Languages, Business, Arts & Technology.",
    bg: "bg-[#a7f3d0]/50",
  },
  {
    label: "Where It's Taught",
    value: "International schools, private schools, British curriculum schools, and homeschool students worldwide.",
    bg: "bg-lav2",
  },
] as const;

const SUBJECT_TABS = [
  { id: "all", label: "All Categories" },
  { id: "math", label: "Math" },
  { id: "sciences", label: "Sciences" },
  { id: "languages", label: "English & Languages" },
  { id: "humanities", label: "Business & Humanities" },
] as const;

const SUBJECT_CATEGORIES = [
  {
    id: "math",
    title: "Math",
    badge: "Cambridge 0580/0606 · Edexcel 4MA1",
    bg: "bg-[#BAE6FD]/45",
    pill: "#BAE6FD",
    icon: Calculator,
    subjects: ["IGCSE Mathematics", "IGCSE Additional Maths"],
  },
  {
    id: "sciences",
    title: "Sciences",
    badge: "Theory + Paper 6 ATP",
    bg: "bg-[#A3FF66]/40",
    pill: "#A3FF66",
    icon: Microscope,
    subjects: [
      "IGCSE Physics",
      "IGCSE Chemistry",
      "IGCSE Biology",
      "IGCSE Computer Science",
      "IGCSE Environmental Science",
    ],
  },
  {
    id: "languages",
    title: "English & Languages",
    badge: "Writing · Comprehension · Oral",
    bg: "bg-[#FBCFE8]/50",
    pill: "#FBCFE8",
    icon: Languages,
    subjects: [
      "IGCSE English Language",
      "IGCSE English Literature",
      "IGCSE Spanish",
      "IGCSE French",
      "IGCSE German",
      "IGCSE Hindi",
      "IGCSE Arabic",
      "IGCSE Mandarin Chinese",
    ],
  },
  {
    id: "humanities",
    title: "Business & Humanities",
    badge: "Essays · Data Response · Analysis",
    bg: "bg-[#FEF08A]/65",
    pill: "#FEF08A",
    icon: Briefcase,
    subjects: [
      "IGCSE Economics",
      "IGCSE Business Studies",
      "IGCSE Accounting",
      "IGCSE History",
      "IGCSE Geography",
      "IGCSE Sociology",
      "IGCSE Psychology",
      "IGCSE Global Perspectives",
    ],
  },
] as const;

const EXAM_STRUCTURE = [
  {
    title: "Paper Types",
    icon: FileSpreadsheet,
    bg: "bg-[#BAE6FD]/45",
    badge: "Exam Components",
    bullets: [
      "Multiple Choice Papers (Paper 1)",
      "Short Answer & Structured Questions",
      "Extended Response & Essay Papers",
      "Alternative to Practical (ATP)",
      "Coursework & Portfolio submissions",
      "Oral assessment (Languages)",
    ],
  },
  {
    title: "Core vs Extended Tier",
    icon: Layers,
    bg: "bg-[#A3FF66]/40",
    badge: "Grade Ceilings",
    bullets: [
      "Core Tier: Grades C to G available",
      "Extended Tier: Grades A* to E available",
      "Most university-bound students sit Extended",
      "Tutors tailor prep to your specific tier",
      "Tier choice varies by subject and school",
      "Can affect A-Level subject choices",
    ],
  },
  {
    title: "Exam Sessions",
    icon: CalendarDays,
    bg: "bg-[#FBCFE8]/50",
    badge: "Annual Calendar",
    bullets: [
      "May/June — main global session",
      "October/November — second sitting",
      "February/March — select subjects only",
      "Results released 6–8 weeks after exams",
      "Resits available in the next session",
      "Coursework submitted before exam period",
    ],
  },
] as const;

const WHY_CHOOSE_CARDS = [
  {
    title: "Syllabus-Matched Teaching",
    desc: "Every session is built around your child's exact syllabus — Cambridge 0580, 0625, Edexcel 4MA1 and so on. Our tutors teach syllabi that appear in their exam.",
    bg: "bg-[#A3FF66]/35",
  },
  {
    title: "Past Paper & Mark Scheme Practice",
    desc: "Tutors use real Cambridge and Edexcel past papers with mark scheme analysis — so students learn the exact phrasing and structure examiners reward marks for.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    title: "1-on-1 Live Sessions",
    desc: "No pre-recorded videos. Every session is a live, private lesson where the tutor responds to a child's specific questions and gaps in real time.",
    bg: "bg-[#FBCFE8]/50",
  },
  {
    title: "Affordable Tutoring",
    desc: "Our tutors are based in India, which helps keep cost significantly lower than UK, US, or local tutors — while maintaining the same depth of subject knowledge and exam expertise.",
    bg: "bg-[#FEF08A]/65",
  },
  {
    title: "Global Availability",
    desc: "Students in the UAE, UK, USA, Canada, Australia, Singapore, India, and 5+ more countries are already learning with us. Our tutors work around your timezone.",
    bg: "bg-lav2",
  },
  {
    title: "Progress You Can See",
    desc: "Regular feedback reports keep parents informed. Tutors track improvement against IGCSE assessment objectives and adjust the learning plan when needed.",
    bg: "bg-[#a7f3d0]/45",
  },
  {
    title: "STEM Trained Tutors",
    desc: "Many of our tutors hold degrees from India's top engineering and science institutions (IITs, DTU, NIT). They bring genuine subject mastery.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    title: "Flexible Scheduling",
    desc: "Book sessions around school timetables, holidays, and exam periods. Need intensive revision sessions before exams? We can accommodate that too.",
    bg: "bg-[#FEF08A]/65",
  },
  {
    title: "Free Trial — No Commitment",
    desc: "Book a free trial session to meet your tutor, experience our teaching approach, and decide with zero financial risk.",
    bg: "bg-[#A3FF66]/35",
  },
] as const;

const HOW_STEPS = [
  {
    num: "01",
    title: "Book Your Free Trial",
    desc: "Tell us your child’s IGCSE subjects, exam board (Cambridge or Edexcel), and current level. We match you with the right tutor.",
    bg: "bg-[#A3FF66]/35",
  },
  {
    num: "02",
    title: "Diagnostic First Session",
    desc: "Your tutor assesses topic strengths, tier readiness (Core or Extended), and exam technique gaps during a live 1-on-1 trial.",
    bg: "bg-[#FBCFE8]/45",
  },
  {
    num: "03",
    title: "Personalised Learning Plan",
    desc: "We build a structured roadmap mapped directly to your child's exact Cambridge or Edexcel syllabus codes and upcoming school assessments.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    num: "04",
    title: "Regular Live Sessions",
    desc: "Ongoing weekly lessons combining concept mastery, past-paper drills, mark-scheme reviews, and transparent parent progress updates.",
    bg: "bg-[#FEF08A]/55",
  },
] as const;

const DEMANDED_SUBJECTS = [
  {
    title: "Mathematics",
    code: "Cambridge 0580 / 0606 · Edexcel 4MA1",
    desc: "Mathematics is the most requested IGCSE subject worldwide. It is compulsory, it builds cumulatively, and gaps from earlier years compound quickly. Our IGCSE Maths tutors cover Cambridge 0580 (Mathematics) and 0606 (Additional Mathematics), as well as Edexcel 4MA1. Sessions focus on algebra, geometry, number, statistics, and probability — along with structured problem-solving technique for Paper 2 and Paper 4.",
    bg: "bg-[#BAE6FD]/45",
    pill: "#BAE6FD",
  },
  {
    title: "Biology",
    code: "Cambridge 0610 · Edexcel 4BI1",
    desc: "Cambridge 0610 and Edexcel 4BI1 Biology tutoring covers the core topics: cell biology, genetics, ecology, respiration, photosynthesis, and human physiology. Tutors focus on data-response questions, diagram labelling, and command word recognition — the skills that determine whether a student scores 5 or 8 marks on a structured question.",
    bg: "bg-[#A3FF66]/40",
    pill: "#A3FF66",
  },
  {
    title: "Physics",
    code: "Cambridge 0625 · Edexcel 4PH1",
    desc: "Physics is the second most tutored IGCSE subject. Our tutors cover Cambridge 0625 and Edexcel 4PH1 — with particular focus on the Alternative to Practical paper (Paper 6), unit conversions, formula manipulation, and the “explain” and “describe” question types that cost students the most marks.",
    bg: "bg-[#FEF08A]/65",
    pill: "#FEF08A",
  },
  {
    title: "English Language",
    code: "Cambridge 0522 · Edexcel 4EA1",
    desc: "IGCSE English Language (Cambridge 0522 / Edexcel 4EA1) is one of the most nuanced papers. Our tutors specialise in reading comprehension inference, summary writing, directed writing, and the writer’s effect analysis questions that trip up even strong readers. Students learn to structure responses efficiently and write to specific word counts without losing marks.",
    bg: "bg-[#FBCFE8]/50",
    pill: "#FBCFE8",
  },
  {
    title: "Chemistry",
    code: "Cambridge 0620 · Edexcel 4CH1",
    desc: "IGCSE Chemistry (Cambridge 0620 / Edexcel 4CH1) requires a balance of conceptual understanding and precise written answers. Our chemistry tutors are experts at teaching mole calculations, organic chemistry, rates of reaction, and the practical/ATP paper technique that distinguishes a C grade from an A*.",
    bg: "bg-[#a7f3d0]/45",
    pill: "#a7f3d0",
  },
  {
    title: "Economics & Business Studies",
    code: "Cambridge 0455 · Cambridge 0450",
    desc: "For Cambridge 0455 (Economics) and 0450 (Business Studies), our tutors help students master the “evaluate” and “discuss” question types that require structured argument — not just knowledge recall. Sessions cover supply and demand, market structures, business decision-making, and how to write 8-mark and 12-mark answers that score full marks.",
    bg: "bg-lav2",
    pill: "#d9c9ff",
  },
] as const;

const REVIEWS = [
  {
    name: "Madhusudan Yadav",
    date: "2026-02-18",
    text: "This user only left a rating.",
    isRatingOnly: true,
    bg: "bg-white",
  },
  {
    name: "Deepak",
    date: "2025-12-23",
    text: "Excellent",
    isRatingOnly: false,
    bg: "bg-[#A3FF66]/30",
  },
  {
    name: "Abhishek Kesarwani",
    date: "2025-12-23",
    text: "Outstanding platform...Very innovative...Full marks to the team Tuitioned 😀",
    isRatingOnly: false,
    bg: "bg-[#BAE6FD]/35",
  },
  {
    name: "Sam Ninan",
    date: "2025-12-22",
    text: "Great place to learn with an experienced, committed and dedicated tutor.",
    isRatingOnly: false,
    bg: "bg-[#FEF08A]/45",
  },
  {
    name: "Aryan Sharan",
    date: "2025-12-22",
    text: "This user only left a rating.",
    isRatingOnly: true,
    bg: "bg-white",
  },
  {
    name: "Amar Chaudhary",
    date: "2025-11-25",
    text: "Experience teachers, amazing experience.",
    isRatingOnly: false,
    bg: "bg-[#FBCFE8]/40",
  },
  {
    name: "Himanshu Vashistha",
    date: "2025-11-24",
    text: "Superb place led by superb people.. It's fun to see how consistently they deliver strong results for their students.. Enrolling your child at TuitionEd will definitely be a cool decision you make today..",
    isRatingOnly: false,
    bg: "bg-[#a7f3d0]/40",
  },
  {
    name: "Abhishek Kumar",
    date: "2025-10-02",
    text: "Awesome team. Really loved their services and professionalism.",
    isRatingOnly: false,
    bg: "bg-lav2",
  },
  {
    name: "Harsh Prakash",
    date: "2025-05-01",
    text: "Highly recommended",
    isRatingOnly: false,
    bg: "bg-[#FEF08A]/45",
  },
] as const;

const IGCSE_FAQS = [
  {
    q: "Do your tutors know both Cambridge and Edexcel IGCSE?",
    a: "Yes. Our tutors are trained in both CAIE (Cambridge) and Pearson Edexcel IGCSE syllabuses. When booking, simply tell us your exam board and your child’s specific subject code — the tutor will be matched accordingly.",
  },
  {
    q: "When should a child start IGCSE tutoring?",
    a: "Many students begin at the start of Year 10 (Grade 9) to keep cumulative topics like Maths, Physics, and Chemistry strong from day one. Others start in Year 11 for targeted past-paper practice and mark-scheme preparation ahead of May/June or October/November exams.",
  },
  {
    q: "My child is sitting Core tier. Can you help?",
    a: "Yes. Whether your child is entered for the Core tier (grades C–G) or Extended tier (grades A*–E), tutors tailor lessons, pace, and past-paper practice to match their exact tier syllabus.",
  },
  {
    q: "How many sessions per week does my child need?",
    a: "Most students take 1 to 2 live sessions per week per subject for steady school support, and step up to 3+ sessions during mock exams or intensive revision windows.",
  },
  {
    q: "Are your tutors qualified to teach IGCSE internationally?",
    a: "Yes. Many hold degrees from top Indian STEM institutions (IITs, DTU, NIT) and teach students across the UAE, UK, USA, Canada, Australia, Singapore, India, and 5+ more countries using official CAIE and Edexcel syllabus specifications.",
  },
  {
    q: "Can you help with the Alternative to Practical (ATP) paper?",
    a: "Yes. Our Physics (0625 / 4PH1), Chemistry (0620 / 4CH1), and Biology (0610 / 4BI1) tutors specifically coach Paper 6 / ATP experimental design, variable identification, graph plotting, and error-analysis questions.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function IgcseTutorsPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeSubjectTab, setActiveSubjectTab] = useState<string>("all");
  const [showAllReviews, setShowAllReviews] = useState(false);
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
  const visibleCategories =
    activeSubjectTab === "all"
      ? SUBJECT_CATEGORIES
      : SUBJECT_CATEGORIES.filter((c) => c.id === activeSubjectTab);
  const visibleReviews = showAllReviews ? REVIEWS : REVIEWS.slice(0, 6);

  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
      {/* Shared Sticky Navbar */}
      <Navbar />

      {/* Dark Editorial Hero with Auto-Cycling Pixel-Grid Showcase */}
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
            <span className="text-lav">Online IGCSE Tutors</span>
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
                  CAMBRIDGE CAIE &amp; EDEXCEL
                </span>
                <span>Target A* &amp; Grade 9</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="mt-4 mb-5 text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[52px]"
              >
                Expert IGCSE Online Tutors—{" "}
                <span className="font-serif italic font-normal text-lav">
                  Live &amp; 1-on-1 Tuition
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="mb-7 max-w-[650px] text-[16px] leading-relaxed text-[#c9d1cb]"
              >
                Our experienced tutors deliver structured, exam-focused live
                sessions in IGCSE subjects — helping students across 10+
                countries reach A* and A grades across Cambridge CAIE and
                Pearson Edexcel.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18 }}
                className="mb-8 flex flex-wrap gap-3.5"
              >
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Book a Free Trial Session</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a className={btnLav} href="#igcse-subjects">
                  Explore 20+ Subjects
                </a>
              </motion.div>

              <div className="grid max-w-[660px] grid-cols-2 gap-4 border-t border-white/15 pt-6 sm:grid-cols-5">
                <div>
                  <b className="block text-2xl font-bold text-lav">4.9/5</b>
                  <small className="text-xs font-medium text-[#9aa59e]">
                    Parent Rating
                  </small>
                </div>
                <div>
                  <b className="block text-2xl font-bold text-lav">315+</b>
                  <small className="text-xs font-medium text-[#9aa59e]">
                    Verified Tutors
                  </small>
                </div>
                <div>
                  <b className="block text-2xl font-bold text-lav">20+</b>
                  <small className="text-xs font-medium text-[#9aa59e]">
                    IGCSE Subjects
                  </small>
                </div>
                <div>
                  <b className="block text-2xl font-bold text-lav">2</b>
                  <small className="text-xs font-medium text-[#9aa59e]">
                    Exam Boards
                  </small>
                </div>
                <div>
                  <b className="block text-2xl font-bold text-lav">10+</b>
                  <small className="text-xs font-medium text-[#9aa59e]">
                    Countries
                  </small>
                </div>
              </div>
            </div>

            {/* Right Cycling Pixel-Grid IGCSE Showcase */}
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
                    alt="Online IGCSE Tutors Cambridge CAIE and Edexcel"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Year 10 &amp; Year 11 · Ages 14–16
                  </div>
                  <h2 className="mb-4 text-xl font-bold leading-snug tracking-tight">
                    Exam-Focused 1-on-1 Coaching
                  </h2>
                  <ul className="mb-5 space-y-2.5 text-sm font-medium">
                    <li className="flex items-start gap-2.5">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px] border-line bg-[#A3FF66] text-[11px] font-extrabold">
                        ✓
                      </span>
                      <span>Exact CAIE &amp; Edexcel syllabus codes</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px] border-line bg-[#BAE6FD] text-[11px] font-extrabold">
                        ✓
                      </span>
                      <span>Official past papers &amp; mark-scheme drills</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px] border-line bg-[#FBCFE8] text-[11px] font-extrabold">
                        ✓
                      </span>
                      <span>Paper 6 ATP &amp; Core / Extended tailoring</span>
                    </li>
                  </ul>
                  <div className="rounded-xl border-[1.5px] border-line bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink">
                    {scene.subText}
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
          Recognised Across 160+ Countries · Foundation for A-Levels, IB &amp; AP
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

      {/* What is the IGCSE? (Narrative + Graph-Paper Fact Canvas) */}
      <section className="py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-center gap-10 px-5 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-6"
          >
            <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Global Qualification Guide
            </div>
            <h2 className="mb-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              What is the{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                IGCSE?
              </span>
            </h2>

            <div className="space-y-4 text-[15.5px] leading-relaxed text-muted">
              <p>
                The International General Certificate of Secondary Education
                (IGCSE) is the world&apos;s most popular international
                qualification for students aged 14–16 (Year 10 and Year 11). It
                is recognised and respected by universities in over 160
                countries.
              </p>
              <p>
                The IGCSE is designed for international learners, unlike a
                standard GCSE — which is UK-centric. IGCSE offers a broader,
                more globally relevant curriculum and is widely taught in private
                schools, international schools, and British curriculum schools
                worldwide.
              </p>
              <p>
                Students typically sit IGCSE exams in the May/June and
                October/November sessions. Results are graded from A* to G
                (Cambridge) or 9 to 1 (Edexcel), with A* / Grade 9 being the
                highest.
              </p>
              <p>
                Strong IGCSE performance is the foundation for A-Levels, IB
                Diploma, AP courses, and university admissions — making expert
                tutoring at this stage genuinely impactful.
              </p>
            </div>

            <div className="mt-7">
              <a
                className={btnCoral}
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Claim a Free IGCSE Demo</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>

          {/* Right Graph-Paper Key Facts Canvas */}
          <div className="lg:col-span-6">
            <div className="bg-graph-paper relative overflow-hidden rounded-[24px] border-2 border-line p-6 shadow-[7px_7px_0_#16130f] sm:p-7">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {QUICK_FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className={`rounded-2xl border-2 border-line p-4 shadow-[3px_3px_0_#16130f] ${fact.bg}`}
                  >
                    <div className="mb-1 text-xs font-extrabold uppercase tracking-wider text-ink">
                      {fact.label}
                    </div>
                    <p className="text-[13px] leading-snug font-medium text-ink/85">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cambridge CAIE and Edexcel IGCSE */}
      <section className="border-y-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[760px]">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              2 Major Examination Boards
            </div>
            <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              Cambridge CAIE and{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Edexcel IGCSE
              </span>
            </h2>
            <p className="text-[16.5px] leading-relaxed text-muted">
              Our tutors are trained in both major IGCSE examination boards — so
              lessons are always matched to your child&apos;s exact syllabus,
              paper structure, and mark scheme.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-[22px] border-2 border-line bg-[#BAE6FD]/45 p-7 shadow-[6px_6px_0_#16130f]"
            >
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#BAE6FD] px-3 py-1 text-xs font-extrabold text-ink">
                <Award className="h-3.5 w-3.5" />
                A* to G Scale · 160+ Countries
              </span>
              <h3 className="mb-3 text-2xl font-bold">
                Cambridge IGCSE (CAIE)
              </h3>
              <p className="text-[15px] leading-relaxed text-muted">
                The Cambridge Assessment International Education (CAIE) IGCSE is
                the most widely taken international qualification in the world,
                offered by the University of Cambridge. It is available in 160+
                countries with May/June and October/November exam sessions. Our
                tutors work directly from the Cambridge syllabus documents, use
                official past papers, and follow the Cambridge mark scheme so
                students understand exactly how marks are awarded.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.08 }}
              className="rounded-[22px] border-2 border-line bg-[#A3FF66]/35 p-7 shadow-[6px_6px_0_#16130f]"
            >
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink">
                <Award className="h-3.5 w-3.5" />
                9–1 Grading System
              </span>
              <h3 className="mb-3 text-2xl font-bold">
                Edexcel International GCSE (Pearson)
              </h3>
              <p className="text-[15px] leading-relaxed text-muted">
                The Pearson Edexcel International GCSE is the second major IGCSE
                board, popular in the UK, UAE, and across South and Southeast
                Asia. It uses a 9–1 grading system aligned with the reformed UK
                GCSE structure. Tutors are familiar with the Edexcel
                specification, the 9–1 grade boundaries, and the specific
                question style differences between Edexcel and Cambridge papers.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* IGCSE Subjects Our Tutors Teach */}
      <section id="igcse-subjects" className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[620px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Cambridge &amp; Edexcel Full Coverage
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
                IGCSE Subjects Our Tutors{" "}
                <span className="font-serif italic font-normal">Teach</span>
              </h2>
              <p className="text-[16.5px] leading-relaxed text-muted">
                Tuitioned tutors cover the full IGCSE subject range for both
                Cambridge and Edexcel — from Math, Science, and English to
                Humanities and Languages.
              </p>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full border-2 border-line bg-white p-1.5 shadow-[4px_4px_0_#16130f]"
              role="tablist"
              aria-label="IGCSE Subject Categories"
            >
              {SUBJECT_TABS.map((tab) => {
                const isActive = activeSubjectTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSubjectTab(tab.id)}
                    className={`relative cursor-pointer rounded-full px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="igcseSubjectPill"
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
              key={activeSubjectTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className={`grid grid-cols-1 gap-6 ${
                visibleCategories.length === 1
                  ? "max-w-[540px]"
                  : "md:grid-cols-2 lg:grid-cols-4"
              }`}
            >
              {visibleCategories.map((cat) => {
                const IconComp = cat.icon;
                return (
                  <div
                    key={cat.id}
                    className={`flex flex-col rounded-[18px] border-2 border-line p-5 shadow-[5px_5px_0_#16130f] ${cat.bg}`}
                  >
                    <span
                      className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full border-[1.5px] border-line px-2.5 py-0.5 text-[11px] font-extrabold text-ink"
                      style={{ backgroundColor: cat.pill }}
                    >
                      <IconComp className="h-3.5 w-3.5" />
                      {cat.badge}
                    </span>
                    <h3 className="mb-3 text-xl font-bold">{cat.title}</h3>
                    <ul className="space-y-1.5 text-sm font-medium text-ink/90">
                      {cat.subjects.map((sub) => (
                        <li key={sub} className="flex items-start gap-2">
                          <span className="text-[#FF4422]">•</span>
                          <span>{sub}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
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
              <span>Connect With an IGCSE Tutor</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* How IGCSE Exams Are Structured */}
      <section className="border-y-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[760px]">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Paper Types · Tiers · Sessions
            </div>
            <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              How IGCSE Exams Are{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Structured
              </span>
            </h2>
            <p className="text-[16.5px] leading-relaxed text-muted">
              Understanding the exam format is the first step to scoring well.
              Our tutors work with each student specifically on their paper
              types, marking criteria, and examiner expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {EXAM_STRUCTURE.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className={`rounded-[20px] border-2 border-line p-6 shadow-[5px_5px_0_#16130f] ${card.bg}`}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border-2 border-line bg-white shadow-[2px_2px_0_#16130f]">
                      <Icon className="h-5 w-5 text-[#FF4422]" />
                    </span>
                    <span className="rounded-full border-[1.5px] border-line bg-white px-2.5 py-0.5 text-[11px] font-extrabold">
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="mb-3 text-xl font-bold">{card.title}</h3>
                  <ul className="space-y-2 text-sm font-medium text-ink/90">
                    {card.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="text-[#FF4422]">✓</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Students Choose Tuitioned Tutors for IGCSE (Layered Mint-Green Frame Grid) */}
      <section className="border-b-2 border-line bg-lav2 py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-[680px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Exam Advantage Across 10+ Countries
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                Why Students Choose Tuitioned Tutors for{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  IGCSE
                </span>
              </h2>
              <p className="text-[16px] leading-relaxed text-muted">
                We combine deep IGCSE syllabus knowledge with the affordability
                of India&apos;s top tutors — giving students an advantage in
                their exams.
              </p>
            </div>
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

          <div className="relative p-3 sm:p-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-3xl border-2 border-line/20"
              style={{
                backgroundColor: "#d1fae5",
                backgroundImage:
                  "linear-gradient(to right, rgba(16,185,129,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.22) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
            />
            <div className="relative z-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_CHOOSE_CARDS.map((card, idx) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: (idx % 3) * 0.05 }}
                  whileHover={{ y: -4 }}
                  className={`rounded-[18px] border-2 border-line bg-white p-5 shadow-[4px_4px_0_#16130f] ${card.bg}`}
                >
                  <div className="mb-2 flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#FF4422]" />
                    <h3 className="text-lg font-bold leading-snug">
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-[14px] leading-relaxed text-muted">
                    {card.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How IGCSE Tutoring Works at Tuitioned */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="max-w-[760px]">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Structured 4-Step Method
            </div>
            <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              How IGCSE Tutoring Works at{" "}
              <span className="font-serif italic font-normal">Tuitioned</span>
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

      {/* The Most Demanded IGCSE Subjects */}
      <section className="border-y-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[760px]">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Syllabus Codes &amp; Mark-Scheme Focus
            </div>
            <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              The Most Demanded{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                IGCSE Subjects
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DEMANDED_SUBJECTS.map((subj, idx) => (
              <motion.div
                key={subj.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
                whileHover={{ y: -4 }}
                className={`flex flex-col rounded-[20px] border-2 border-line p-6 shadow-[5px_5px_0_#16130f] ${subj.bg}`}
              >
                <span
                  className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full border-[1.5px] border-line px-3 py-0.5 text-[11px] font-extrabold text-ink"
                  style={{ backgroundColor: subj.pill }}
                >
                  <BookOpen className="h-3 w-3" />
                  {subj.code}
                </span>
                <h3 className="mb-2.5 text-xl font-bold">{subj.title}</h3>
                <p className="text-[14px] leading-relaxed text-muted">
                  {subj.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Reviews | 4.9 Ratings (Verified by Trustindex) */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border-2 border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold">
                <Star className="h-3.5 w-3.5 fill-ink text-ink" />
                <span>Verified by Trustindex · 4.9 Ratings</span>
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
                Our Reviews{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  4.9 / 5.0
                </span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowAllReviews((prev) => !prev)}
              className={btnLav}
            >
              {showAllReviews ? "Show fewer reviews" : "Load more"}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleReviews.map((review) => (
              <motion.div
                key={`${review.name}-${review.date}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                className={`flex flex-col justify-between rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${review.bg}`}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-[#FF4422]">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className="h-4 w-4 fill-[#FF4422] text-[#FF4422]"
                        />
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-muted">
                      {review.date}
                    </span>
                  </div>
                  <p
                    className={`mb-4 text-[14.5px] leading-relaxed ${
                      review.isRatingOnly
                        ? "italic text-muted"
                        : "font-medium text-ink"
                    }`}
                  >
                    {review.text}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-black/10 pt-3">
                  <span className="text-sm font-bold text-ink">
                    {review.name}
                  </span>
                  <span className="text-[11px] font-bold text-muted">
                    Verified ✓
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* IGCSE Tutoring — Common Questions */}
      <section id="faq" className="border-t-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="text-center">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Common Questions
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              IGCSE Tutoring —{" "}
              <span className="font-serif italic font-normal">
                Common Questions
              </span>
            </h2>
          </div>

          <div className="mx-auto mt-9 max-w-[780px] space-y-3">
            {IGCSE_FAQS.map((faq, index) => {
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
                IGCSE Free Trial Session
              </div>
              <span className="hidden rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[10px] font-extrabold sm:inline-block">
                Cambridge &amp; Edexcel
              </span>
            </div>

            <div className="relative px-6 py-10 text-center sm:px-12 sm:py-12">
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
                Year 10 &amp; Year 11 · Zero Commitment
              </span>

              <h2 className="mx-auto max-w-[700px] text-2xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl">
                Connect With a{" "}
                <span className="inline-block bg-[#FF4422] px-2.5 py-0.5 text-white">
                  Top IGCSE Tutor
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-[560px] text-[16px] leading-relaxed text-muted">
                Book a free, no-obligation trial session today. Meet your tutor
                and experience a live lesson.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Book a Free IGCSE Trial Session</span>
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
                Live 1-on-1 online IGCSE tuition across Cambridge CAIE and
                Pearson Edexcel subjects for students in 10+ countries.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Top IGCSE Codes</h4>
              <ul className="space-y-2">
                <li>Maths 0580 / 0606 / 4MA1</li>
                <li>Physics 0625 / 4PH1</li>
                <li>Chemistry 0620 / 4CH1</li>
                <li>Biology 0610 &amp; English 0522</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Programs</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/igcse-tutors" className="underline hover:text-white">
                    Online IGCSE Tutors
                  </Link>
                </li>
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
                    href="/online-tutors-from-india-to-usa"
                    className="underline hover:text-white"
                  >
                    USA Math Tutoring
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
                  <Link
                    href="/online-tutors-from-india-to-australia"
                    className="underline hover:text-white"
                  >
                    Australia Tutoring
                  </Link>
                </li>
                <li>
                  <Link href="/us-curriculum" className="underline hover:text-white">
                    US Curriculum Guide
                  </Link>
                </li>
                <li>
                  <Link href="/math" className="underline hover:text-white">
                    Online Math &amp; Algebra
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
                    Book Free IGCSE Trial
                  </a>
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
                <li>Cambridge &amp; Edexcel Aligned</li>
                <li>Core &amp; Extended Support</li>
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
