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
  GraduationCap,
  Award,
  Globe2,
  DollarSign,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "au-lime",
    gridBg: "#A3FF66",
    accentBg: "#FBCFE8",
    pillText: "From $12 AUD/hr",
    subText: "Up to 80% below local rates",
    cursorText: "Australian Mentor",
    cursorBg: "#FF4422",
  },
  {
    id: "au-pink",
    gridBg: "#FBCFE8",
    accentBg: "#FEF08A",
    pillText: "VCE · HSC · QCE · ATAR",
    subText: "All 8 states & territories",
    cursorText: "B.Ed / M.Ed Certified",
    cursorBg: "#1f4fff",
  },
  {
    id: "au-sky",
    gridBg: "#BAE6FD",
    accentBg: "#A3FF66",
    pillText: "NAPLAN Years 3, 5, 7 & 9",
    subText: "After-school & weekend slots",
    cursorText: "1-on-1 Live Class",
    cursorBg: "#7c3aed",
  },
] as const;

const MARQUEE_ITEMS = [
  "FROM $12 AUD/HR",
  "B.ED & M.ED CERTIFIED",
  "AUSTRALIAN CURRICULUM (ACARA)",
  "VCE · HSC · QCE · WACE · SACE",
  "NAPLAN YEARS 3, 5, 7 & 9",
  "OC & SELECTIVE SCHOOL PREP",
  "ATAR 0.00–99.95 COACHING",
  "CBSE · ICSE · IB · IGCSE",
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: "💲",
    title: "Unbeatable Value",
    body: "Our online tuition from India with highly qualified tutors starts at just $12 AUD/hr. Excellent quality education, fraction of the cost.",
    bg: "bg-[#A3FF66]/40",
    pill: "#A3FF66",
  },
  {
    icon: "🎓",
    title: "Highly Qualified Tutors",
    body: "All tutors from India hold Bachelor's or Master's degrees with teaching certifications (B.Ed, M.Ed). They have 3+ years of experience teaching international students and training in Australian education standards.",
    bg: "bg-[#BAE6FD]/45",
    pill: "#BAE6FD",
  },
  {
    icon: "🎯",
    title: "Personalized One-to-One Tuitions",
    body: "Each student receives individual attention tailored to their learning pace. Tutors create customized lesson plans based on specific needs. Regular progress reports keep parents informed about academic development.",
    bg: "bg-[#FEF08A]/60",
    pill: "#FEF08A",
  },
  {
    icon: "📚",
    title: "Multi-Curriculum Expertise",
    body: "Our Indian tutors are trained in the Australian Curriculum (all states), CBSE, ICSE, IB, IGCSE, and Cambridge programs. They also prepare students for NAPLAN, OC tests, Selective School exams, and scholarship assessments.",
    bg: "bg-[#FBCFE8]/50",
    pill: "#FBCFE8",
  },
  {
    icon: "🔎",
    title: "Transparent",
    body: "Regular progress updates, open communication and clear pricing with no hidden fees.",
    bg: "bg-[#a7f3d0]/50",
    pill: "#a7f3d0",
  },
  {
    icon: "🕒",
    title: "Flexible Scheduling",
    body: "Sessions are available after school hours and on weekends. Students learn from home without commuting. Rescheduling options accommodate family schedule changes and unexpected commitments.",
    bg: "bg-lav2",
    pill: "#d9c9ff",
  },
] as const;

const SUBJECT_OFFERS = [
  {
    title: "Math Tutoring from India to Australia",
    titleHref: "https://new.tuition-ed.com/math-programs",
    ctaLabel: "Book Math Program",
    ctaHref: "https://new.tuition-ed.com/math-programs",
    img: "/illustrations/mathematics-animate.svg",
    imgAlt: "Math Tutoring from India to Australia",
    cardBg: "bg-[#A3FF66]/35",
    intro: "Our Indian math tutors help students master:",
    topics: [
      { label: "Elementary Math", detail: "Number sense, arithmetic, fractions, decimals" },
      { label: "Middle School", detail: "Algebra, geometry, statistics, probability" },
      { label: "High School", detail: "Advanced algebra, calculus, trigonometry, functions" },
      { label: "Exam Prep", detail: "NAPLAN mathematics, Selective School test prep, scholarship exams" },
    ],
    footer:
      "Perfect for students struggling with concepts OR those seeking acceleration. Every lesson tracks your child's school syllabus — from Year 7 algebra through to senior courses such as VCE Mathematical Methods and HSC Mathematics Extension.",
  },
  {
    title: "English Tutoring from India",
    titleHref: "https://tuition-ed.com/k-12-tutoring/english/",
    ctaLabel: "Book English Demo",
    ctaHref: "https://new.tuition-ed.com/get-a-free-trial",
    img: "/illustrations/english-teacher-animate.svg",
    imgAlt: "English Tutoring from India",
    cardBg: "bg-[#BAE6FD]/45",
    intro: "Comprehensive English tuition covering:",
    topics: [
      { label: "Reading Comprehension", detail: "Text analysis, inference skills, critical thinking" },
      { label: "Writing", detail: "Essays, creative writing, grammar, vocabulary building" },
      { label: "Literature", detail: "Text analysis, Shakespeare, modern literature" },
      { label: "Communication", detail: "Public speaking, presentation skills, debate" },
    ],
    footer:
      "Aligned with Australian English curriculum standards. Students get syllabus-specific support for their state's English course — text study, analytical essays and exam writing for VCE, HSC and other state certificates.",
  },
  {
    title: "Science Tutoring from India",
    titleHref: "https://tuition-ed.com/k-12-tutoring/science/",
    ctaLabel: "Book Science Demo",
    ctaHref: "https://new.tuition-ed.com/get-a-free-trial",
    img: "/illustrations/chemistry-lab-animate.svg",
    imgAlt: "Science Tutoring from India",
    cardBg: "bg-[#FBCFE8]/45",
    intro: "Expert science tutors specializing in:",
    topics: [
      { label: "Biology", detail: "Cell biology, genetics, ecology, human body systems" },
      { label: "Chemistry", detail: "Atomic structure, reactions, organic chemistry, periodic table" },
      { label: "Physics", detail: "Mechanics, electricity, magnetism, waves, thermodynamics" },
      { label: "Integrated Science", detail: "Cross-disciplinary concepts and real-world applications" },
    ],
    footer:
      "Practical explanations with visual aids and experiments. Senior students can request individual science subjects — Physics, Chemistry or Biology — matched to their school lesson within VCE, HSC, QCE, WACE or SACE.",
  },
] as const;

