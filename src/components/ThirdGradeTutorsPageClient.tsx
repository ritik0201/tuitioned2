"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  MousePointer2,
  Calculator,
  BookOpen,
  Microscope,
  Globe2,
  GraduationCap,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "g3-lime",
    gridBg: "#A3FF66",
    pillText: "4.9/5 Parent Rating",
    subText: "Math, Reading, Writing, English & Science",
    cursorText: "10+ Countries · 17,000+ Hrs",
    cursorBg: "#FF4422",
  },
  {
    id: "g3-pink",
    gridBg: "#FBCFE8",
    pillText: "Reading to Learn",
    subText: "Multiplication, Fractions, Stories & Inquiry",
    cursorText: "1-on-1 Live Guidance",
    cursorBg: "#1f4fff",
  },
  {
    id: "g3-sky",
    gridBg: "#BAE6FD",
    pillText: "Free Trial Assessment",
    subText: "US, UK, Canadian, Australian & CBSE Aligned",
    cursorText: "Same Dedicated Tutor",
    cursorBg: "#7c3aed",
  },
] as const;

const MARQUEE_ITEMS = [
  "3RD GRADE MATH, READING, WRITING & SCIENCE",
  "MULTIPLICATION, DIVISION & FRACTIONS",
  "READING COMPREHENSION & PARAGRAPH WRITING",
  "LIFE, EARTH & PHYSICAL SCIENCE",
  "HISTORY, GEOGRAPHY & COMMUNITIES",
  "US · UK · CANADA · AUSTRALIA · CBSE",
  "4.9/5 PARENT RATING · 17,000+ HOURS",
  "NO HIDDEN FEES · CLEAR PRICING",
  "FREE TRIAL SESSION",
];

const MATH_AREAS = [
  {
    title: "Multiplication and Division",
    desc: "We use visual tools and real-world examples to build skills.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    title: "Fractions",
    desc: "We make this tricky topic easy to see and understand.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    title: "Geometry and Measurement",
    desc: "We explore shapes, area, and perimeter with fun activities.",
    bg: "bg-[#FEF08A]/65",
  },
  {
    title: "Problem Solving",
    desc: "We teach the logic needed for harder math down the road.",
    bg: "bg-[#FBCFE8]/50",
  },
] as const;

const ENGLISH_AREAS = [
  {
    title: "Reading Comprehension",
    desc: "We teach kids how to understand and talk about what they read.",
    bg: "bg-[#FEF08A]/65",
  },
  {
    title: "Grammar and Writing",
    desc: "We help kids write strong sentences, use correct punctuation, and build good paragraphs.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    title: "Vocabulary",
    desc: "We teach new words to help with reading and speaking.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    title: "Spelling and Phonics",
    desc: "We practice the basic rules so kids become better readers and spellers.",
    bg: "bg-[#FBCFE8]/50",
  },
] as const;

const DISCOVERY_TABS = [
  { id: "both", label: "Science & History" },
  { id: "science", label: "Science" },
  { id: "history", label: "History & Social Studies" },
] as const;

type DiscoveryTab = (typeof DISCOVERY_TABS)[number]["id"];

const HOW_IT_WORKS = [
  {
    num: "01",
    title: "Book a Free Trial",
    desc: "Parents book a free session so their child can meet a tutor and try our platform.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    num: "02",
    title: "Meet the Tutor",
    desc: "The tutor sees what your child knows, finds out what they need help with, and talks about your goals.",
    bg: "bg-[#FBCFE8]/45",
  },
  {
    num: "03",
    title: "Get a Custom Plan",
    desc: "The tutor makes a lesson plan just for your child. It matches their school curriculum and learning style.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    num: "04",
    title: "Start 1-on-1 Sessions",
    desc: "Your child attends live online tutoring sessions with the same tutor.",
    bg: "bg-[#FEF08A]/60",
  },
  {
    num: "05",
    title: "Track Progress",
    desc: "Parents receive regular updates on lesson covered and concept improvements.",
    bg: "bg-lav2",
  },
] as const;