const AU_STATES = [
  { state: "Victoria", cert: "VCE — Victorian Certificate of Education", board: "VCAA", bg: "bg-[#A3FF66]/40" },
  { state: "New South Wales", cert: "HSC — Higher School Certificate", board: "NESA", bg: "bg-white" },
  { state: "Queensland", cert: "QCE — Queensland Certificate of Education", board: "QCAA", bg: "bg-[#FEF08A]/65" },
  { state: "Western Australia", cert: "WACE — Western Australian Certificate of Education", board: "SCSA", bg: "bg-[#BAE6FD]/50" },
  { state: "South Australia", cert: "SACE — South Australian Certificate of Education", board: "SACE Board of SA", bg: "bg-[#FBCFE8]/50" },
  { state: "Tasmania", cert: "TCE — Tasmanian Certificate of Education", board: "TASC", bg: "bg-white" },
  { state: "ACT", cert: "ACT Senior Secondary Certificate", board: "BSSS", bg: "bg-lav2" },
  { state: "Northern Territory", cert: "NTCET — NT Certificate of Education and Training", board: "SACE-aligned", bg: "bg-[#a7f3d0]/45" },
] as const;

const ATAC_BODIES = [
  { state: "Victoria", body: "VTAC" },
  { state: "NSW & ACT", body: "UAC" },
  { state: "Queensland", body: "QTAC" },
  { state: "Western Australia", body: "TISC" },
  { state: "SA & NT", body: "SATAC" },
] as const;

const BOARD_TABS = [
  { id: "all", label: "All Boards" },
  { id: "au", label: "Australian Curriculum" },
  { id: "cbse", label: "CBSE & ICSE" },
  { id: "ib", label: "IB & IGCSE" },
] as const;

const SCREENING_STEPS = [
  { num: "01", title: "Background verification", desc: "Every tutor is verified before they can teach on the platform.", bg: "bg-[#A3FF66]/40" },
  { num: "02", title: "Credential checking", desc: "Degrees and teaching certificates (B.Ed, M.Ed) are checked for each tutor.", bg: "bg-[#BAE6FD]/45" },
  { num: "03", title: "Demo teaching evaluation", desc: "Candidates teach a sample lesson before being approved for students.", bg: "bg-[#FEF08A]/65" },
  { num: "04", title: "Ongoing performance reviews", desc: "Teaching quality is reviewed continuously after tutors start.", bg: "bg-[#FBCFE8]/45" },
] as const;

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Free Assessment and complimentary trial session",
    desc: "Parents book a free session so their child can meet a tutor and try our platform.",
    bg: "bg-[#A3FF66]/35",
  },
  {
    step: "02",
    title: "Meet the Tutor",
    desc: "The tutor sees what your child knows, finds out what they need help with, and talks about your goals.",
    bg: "bg-[#FBCFE8]/45",
  },
  {
    step: "03",
    title: "Get a Custom Plan",
    desc: "Your assigned tutor creates a personalized learning plan. It matches their school curriculum, exam objectives and learning style.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    step: "04",
    title: "Start Live One-to-One Tutoring Sessions",
    desc: "Your child attends live online tutoring sessions with the same tutor.",
    bg: "bg-[#FEF08A]/55",
  },
  {
    step: "05",
    title: "Progress Tracking",
    desc: "Parents receive regular updates on lessons covered and concept improvements.",
    bg: "bg-lav2",
  },
] as const;