const WHY_PARENTS_CHOOSE = [
  {
    title: "Expert Tutors",
    desc: "Our tutors are experienced educators with strong backgrounds in math and science. Our tutors like Alka Mishra use their deep knowledge to make learning less stressful for kids.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    title: "Personalized Attention",
    desc: "Our live classes focus only on your child. Tutors change their speed and teaching style to match how your child learns best.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    title: "Interactive Platform",
    desc: "We use a fun virtual classroom to keep young kids focused. Tutors use visual tools and activities to keep 3rd graders interested.",
    bg: "bg-[#FEF08A]/65",
  },
  {
    title: "Curriculum Aligned",
    desc: "We teach kids from all over the world. Our tutors adapt lessons for US, Canadian, and Australian schools.",
    bg: "bg-[#FBCFE8]/50",
  },
  {
    title: "Transparent",
    desc: "Regular progress updates, open communication and clear pricing with no hidden fees.",
    bg: "bg-lav2",
  },
  {
    title: "Trusted",
    desc: "Parents in over 10 countries trust us. We have a 4.9/5 parent rating and have taught over 17,000 hours. Parents call our tutors \"experienced, committed and dedicated.\"",
    bg: "bg-[#a7f3d0]/45",
  },
] as const;

const GRADE3_FAQS = [
  {
    q: "Do you offer a free online math tutor trial for 3rd grade?",
    a: "We offer a free trial session for math and other subjects. This lets you meet a tutor and try our platform before you pay.",
  },
  {
    q: "How long are tutoring sessions for a 3rd grader?",
    a: "Sessions are structured to keep 3rd graders engaged and focused using visual tools, step-by-step explanations, and interactive activities—typically 40–50 minutes per live 1-on-1 session, starting with a free trial assessment.",
  },
  {
    q: "Which school curricula do your 3rd grade tutors support?",
    a: "Our 3rd grade tutors adapt custom lesson plans to match US, UK, Canadian, Australian, CBSE, and other international school curricula.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function ThirdGradeTutorsPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [discoveryTab, setDiscoveryTab] = useState<DiscoveryTab>("both");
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
            <Link
              href="/k-12-tutoring/grade-2"
              className="underline hover:text-white"
            >
              Grade 2
            </Link>
            <span>»</span>
            <span className="text-lav">Online Tutoring for 3rd Grade</span>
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
                  GRADE 3 · 10+ COUNTRIES
                </span>
                <span>1-to-1 Live Guidance · 4.9/5 Parent Rating</span>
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
                  3rd Grade
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="mb-4 max-w-[650px] text-lg font-semibold leading-snug text-[#e4eae5]"
              >
                Tuitioned&apos;s online 3rd grade tutors provide personalized
                lessons in Math, Reading, Writing &amp; English, Science
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.14 }}
                className="mb-7 max-w-[650px] space-y-3 text-[15.5px] leading-relaxed text-[#c9d1cb]"
              >
                <p>
                  Third grade is a big year for students. They move from
                  &ldquo;learning to read&rdquo; to &ldquo;reading to
                  learn.&rdquo; Math also gets a bit harder. If your 3rd grader
                  is falling behind or just needs a little extra help, Tuitioned
                  can help. Our online tutoring for 3rd grade gives your child
                  the expert, one-to-one guidance they need to succeed.
                </p>
                <p>
                  Our tutors know how to make hard concepts easy and learning
                  fun. We help students in over 10 countries build strong skills
                  and real confidence.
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
                  <span>Book a Free Assessment</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a className={btnLav} href="#grade3-math">
                  Explore 3rd Grade Subjects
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
                    src="/illustrations/meet-tutor.svg"
                    alt="Online Tutoring for 3rd Grade at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    3rd Grade 1-on-1 Support
                  </div>
                  <h2 className="mb-4 text-xl font-bold leading-snug tracking-tight">
                    {scene.subText}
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
                      Alka Mishra &amp; STEM Educators
                    </span>
                  </div>
                  <div className="rounded-xl border-[1.5px] border-line bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink">
                    17,000+ Hours Taught · <b>Free Trial Included</b>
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
          Trusted by Parents in Over 10 Countries · Custom Curriculum-Aligned 3rd Grade Support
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

      {/* Expert 3rd Grade Math Tutors */}
      <section id="grade3-math" className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-[740px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Math Confidence Starts Here
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                Expert 3rd Grade{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Math Tutors
                </span>
              </h2>
              <p className="mb-3 text-[15.5px] leading-relaxed text-muted">
                Math confidence starts here. Our{" "}
                <Link
                  href="/math"
                  className="font-bold text-blue underline underline-offset-2"
                >
                  online math tutors
                </Link>{" "}
                for 3rd graders turn frustration into &ldquo;I get it!&rdquo;
                moments.
              </p>
              <p className="text-[15.5px] leading-relaxed text-muted">
                Third-grade math introduces new ideas like multiplication,
                division, and basic fractions. These topics can feel hard for
                kids without clear, step-by-step help. Our online math tutoring
                for 3rd grade helps kids truly understand math, not just
                memorize it.
              </p>
            </div>
            <a
              className={`${btnCoral} shrink-0`}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Connect with A Math Tutor</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MATH_AREAS.map((area) => (
              <div
                key={area.title}
                className={`rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${area.bg}`}
              >
                <Calculator className="mb-3 h-5 w-5 text-[#FF4422]" />
                <h3 className="mb-2 text-lg font-bold">{area.title}</h3>
                <p className="text-[14px] leading-relaxed text-ink/90">
                  {area.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 rounded-2xl border-2 border-line bg-white p-5 text-[15px] font-medium text-ink shadow-[4px_4px_0_#16130f]">
            Whether your child needs homework help or wants to get ahead, our
            3rd grade math tutors make a custom plan. This plan fits their pace
            and matches their school curriculum, including US, UK, CBSE, and
            others.
          </div>
        </div>
      </section>

      {/* 3rd Grade Reading, Writing & English Tutors */}
      <section className="border-y-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-[740px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Unlock Reading &amp; Self-Expression
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                3rd Grade Reading, Writing &amp;{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  English Tutors
                </span>
              </h2>
              <p className="text-[15.5px] leading-relaxed text-muted">
                In 3rd grade, reading changes. Kids move from sounding out words
                to understanding whole stories. Writing gets harder too. Our{" "}
                <Link
                  href="/english"
                  className="font-bold text-blue underline underline-offset-2"
                >
                  online English tutor
                </Link>{" "}
                for 3rd grade provides targeted support to help kids through
                this big change.
              </p>
            </div>
            <a
              className={`${btnCoral} shrink-0`}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Meet an English Tutor</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ENGLISH_AREAS.map((area) => (
              <div
                key={area.title}
                className={`rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${area.bg}`}
              >
                <BookOpen className="mb-3 h-5 w-5 text-[#FF4422]" />
                <h3 className="mb-2 text-lg font-bold">{area.title}</h3>
                <p className="text-[14px] leading-relaxed text-ink/90">
                  {area.desc}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-[15px] font-semibold text-ink/85">
            We help students build the language skills they need to do well in
            all subjects.
          </p>
        </div>
      </section>

      {/* Science & History Tutoring for 3rd Graders */}
      <section className="bg-lav2 py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[660px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Curiosity About the World Around Them
              </div>
              <h2 className="mb-2 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                Science &amp; History Tutoring for{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  3rd Graders
                </span>
              </h2>
              <p className="text-[16px] text-muted">
                Building a foundation of curiosity about the world around them.
              </p>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full border-2 border-line bg-white p-1.5 shadow-[4px_4px_0_#16130f]"
              role="tablist"
              aria-label="Science and History Tabs"
            >
              {DISCOVERY_TABS.map((tab) => {
                const isActive = discoveryTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setDiscoveryTab(tab.id)}
                    className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition sm:text-sm ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="g3DiscoveryPill"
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

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {(discoveryTab === "both" || discoveryTab === "science") && (
              <div className="rounded-[24px] border-2 border-line bg-[#A3FF66]/40 p-7 shadow-[6px_6px_0_#16130f]">
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                  <Microscope className="h-3.5 w-3.5 text-[#FF4422]" />
                  Discovery &amp; Experiments
                </span>
                <h3 className="mb-2 text-2xl font-bold">Science</h3>
                <p className="mb-5 text-[15px] text-ink/90">
                  Fostering discovery through engaging, personalized sessions.
                </p>
                <div className="space-y-3 text-sm">
                  <div className="rounded-xl border border-line bg-white p-4">
                    <b className="text-ink">Life Science:</b>{" "}
                    <span className="text-muted">
                      Plants, animals, and ecosystems.
                    </span>
                  </div>
                  <div className="rounded-xl border border-line bg-white p-4">
                    <b className="text-ink">Earth Science:</b>{" "}
                    <span className="text-muted">
                      Weather patterns, rocks, and the solar system.
                    </span>
                  </div>
                  <div className="rounded-xl border border-line bg-white p-4">
                    <b className="text-ink">Physical Science:</b>{" "}
                    <span className="text-muted">
                      Forces, motion, and matter.
                    </span>
                  </div>
                </div>
              </div>
            )}

            {(discoveryTab === "both" || discoveryTab === "history") && (
              <div className="rounded-[24px] border-2 border-line bg-[#BAE6FD]/50 p-7 shadow-[6px_6px_0_#16130f]">
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                  <Globe2 className="h-3.5 w-3.5 text-[#FF4422]" />
                  Connecting Past &amp; Present
                </span>
                <h3 className="mb-2 text-2xl font-bold">
                  History &amp; Social Studies
                </h3>
                <p className="mb-5 text-[15px] text-ink/90">
                  Connecting past events to their world today.
                </p>
                <div className="space-y-3 text-sm">
                  <div className="rounded-xl border border-line bg-white p-4">
                    <b className="text-ink">Early History:</b>{" "}
                    <span className="text-muted">
                      Understanding historical figures and events.
                    </span>
                  </div>
                  <div className="rounded-xl border border-line bg-white p-4">
                    <b className="text-ink">Geography:</b>{" "}
                    <span className="text-muted">
                      Maps, continents, and landforms.
                    </span>
                  </div>
                  <div className="rounded-xl border border-line bg-white p-4">
                    <b className="text-ink">Communities:</b>{" "}
                    <span className="text-muted">
                      How societies function and civics.
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* How Our Online Tutoring for 3rd Graders Works */}
      <section className="border-t-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                5 Simple Steps to Get Started
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                How Our Online Tutoring for{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  3rd Graders
                </span>{" "}
                Works
              </h2>
            </div>
            <a
              className={`${btnCoral} shrink-0`}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Match My Child with an Expert 3rd Grade Tutor</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {HOW_IT_WORKS.map((item, idx) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className={`group flex flex-col rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${item.bg}`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-line bg-white text-xs font-extrabold shadow-[2px_2px_0_#16130f]">
                    {item.num}
                  </span>
                  <span className="rounded-full border-[1.5px] border-line bg-white px-2 py-0.5 text-[10px] font-bold uppercase">
                    Step {item.num}
                  </span>
                </div>
                <h3 className="mb-2 text-base font-bold leading-snug">
                  {item.title}
                </h3>
                <p className="mb-4 text-[13.5px] leading-relaxed text-ink/90">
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

      {/* Why Parents Choose Tuitioned for 3rd Grade Online Tutoring */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[740px]">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Expert Guidance · Tailored Learning · Real Results
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              Why Parents Choose Tuitioned for{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                3rd Grade Online Tutoring
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_PARENTS_CHOOSE.map((item) => (
              <div
                key={item.title}
                className={`rounded-[20px] border-2 border-line p-6 shadow-[5px_5px_0_#16130f] ${item.bg}`}
              >
                <span className="mb-3 grid h-7 w-7 place-items-center rounded-full border-[1.5px] border-line bg-white text-xs font-extrabold">
                  ✓
                </span>
                <h3 className="mb-2 text-xl font-bold">{item.title}</h3>
                <p className="text-[14.5px] leading-relaxed text-ink/90">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blue Graph-Paper Closing CTA: Book Your Free 3rd Grade Online Tutoring Trial */}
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
                3rd Grade Free Trial
              </div>
              <span className="hidden rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[10px] font-extrabold sm:inline-block">
                4.9/5 Rated
              </span>
            </div>

            <div className="relative px-6 py-10 text-center sm:px-12 sm:py-12">
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-[#FF4422]" />
                Ready to start?
              </span>

              <h2 className="mx-auto max-w-[700px] text-2xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl">
                Book Your Free{" "}
                <span className="inline-block bg-[#FF4422] px-2.5 py-0.5 text-white">
                  3rd Grade
                </span>{" "}
                Online Tutoring Trial
              </h2>

              <div className="mx-auto mt-4 max-w-[620px] space-y-2 text-[15.5px] leading-relaxed text-muted">
                <p>
                  Do not let your child struggle alone. Give them the gift of
                  confidence and a strong start in school.
                </p>
                <p>
                  Join parents around the world who trust Tuitioned. Our expert
                  tutors are ready to give your 3rd grader the fun, personal
                  help they need to do well in Math, English, and Science.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Book a Free Assessment</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link className={btnLav} href="/k-12-tutoring/grade-2">
                  Grade 2 Program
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
            {GRADE3_FAQS.map((faq, index) => {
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