const AU_FAQS = [
  {
    q: "Do your tutors know the Australian Curriculum?",
    a: "Absolutely! Our online tutors undergo specialized training in Australian educational standards, including state-specific requirements for NSW, VIC, QLD, WA, SA, TAS, ACT, and NT.",
  },
  {
    q: "Can you help with NAPLAN preparation?",
    a: "Yes. Our dedicated NAPLAN programs for Years 3, 5, 7, and 9 include practice tests, time management strategies, question analysis techniques, and focused skill-building across reading, writing, language conventions, and numeracy.",
  },
  {
    q: "How much does online tuition from India cost compared to Australian tutors?",
    a: "Rates start at $12 AUD per hour — up to 80% below typical local Australian tutoring rates — while connecting your child with B.Ed. or M.Ed. certified tutors.",
  },
  {
    q: "Can we pause or reschedule sessions?",
    a: "Yes. Sessions run in Australian after-school hours and on weekends, and flexible rescheduling options accommodate family schedule changes and unexpected commitments.",
  },
  {
    q: "How do you screen your tutors?",
    a: "Every tutor passes a four-step screening process before joining: background verification, credential checking (Bachelor's/Master's degree with B.Ed or M.Ed), demo teaching evaluation, and ongoing performance reviews.",
  },
  {
    q: "What if we're not satisfied with a tutor?",
    a: "If a tutor isn't the right fit, our satisfaction guarantee rematches your child with a new tutor at no additional cost.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function AustraliaTutorsPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeBoard, setActiveBoard] = useState<string>("all");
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
    <div className="min-h-screen bg-cream text-ink font-sans">
      {/* Shared Sticky Navbar with Animated Mega-Menu */}
      <Navbar />

      {/* Hero Section (Matching Home Theme + Auto-Cycling Jasper Pixel-Grid Stage) */}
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
                AUSTRALIA
              </span>
              <span>Online Tutors From India to Australia</span>
              <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="mt-4 mb-5 text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[52px]"
            >
              Affordable Online Tuition in Math, English and Science for{" "}
              <span className="font-serif italic font-normal text-lav">
                Australian Students
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="mb-3.5 max-w-[650px] text-[15.5px] leading-relaxed text-[#c9d1cb]"
            >
              Tuitioned connects Australian students with qualified online tutors
              from India, delivering world class online tuition from India to
              Australia at affordable costs. Our expert Indian tutors specialize
              in{" "}
              <a
                href="https://new.tuition-ed.com/math-programs"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-lav underline underline-offset-4"
              >
                Mathematics
              </a>
              , English, and Science across all major curricula, including the
              Australian Curriculum in every state and territory — through to
              senior secondary pathways such as VCE, HSC, QCE, WACE and SACE —
              plus CBSE, ICSE, IB, and IGCSE.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="mb-7 max-w-[650px] text-[15.5px] leading-relaxed text-[#c9d1cb]"
            >
              Whether your child needs help with homework, exam preparation, or
              wants to build conceptual mastery, our{" "}
              <a
                href="https://tuition-ed.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-lav underline underline-offset-4"
              >
                online tutoring services
              </a>{" "}
              from India provide personalized one-to-one sessions from
              Kindergarten to Year 12, scheduled after-school hours.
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
                <span>Book a Free Assessment</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a className={btnLav} href="#subjects">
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

          {/* Right Highlight Card + Auto-Cycling Pixel-Grid Backdrop */}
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
              <div className="relative h-40 border-b-2 border-line bg-white">
                <img
                  src="/flags/australia.png"
                  alt="Australia Flag"
                  className="h-full w-full object-cover"
                />
                <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                  {scene.pillText}
                </span>
              </div>
              <div className="p-6">
                <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                  Australia · Kindergarten to Year 12
                </div>
                <h2 className="mb-4 text-xl font-bold leading-snug tracking-tight">
                  Built for Australian School Pathways
                </h2>
                <ul className="mb-5 space-y-2.5 text-sm font-medium">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px] border-line bg-[#A3FF66] text-[11px] font-extrabold">
                      ✓
                    </span>
                    <span>B.Ed / M.Ed certified subject specialists</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px] border-line bg-[#BAE6FD] text-[11px] font-extrabold">
                      ✓
                    </span>
                    <span>VCE, HSC, QCE, WACE, SACE &amp; ATAR alignment</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px] border-line bg-[#FBCFE8] text-[11px] font-extrabold">
                      ✓
                    </span>
                    <span>NAPLAN, OC &amp; Selective School preparation</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px] border-line bg-[#FEF08A] text-[11px] font-extrabold">
                      ✓
                    </span>
                    <span>Australian after-school &amp; weekend sessions</span>
                  </li>
                </ul>
                <div className="rounded-xl border-[1.5px] border-line bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink">
                  {scene.subText} · <b>From $12 AUD/hr</b>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </header>

      {/* Infinite Framer Motion Marquee */}
      <div className="overflow-hidden border-y-2 border-line bg-white py-5">
        <div className="mx-auto mb-3 max-w-[1120px] px-5 text-center text-xs font-extrabold uppercase tracking-widest text-muted">
          Trusted by families across every Australian state &amp; territory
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

      {/* What Are Online Tutors from India? + Interactive Graph-Paper Canvas */}
      <section className="py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-center gap-10 px-5 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-6"
          >
            <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Live 1-on-1 Tutoring Overview
            </div>
            <h2 className="mb-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              What Are Online Tutors{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                from India?
              </span>
            </h2>
            <p className="mb-6 text-base leading-relaxed text-muted">
              Online tutors from India are qualified teachers based in India who
              teach Australian students in live, one-to-one video sessions. Every
              Tuitioned tutor holds a Bachelor&apos;s or Master&apos;s degree
              with a B.Ed. or M.Ed. teaching certification, completes training in
              Australian education standards and follows your child&apos;s
              school curriculum — Australian, CBSE, ICSE, IB or IGCSE. Sessions
              run in Australian after-school hours and on weekends, and rates
              start at 12 AUD per hour — up to 80% below typical local
              Australian tutoring rates.
            </p>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl border-2 border-line bg-[#A3FF66]/40 p-4 shadow-[4px_4px_0_#16130f]">
                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-ink" />
                <div>
                  <b className="block text-sm font-bold">B.Ed / M.Ed certified</b>
                  <small className="text-xs text-muted">
                    Bachelor&apos;s &amp; Master&apos;s degree educators
                  </small>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border-2 border-line bg-[#BAE6FD]/45 p-4 shadow-[4px_4px_0_#16130f]">
                <Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-ink" />
                <div>
                  <b className="block text-sm font-bold">
                    Tutors Trained in Australian Curricula
                  </b>
                  <small className="text-xs text-muted">
                    Australian, CBSE, ICSE, IB &amp; IGCSE
                  </small>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border-2 border-line bg-[#FBCFE8]/45 p-4 shadow-[4px_4px_0_#16130f]">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-ink" />
                <div>
                  <b className="block text-sm font-bold">
                    Australian after-school hours
                  </b>
                  <small className="text-xs text-muted">
                    Weekday evenings &amp; weekend availability
                  </small>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border-2 border-line bg-[#FEF08A]/70 p-4 shadow-[4px_4px_0_#16130f]">
                <DollarSign className="mt-0.5 h-5 w-5 shrink-0 text-ink" />
                <div>
                  <b className="block text-sm font-bold">From 12 AUD/hr</b>
                  <small className="text-xs text-muted">
                    Up to 80% below typical local rates
                  </small>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Graph-Paper Interactive Canvas with Multiplayer Cursors */}
          <div className="lg:col-span-6">
            <div className="bg-graph-paper relative min-h-[380px] overflow-hidden rounded-[24px] border-2 border-line p-6 shadow-[7px_7px_0_#16130f] sm:p-8">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="relative z-10 max-w-[270px] rounded-2xl border-2 border-line bg-white p-4 shadow-[4px_4px_0_#16130f]"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[10px] font-extrabold">
                    AUSTRALIA LIVE
                  </span>
                  <span className="text-[11px] font-bold text-muted">
                    4:30 PM AEST
                  </span>
                </div>
                <div className="mb-2 overflow-hidden rounded-xl border-[1.5px] border-line">
                  <img
                    src="/online-tutoring.png"
                    alt="Australian student in 1-on-1 live online class"
                    className="h-28 w-full object-cover"
                  />
                </div>
                <b className="block text-sm">Year 9 Algebra &amp; NAPLAN</b>
                <span className="text-xs text-muted">
                  1-on-1 interactive whiteboard
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: 0.1 }}
                className="relative z-20 mt-4 ml-auto max-w-[260px] rounded-2xl border-2 border-line bg-[#FEF08A] p-4 shadow-[4px_4px_0_#16130f]"
              >
                <div className="mb-1 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-ink">
                  <Award className="h-4 w-4 text-[#FF4422]" />
                  <span>Value Comparison</span>
                </div>
                <div className="text-2xl font-extrabold text-ink">
                  $12 AUD/hr
                </div>
                <p className="mt-1 text-xs font-medium text-ink/80">
                  Up to 80% savings compared to typical local Australian
                  tutoring rates.
                </p>
              </motion.div>

              {/* Drifting Cursor 1 */}
              <motion.div
                animate={{ x: [0, 22, 6, 0], y: [0, -12, 10, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden="true"
                className="pointer-events-none absolute top-8 right-6 z-30 flex items-center gap-1.5"
              >
                <MousePointer2 className="h-5 w-5 fill-[#FF4422] text-line" />
                <div className="flex items-center gap-1.5 rounded-full border-2 border-line bg-[#FF4422] py-1 pr-3 pl-1 text-xs font-bold text-white shadow-[2px_2px_0_#16130f]">
                  <img
                    src="/tutors/amrit-tutor.webp"
                    alt=""
                    className="h-5 w-5 rounded-full border border-white object-cover"
                  />
                  <span>B.Ed Math Tutor</span>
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
                  Melbourne Parent
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Australian Students Choose Tuitioned (Pastel Bento Grid) */}
      <section id="why-india" className="border-y-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-[740px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Why Families Choose Tuitioned
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
                Why Australian Students Choose Tuitioned{" "}
                <span className="font-serif italic font-normal">
                  Tutors from India
                </span>
              </h2>
              <p className="text-[17px] text-muted">
                Six reasons parents across every state stay with us — value,
                qualifications, and a format built around Australian school
                life.
              </p>
            </div>
            <a
              className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-line bg-dark px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0_#16130f] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f]"
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Book a Free Class</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: (idx % 3) * 0.06 }}
                whileHover={{ y: -4 }}
                className={`group flex h-full flex-col rounded-[18px] border-2 border-line p-6 shadow-[5px_5px_0_#16130f] transition-shadow hover:shadow-[8px_8px_0_#16130f] ${item.bg}`}
              >
                <div
                  className="mb-4 grid h-11 w-11 place-items-center rounded-xl border-2 border-line text-xl shadow-[2px_2px_0_#16130f]"
                  style={{ backgroundColor: item.pill }}
                >
                  {item.icon}
                </div>
                <h3 className="mb-2 text-xl font-bold">{item.title}</h3>
                <p className="mb-4 text-[14.5px] leading-relaxed text-muted">
                  {item.body}
                </p>
                <div className="mt-auto flex justify-end">
                  <ArrowRight className="h-5 w-5 text-ink transition-transform duration-200 group-hover:translate-x-1.5" />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-9">
            <a
              className={btnCoral}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Book a Free Class with Our Tutors</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* Core Subjects Offer */}
      <section id="subjects" className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="max-w-[740px]">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Kindergarten to Year 12
            </div>
            <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              Our Online Tuition from India to{" "}
              <span className="font-serif italic font-normal">
                Australia Offer
              </span>
            </h2>
            <p className="text-[17px] text-muted">
              Three core subjects, one curriculum-matched approach, from
              Kindergarten foundations to Year 12 specialist courses.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
            {SUBJECT_OFFERS.map((subject, idx) => (
              <motion.div
                key={subject.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className={`group flex h-full flex-col rounded-[18px] border-2 border-line p-6 shadow-[5px_5px_0_#16130f] transition-shadow hover:shadow-[8px_8px_0_#16130f] ${subject.cardBg}`}
              >
                <div className="mb-4 flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border-2 border-line bg-white p-3 shadow-[3px_3px_0_#16130f]">
                  <img
                    src={subject.img}
                    alt={subject.imgAlt}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <h3 className="mb-1.5 text-xl font-bold leading-snug">
                  <a
                    href={subject.titleHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-2 underline-offset-4 hover:text-[#FF4422]"
                  >
                    {subject.title} ↗
                  </a>
                </h3>

                <p className="mb-3 text-sm font-semibold text-ink">
                  {subject.intro}
                </p>

                <div className="mb-4 space-y-2">
                  {subject.topics.map((topic) => (
                    <div
                      key={topic.label}
                      className="rounded-lg border border-black/10 bg-white/85 px-3 py-2 text-[13px] leading-snug"
                    >
                      <span className="font-bold text-ink">{topic.label}:</span>{" "}
                      <span className="text-muted">{topic.detail}</span>
                    </div>
                  ))}
                </div>

                <p className="mb-5 border-t border-dashed border-black/20 pt-3 text-[13.5px] leading-relaxed text-muted">
                  {subject.footer}
                </p>

                <div className="mt-auto">
                  <a
                    className={`${btnCoral} w-full`}
                    href={subject.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{subject.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Test Preparation Services */}
      <section id="test-prep" className="border-y-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-9 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-[680px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Targeted Exam Readiness
              </div>
              <h2 className="mb-2 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
                Test Preparation{" "}
                <span className="font-serif italic font-normal">Services</span>
              </h2>
              <p className="text-[17px] text-muted">
                Our online tutors from India have extensive experience preparing
                Australian students for national, selective, and international
                assessments.
              </p>
            </div>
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

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* School-Based Assessments */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              className="flex flex-col rounded-[20px] border-2 border-line bg-[#BAE6FD]/40 p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="mb-3">
                <span className="inline-block rounded-full border-[1.5px] border-line bg-[#A3FF66] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider">
                  Australia National &amp; State
                </span>
              </div>
              <h3 className="mb-4 text-2xl font-bold">
                School-Based Assessments
              </h3>

              <div className="mb-4 rounded-xl border-2 border-line bg-white p-4 shadow-[3px_3px_0_#16130f]">
                <h4 className="mb-1.5 text-base font-bold">
                  NAPLAN (Years 3, 5, 7 and 9)
                </h4>
                <p className="text-sm leading-relaxed text-muted">
                  <a
                    href="https://tuition-ed.com/blog/what-is-naplan/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#FF4422] underline underline-offset-2"
                  >
                    NAPLAN
                  </a>{" "}
                  is Australia&apos;s national literacy and numeracy assessment,
                  sat each March. Our dedicated NAPLAN programs include practice
                  tests, time management strategies, question analysis
                  techniques and focused skill-building across the reading,
                  writing, language-conventions and numeracy skills the test
                  measures.
                </p>
              </div>

              <ul className="mt-auto space-y-2.5 text-sm font-semibold">
                <li className="flex items-center gap-2 rounded-xl border-[1.5px] border-line bg-white px-4 py-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF4422]" />
                  <span>OC Class placement tests</span>
                </li>
                <li className="flex items-center gap-2 rounded-xl border-[1.5px] border-line bg-white px-4 py-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF4422]" />
                  <span>Selective High School entrance exam</span>
                </li>
                <li className="flex items-center gap-2 rounded-xl border-[1.5px] border-line bg-white px-4 py-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF4422]" />
                  <span>Private school scholarship tests</span>
                </li>
              </ul>
            </motion.div>

            {/* International Examinations */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: 0.08 }}
              className="flex flex-col rounded-[20px] border-2 border-line bg-[#FBCFE8]/40 p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="mb-3">
                <span className="inline-block rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider">
                  Global Pathways
                </span>
              </div>
              <h3 className="mb-4 text-2xl font-bold">
                International Examinations
              </h3>

              <div className="mb-4 rounded-xl border-2 border-line bg-white p-4 shadow-[3px_3px_0_#16130f]">
                <h4 className="mb-1.5 text-base font-bold">
                  IB Diploma exam preparation
                </h4>
                <p className="text-sm leading-relaxed text-muted">
                  Exam-focused tutoring aligned to IB Diploma subject
                  requirements across Standard and Higher Level coursework.
                </p>
              </div>

              <ul className="space-y-2.5 text-sm font-semibold">
                <li className="flex items-center gap-2 rounded-xl border-[1.5px] border-line bg-white px-4 py-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-blue" />
                  <span>IGCSE / O Level exams</span>
                </li>
                <li className="flex items-center gap-2 rounded-xl border-[1.5px] border-line bg-white px-4 py-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-blue" />
                  <span>CBSE / ICSE board exams</span>
                </li>
              </ul>

              <div className="mt-auto pt-4">
                <div className="rounded-xl border-2 border-line bg-[#FEF08A] p-4 text-sm leading-relaxed shadow-[3px_3px_0_#16130f]">
                  <b className="mb-1 block text-ink">Our test prep includes:</b>
                  Practice tests, time management strategies, question analysis
                  techniques, and confidence-building exercises.
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Year 11-12 and ATAR Tutoring */}
      <section id="atar" className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="max-w-[820px]">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Senior Secondary Pathways
            </div>
            <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              Year 11–12 and ATAR Tutoring:{" "}
              <span className="font-serif italic font-normal">
                VCE, HSC, QCE, WACE and SACE
              </span>
            </h2>
            <p className="text-[16.5px] leading-relaxed text-muted">
              Senior secondary education in Australia — Years 11 and 12 —
              finishes with a state-based certificate. The certificate your
              child works towards depends on the state you live in, and each one
              has its own subjects, internal assessments and exam requirements.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AU_STATES.map((item, idx) => (
              <motion.div
                key={item.state}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: (idx % 4) * 0.05 }}
                whileHover={{ y: -3 }}
                className={`flex flex-col justify-between rounded-2xl border-2 border-line p-5 shadow-[4px_4px_0_#16130f] transition-shadow hover:shadow-[6px_6px_0_#16130f] ${item.bg}`}
              >
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <span className="text-[17px] font-bold">{item.state}</span>
                  <span className="rounded-full border-[1.5px] border-line bg-white px-2.5 py-0.5 text-[11px] font-bold">
                    {item.board}
                  </span>
                </div>
                <p className="text-sm leading-snug text-muted">{item.cert}</p>
              </motion.div>
            ))}
          </div>

          {/* ATAR Spotlight inside Layered Pixelated Mint-Green Grid Frame */}
          <div className="relative mx-auto mt-12 px-3 py-6 sm:px-8 sm:py-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              <div
                className="absolute inset-x-3 inset-y-1 rounded-3xl border-2 border-line/20"
                style={{
                  backgroundColor: "#d1fae5",
                  backgroundImage:
                    "linear-gradient(to right, rgba(16,185,129,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.22) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              />
              <div className="absolute -top-1 left-12 h-6 w-16 border border-line/20 bg-[#A3FF66]" />
              <div className="absolute -bottom-1 right-12 h-6 w-16 border border-line/20 bg-[#A3FF66]" />
            </motion.div>

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 rounded-[24px] border-2 border-line bg-white p-6 shadow-[7px_7px_0_#16130f] sm:p-9 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  University Entry Focus
                </span>
                <h3 className="mb-3 text-2xl font-bold sm:text-3xl">
                  ATAR Preparation for University Entry
                </h3>
                <p className="mb-3 text-[15px] leading-relaxed text-muted">
                  <a
                    href="https://en.wikipedia.org/wiki/Australian_Tertiary_Admission_Rank"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#FF4422] underline underline-offset-2"
                  >
                    ATAR (Australian Tertiary Admission Rank)
                  </a>{" "}
                  is the percentile rank — from 0.00 to 99.95 — that Australian
                  universities use to make offers. It is calculated from your
                  child&apos;s senior secondary results, and because each state
                  administers it separately — through VTAC in Victoria, UAC in
                  NSW and the ACT, QTAC in Queensland, TISC in Western
                  Australia, and SATAC in South Australia and the Northern
                  Territory — preparation must match your state&apos;s system,
                  not a generic national course.
                </p>
                <p className="mb-5 text-[15px] leading-relaxed text-muted">
                  <a
                    href="https://tuition-ed.com/tutors/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#FF4422] underline underline-offset-2"
                  >
                    Tuitioned tutors
                  </a>{" "}
                  focus on the Mathematics, English and Science subjects that
                  carry the greatest ATAR weight in each state, combining
                  school-assessment support (such as VCE SACs and HSC
                  school-based tasks) with past-paper practice and
                  exam-technique coaching.
                </p>
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Book Your Tutor</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border-2 border-line bg-cream p-5 shadow-[4px_4px_0_#16130f]">
                  <div className="mb-1 text-xs font-extrabold uppercase tracking-wider text-muted">
                    State Admission Centres
                  </div>
                  <div className="mb-4 text-2xl font-bold">
                    0.00 – 99.95{" "}
                    <span className="font-serif italic font-normal text-[#FF4422]">
                      ATAR
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {ATAC_BODIES.map((b) => (
                      <div
                        key={b.body}
                        className="rounded-xl border-[1.5px] border-line bg-white px-3 py-2"
                      >
                        <b className="block text-sm font-extrabold">{b.body}</b>
                        <small className="text-xs text-muted">{b.state}</small>
                      </div>
                    ))}
                    <div className="rounded-xl border-[1.5px] border-line bg-[#FEF08A] px-3 py-2">
                      <b className="block text-sm font-extrabold">
                        SACs &amp; Exams
                      </b>
                      <small className="text-xs text-muted">
                        Past-paper drills
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Coverage with layoutId Lime-Green Pill Tabs */}
      <section
        id="boards"
        className="border-y-2 border-line bg-lav2 py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-[660px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                State &amp; International Syllabi
              </div>
              <h2 className="mb-2 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
                Curriculum Coverage:{" "}
                <span className="font-serif italic font-normal">
                  Australian and International Boards
                </span>
              </h2>
              <p className="text-[17px] text-muted">
                Find your curriculum, see exactly what we teach.
              </p>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full border-2 border-line bg-white p-1.5 shadow-[4px_4px_0_#16130f]"
              role="tablist"
              aria-label="Curriculum Boards"
            >
              {BOARD_TABS.map((tab) => {
                const isActive = activeBoard === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveBoard(tab.id)}
                    className={`relative cursor-pointer rounded-full px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="auBoardPill"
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
              key={activeBoard}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-6"
            >
              {(activeBoard === "all" || activeBoard === "au") && (
                <div className="grid grid-cols-1 items-center gap-6 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f] sm:p-8 lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <span className="mb-2.5 inline-block rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-0.5 text-xs font-bold">
                      ACARA National Framework
                    </span>
                    <h3 className="mb-2.5 text-2xl font-bold">
                      Australian Curriculum
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">
                      The Australian Curriculum is the national framework set by
                      ACARA (the Australian Curriculum, Assessment and Reporting
                      Authority). It defines what students learn from
                      Foundation to Year 10 across eight learning areas:
                      English, Mathematics, Science, Humanities and Social
                      Sciences, Health and Physical Education, Languages,
                      Technologies and the Arts. Each state and territory then
                      adapts this framework into its own syllabus.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-6">
                    <div className="rounded-xl border-[1.5px] border-line bg-[#A3FF66]/30 px-3.5 py-2.5 text-sm">
                      <b>NSW:</b> Syllabus-based tutoring (K–12)
                    </div>
                    <div className="rounded-xl border-[1.5px] border-line bg-[#BAE6FD]/35 px-3.5 py-2.5 text-sm">
                      <b>VIC:</b> Victorian Curriculum alignment
                    </div>
                    <div className="rounded-xl border-[1.5px] border-line bg-[#FBCFE8]/35 px-3.5 py-2.5 text-sm">
                      <b>QLD:</b> Queensland Curriculum Assessment
                    </div>
                    <div className="rounded-xl border-[1.5px] border-line bg-cream px-3.5 py-2.5 text-sm">
                      <b>WA:</b> Western Australian Curriculum
                    </div>
                    <div className="rounded-xl border-[1.5px] border-line bg-cream px-3.5 py-2.5 text-sm">
                      <b>SA/TAS/NT/ACT:</b> Comprehensive coverage
                    </div>
                    <div className="rounded-xl border-[1.5px] border-line bg-[#FEF08A] px-3.5 py-2.5 text-sm">
                      <b>Special Focus:</b> NAPLAN, ATAR preparation
                    </div>
                  </div>
                </div>
              )}

              {(activeBoard === "all" ||
                activeBoard === "cbse" ||
                activeBoard === "ib") && (
                <div
                  className={`grid grid-cols-1 gap-6 ${
                    activeBoard === "all" ? "md:grid-cols-2" : ""
                  }`}
                >
                  {(activeBoard === "all" || activeBoard === "cbse") && (
                    <div className="flex flex-col rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]">
                      <span className="mb-2.5 w-fit rounded-full border-[1.5px] border-line bg-[#BAE6FD] px-3 py-0.5 text-xs font-bold">
                        For NRI Families &amp; International Schools
                      </span>
                      <h3 className="mb-3 text-2xl font-bold">CBSE and ICSE</h3>
                      <ul className="mb-4 space-y-2 text-sm font-medium text-ink">
                        <li className="rounded-lg border border-black/10 bg-cream px-3.5 py-2">
                          ✓ Complete syllabus coverage
                        </li>
                        <li className="rounded-lg border border-black/10 bg-cream px-3.5 py-2">
                          ✓ Board exam preparation
                        </li>
                        <li className="rounded-lg border border-black/10 bg-cream px-3.5 py-2">
                          ✓ NCERT textbook support
                        </li>
                        <li className="rounded-lg border border-black/10 bg-cream px-3.5 py-2">
                          ✓ Sample papers and previous year questions
                        </li>
                      </ul>
                      <p className="mt-auto text-sm leading-relaxed text-muted">
                        Your child can continue their CBSE or ICSE education
                        from Australia without interruption — Tuitioned lessons
                        follow the NCERT syllabus and Indian board exam
                        patterns.
                      </p>
                    </div>
                  )}

                  {(activeBoard === "all" || activeBoard === "ib") && (
                    <div className="flex flex-col rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]">
                      <span className="mb-2.5 w-fit rounded-full border-[1.5px] border-line bg-[#FBCFE8] px-3 py-0.5 text-xs font-bold">
                        International Curriculum Specialists
                      </span>
                      <h3 className="mb-3 text-2xl font-bold">IB and IGCSE</h3>
                      <ul className="mb-4 space-y-2 text-sm font-medium text-ink">
                        <li className="rounded-lg border border-black/10 bg-cream px-3.5 py-2">
                          ✓ IB MYP and DP preparation
                        </li>
                        <li className="rounded-lg border border-black/10 bg-cream px-3.5 py-2">
                          ✓ IGCSE subject tutoring
                        </li>
                        <li className="rounded-lg border border-black/10 bg-cream px-3.5 py-2">
                          ✓ Cambridge checkpoint exams
                        </li>
                        <li className="rounded-lg border border-black/10 bg-cream px-3.5 py-2">
                          ✓ Extended essay and IA support
                        </li>
                      </ul>
                      <div className="mt-auto pt-2">
                        <a
                          className={btnCoral}
                          href="https://new.tuition-ed.com/get-a-free-trial"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>Book Your Tutor</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Why Indian Tutors Work & 4-Step Screening */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="max-w-[820px]">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Tutor Quality &amp; Vetting
            </div>
            <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              Why Indian Tutors Work for{" "}
              <span className="font-serif italic font-normal">
                Australian Students
              </span>
            </h2>
            <p className="text-[16.5px] leading-relaxed text-muted">
              Indian tutors combine deep subject expertise in Mathematics,
              English and Science with formal teaching qualifications. Every
              Tuitioned tutor holds a Bachelor&apos;s or Master&apos;s degree
              with B.Ed or M.Ed certification, has 3+ years of experience
              teaching international students, and completes training in
              Australian education standards before teaching your child.
            </p>
          </div>

          <h3 className="mt-9 mb-5 text-xl font-bold sm:text-2xl">
            Every tutor passes a four-step screening process before joining
          </h3>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SCREENING_STEPS.map((item, idx) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className={`rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] transition-shadow hover:shadow-[7px_7px_0_#16130f] ${item.bg}`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-line bg-white text-sm font-bold shadow-[2px_2px_0_#16130f]">
                    {item.num}
                  </span>
                  <span className="rounded-full border-[1.5px] border-line bg-white px-2.5 py-0.5 text-[11px] font-bold uppercase">
                    Verified
                  </span>
                </div>
                <h4 className="mb-1.5 text-lg font-bold">{item.title}</h4>
                <p className="text-sm leading-relaxed text-muted">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="mt-7 flex flex-col items-start gap-4 rounded-2xl border-2 border-line bg-[#FEF08A] p-5 shadow-[4px_4px_0_#16130f] sm:flex-row sm:items-center"
          >
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-line bg-white text-xl">
              🛡️
            </div>
            <p className="text-[15.5px] font-medium">
              If a tutor isn&apos;t the right fit, our{" "}
              <b className="font-bold">satisfaction guarantee</b> rematches your
              child with a new tutor at no additional cost.
            </p>
          </motion.div>
        </div>
      </section>

      {/* How Online Tuition Works in Australia */}
      <section
        id="how-it-works"
        className="border-y-2 border-line bg-white py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="max-w-[820px]">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Simple 5-Step Onboarding
            </div>
            <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              How Online Tuition from India{" "}
              <span className="font-serif italic font-normal">
                Works in Australia
              </span>
            </h2>
            <p className="text-[16.5px] leading-relaxed text-muted">
              Online tuition from India for Australian students is live,
              one-to-one: your child meets the same tutor every week in
              interactive online sessions, following a personalized plan built
              around their school curriculum and goals. Starting online tuition
              is easy with Tuitioned.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {HOW_IT_WORKS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className={`group flex flex-col rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] transition-shadow hover:shadow-[7px_7px_0_#16130f] ${item.bg}`}
              >
                <span className="mb-3 w-fit rounded-full border-[1.5px] border-line bg-white px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                  Step {item.step}
                </span>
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

          <div className="mt-8">
            <a
              className={btnCoral}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Start Your Learning</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Accordion with AnimatePresence */}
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
            {AU_FAQS.map((faq, index) => {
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
                Australia Free Trial Assessment
              </div>
              <span className="hidden rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[10px] font-extrabold sm:inline-block">
                From $12 AUD/hr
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
                  Sydney Parent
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
                  B.Ed Specialist
                </span>
              </motion.div>

              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
                Trusted Across Australia
              </span>

              <h2 className="mx-auto max-w-[700px] text-2xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl">
                Proudly Parent Rated One of The Best{" "}
                <span className="inline-block bg-[#FF4422] px-2.5 py-0.5 text-white">
                  Online Tutoring Services
                </span>{" "}
                <span className="font-serif italic font-normal">
                  from India to Australia
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-[600px] text-[15.5px] leading-relaxed text-muted">
                Join the Australian parents giving their children world class
                tuition — one-to-one online tutoring from India starting at $12
                AUD per hour, with a satisfaction guarantee and the flexibility
                to reschedule anytime.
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
                <Link className={btnLav} href="/">
                  Back to Home
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap justify-center gap-5 text-xs font-bold text-ink sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#FF4422]" />
                  Free assessment and trial
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#FF4422]" />
                  Satisfaction guarantee
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#FF4422]" />
                  Qualified tutors
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Dark #111111 Footer (Matching Landing Page) */}
      <footer className="bg-[#111111] pb-10 text-sm text-[#aeb8b1]">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="grid grid-cols-1 gap-8 border-t border-[#2a332e] py-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h4 className="mb-3 font-bold text-white">Tuitioned</h4>
              <p className="leading-relaxed">
                Live one-to-one online tutoring for K–12 students in Australia,
                taught by expert B.Ed &amp; M.Ed certified tutors from India.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Subjects</h4>
              <ul className="space-y-2">
                <li>Mathematics</li>
                <li>English</li>
                <li>Science</li>
                <li>NAPLAN &amp; ATAR Prep</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">
                Australian Pathways
              </h4>
              <ul className="space-y-2">
                <li>VCE (Victoria)</li>
                <li>HSC (New South Wales)</li>
                <li>QCE (Queensland)</li>
                <li>WACE &amp; SACE</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Curricula</h4>
              <ul className="space-y-2">
                <li>Australian Curriculum</li>
                <li>CBSE &amp; ICSE</li>
                <li>IB &amp; IGCSE</li>
                <li>
                  <Link href="/" className="underline hover:text-white">
                    Main Home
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
