"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  BookOpen,
  Calculator,
  Microscope,
  Globe2,
  Palette,
  HeartHandshake,
  ClipboardCheck,
  GraduationCap,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_BADGES = [
  "🎂 Age 5–6",
  "📚 6 subjects",
  "🗓 Full-year coverage",
  "🇺🇸 Common Core (41 states)",
] as const;

const SUBJECT_TABS = [
  { id: "all", label: "All 6 Subjects" },
  { id: "ela", label: "📖 English Language Arts" },
  { id: "math", label: "🔢 Mathematics" },
  { id: "science", label: "🔬 Science" },
  { id: "social", label: "🌍 Social Studies" },
  { id: "arts", label: "🎨 Arts & PE" },
  { id: "sel", label: "💛 SEL" },
] as const;

type SubjectTab = (typeof SUBJECT_TABS)[number]["id"];

const ELA_DOMAINS = [
  {
    title: "Phonics & Reading",
    items: [
      "Letter names A–Z",
      "Letter sounds (A says \"ah\")",
      "Blending CVC words (cat, dog)",
      "Rhyming words",
      "Sight word recognition",
      "Reading simple sentences",
    ],
  },
  {
    title: "Reading Comprehension",
    items: [
      "Story characters & settings",
      "Retelling a story",
      "Asking & answering questions",
      "Fiction vs non-fiction",
      "Author & illustrator roles",
    ],
  },
  {
    title: "Writing",
    items: [
      "Writing their name",
      "Forming letters correctly",
      "Writing simple sentences",
      "Opinion writing (\"I like...\")",
      "Drawing + labelling pictures",
    ],
  },
  {
    title: "Language Skills",
    items: [
      "Capital letters & full stops",
      "Nouns & verbs (basic)",
      "Vocabulary building",
      "Speaking clearly in full sentences",
    ],
  },
] as const;

const ELA_QUARTERS = [
  {
    quarter: "Q1 · Sep–Nov",
    bg: "bg-[#FEF08A]/70",
    items: [
      "Learn all letter names",
      "Letter sounds A–Z",
      "Rhyming & syllables",
      "Sight words 1–10",
    ],
  },
  {
    quarter: "Q2 · Nov–Jan",
    bg: "bg-[#A3FF66]/45",
    items: [
      "Blend simple words",
      "Read CVC words",
      "Sight words 11–25",
      "Write short sentences",
    ],
  },
  {
    quarter: "Q3 · Jan–Mar",
    bg: "bg-[#BAE6FD]/50",
    items: [
      "Vowels",
      "Informational texts",
      "Sight words 26–50",
      "Narrative writing",
    ],
  },
  {
    quarter: "Q4 · Mar–Jun",
    bg: "bg-[#FBCFE8]/55",
    items: [
      "Digraphs (sh, ch, th)",
      "Long vowel intro",
      "Read simple books",
      "Sight words 50+",
    ],
  },
] as const;

const MATH_DOMAINS = [
  {
    title: "Counting and Numbers",
    items: [
      "Count to 100 by 1s & 10s",
      "Write numbers 0–20",
      "Count objects accurately",
      "Compare groups (more / less / equal)",
    ],
  },
  {
    title: "Addition and Subtraction",
    items: [
      "Add within 10",
      "Subtract within 10",
      "Make 10 (e.g. 7 + 3 = 10)",
      "Fluent add/subtract within 5",
      "Simple word problems",
    ],
  },
  {
    title: "Place Value",
    items: ["Numbers 11–19 = 10 + more", "Understanding tens and ones"],
  },
  {
    title: "Geometry",
    items: [
      "2D shapes (circle, square, triangle, rectangle)",
      "3D shapes (cube, sphere, cone, cylinder)",
      "Describe position (above, below, beside)",
      "Compare & sort shapes",
    ],
  },
  {
    title: "Measurement and Data",
    items: [
      "Compare length, height, weight",
      "Sort and classify objects",
      "Simple graphs and charts",
    ],
  },
] as const;

const MATH_QUARTERS = [
  {
    quarter: "Q1 · Sep–Nov",
    bg: "bg-[#FEF08A]/70",
    items: [
      "Counting and writing 1–10",
      "Sorting and classify",
      "2D shapes",
      "Patterns",
    ],
  },
  {
    quarter: "Q2 · Nov–Jan",
    bg: "bg-[#A3FF66]/45",
    items: [
      "Counting and writing to 20",
      "Compare groups",
      "3D shapes",
      "Add within 5",
    ],
  },
  {
    quarter: "Q3 · Jan–Mar",
    bg: "bg-[#BAE6FD]/50",
    items: [
      "Add/subtract within 10",
      "Make 10",
      "Measurement",
      "Count to 50",
    ],
  },
  {
    quarter: "Q4 · Mar–Jun",
    bg: "bg-[#FBCFE8]/55",
    items: [
      "Count to 100",
      "Ones and Tens (11–19)",
      "Data and graphs",
      "Fluency review",
    ],
  },
] as const;

const SCIENCE_DOMAINS = [
  {
    title: "Weather and Earth",
    items: [
      "Daily weather observation",
      "Seasons, temperature",
      "Severe weather awareness",
      "Earth's land and water",
      "Caring for the environment",
    ],
  },
  {
    title: "Plants and Animals",
    items: [
      "What living things need (water, food, sunlight)",
      "How animals survive",
      "Plants and where they grow",
      "Habitats & ecosystems (basic)",
    ],
  },
  {
    title: "Forces and Motion",
    items: [
      "Pushes and pulls",
      "How force changes motion",
      "Strength",
      "Direction",
      "Simple experiments",
    ],
  },
  {
    title: "Science Skills",
    items: [
      "Asking questions",
      "Making observations",
      "Recording with drawings",
      "Talking about what we found",
    ],
  },
] as const;

const SOCIAL_DOMAINS = [
  {
    title: "Myself and My Family",
    items: [
      "Personal identity",
      "Family customs & traditions",
      "How families are alike and different",
    ],
  },
  {
    title: "Community and Civics",
    items: [
      "Community helpers (doctors, firefighters)",
      "Rules and why we have them",
      "Rights and responsibilities",
      "Fairness & teamwork",
    ],
  },
  {
    title: "Geography",
    items: [
      "Reading simple maps",
      "Continents and oceans",
      "Land, Water features",
      "Our country, state and city",
    ],
  },
  {
    title: "History",
    items: [
      "Past vs present",
      "National holidays and their meaning",
      "Important people in history",
    ],
  },
  {
    title: "Economics (Basic)",
    items: ["Wants vs needs", "Goods and services", "Why people work"],
  },
] as const;

const ARTS_PE_DOMAINS = [
  {
    title: "Visual Arts",
    items: [
      "Drawing",
      "Painting",
      "Collage and clay",
      "Colour, Line, Shape in art",
      "Art from different cultures",
    ],
  },
  {
    title: "Music",
    items: [
      "Singing songs and chants",
      "Beat and rhythm",
      "Loud vs soft / fast vs slow",
      "Simple percussion instruments",
    ],
  },
  {
    title: "Drama",
    items: [
      "Dramatic and role play",
      "Storytelling through movement",
      "Puppet shows",
    ],
  },
  {
    title: "Physical Education",
    items: [
      "Running, Jumping, Hopping, Skipping",
      "Balance and coordination",
      "Throwing, Catching, Kicking",
      "Cooperative games",
      "Basic health and hygiene",
    ],
  },
] as const;

const SEL_DOMAINS = [
  {
    title: "Self-Awareness",
    items: ["Naming emotions", "Recognising personal strengths"],
  },
  {
    title: "Managing Feelings",
    items: [
      "Deep breathing and calming strategies",
      "Asking for help",
      "Following routines",
      "Transitions",
    ],
  },
  {
    title: "Relationships",
    items: [
      "Sharing and taking turns",
      "Empathy for others",
      "Kind words",
      "Active listening",
      "Solving conflicts with help",
    ],
  },
  {
    title: "Responsible Choices",
    items: [
      "Safe vs unsafe decisions",
      "Understanding consequences",
      "Trusting adults",
    ],
  },
] as const;

const ASSESSMENT_METHODS = [
  {
    title: "Daily observation",
    desc: "Teachers keep notes on how children are reading, writing, counting, and interacting — updated continuously.",
    bg: "bg-[#FEF08A]/65",
  },
  {
    title: "Portfolio of work",
    desc: "Drawings, writing samples, and math work are collected across the year to show growth over time.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    title: "Reading check-ins",
    desc: "Short 1-on-1 reading assessments (like DIBELS or mCLASS) done 3 times a year to track phonics & fluency.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    title: "Standards report card",
    desc: "Instead of letter grades, most Kindergarten report cards use \"Meets / Approaching / Below\" per skill area.",
    bg: "bg-[#FBCFE8]/50",
  },
  {
    title: "No state tests",
    desc: "Formal state testing (like SBAC or PARCC) typically doesn't begin until Grade 3 in most states.",
    bg: "bg-lav2",
  },
  {
    title: "Parent conferences",
    desc: "Regular check-ins give parents a chance to review progress, ask questions, and support learning at home.",
    bg: "bg-[#a7f3d0]/45",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function UsCurriculumKindergartenPageClient() {
  const [activeSubject, setActiveSubject] = useState<SubjectTab>("all");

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
            <span>›</span>
            <Link href="/us-curriculum" className="underline hover:text-white">
              US K–12 Curriculum
            </Link>
            <span>›</span>
            <span className="text-lav">Kindergarten</span>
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
                  US CURRICULUM · K
                </span>
                <span>Common Core State Standards Guide</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="mt-4 mb-4 text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[52px]"
              >
                Kindergarten{" "}
                <span className="font-serif italic font-normal text-lav">
                  Curriculum
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="mb-5 max-w-[640px] text-lg font-medium leading-relaxed text-[#e4eae5]"
              >
                Subject-by-subject guide to the Kindergarten Common Core
                curriculum
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.14 }}
                className="mb-6 flex flex-wrap gap-2.5"
              >
                {HERO_BADGES.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white"
                  >
                    {badge}
                  </span>
                ))}
              </motion.div>

              <div className="mb-7 rounded-2xl border border-white/15 bg-white/5 p-4 text-sm text-[#c9d1cb]">
                <b className="block text-white mb-1">About this curriculum</b>
                Based on Common Core State Standards (CCSS), followed by 41 US
                states. Topics and pacing may vary slightly by school district.
              </div>

              <div className="flex flex-wrap gap-3.5">
                <a className={btnCoral} href="#kg-subjects">
                  <span>Explore All 6 Subjects</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link className={btnLav} href="/k-12-tutoring/kindergarten">
                  Kindergarten 1-on-1 Tutoring
                </Link>
              </div>
            </div>

            {/* Right Visual Summary Card */}
            <aside className="relative lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 -z-0 rounded-3xl border-2 border-white/20"
                style={{
                  backgroundColor: "#A3FF66",
                  backgroundImage:
                    "linear-gradient(to right, rgba(22,19,15,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,19,15,0.14) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              />

              <div className="relative z-10 overflow-hidden rounded-[22px] border-2 border-line bg-cream text-ink shadow-[7px_7px_0_#16130f]">
                <div className="relative flex h-44 items-center justify-center border-b-2 border-line bg-white p-4">
                  <img
                    src="/illustrations/kids-studying-from-home-animate.svg"
                    alt="Kindergarten Common Core Curriculum at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    Age 5–6 · 6 Subjects
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Full-Year Coverage
                  </div>
                  <h2 className="mb-3 text-xl font-bold leading-snug tracking-tight">
                    ELA, Math, Science, Social Studies, Arts/PE &amp; SEL
                  </h2>
                  <div className="rounded-xl border-[1.5px] border-line bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink">
                    Q1–Q4 Pacing Maps · <b>CCSS, NGSS, C3 &amp; CASEL</b>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </header>

      {/* Subject-by-Subject Interactive Explorer */}
      <section id="kg-subjects" className="py-16 md:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          {/* Sticky / Clean Filter Bar */}
          <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                6 Kindergarten Learning Areas
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Subject-by-Subject{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Syllabus Breakdown
                </span>
              </h2>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-2xl border-2 border-line bg-white p-1.5 shadow-[4px_4px_0_#16130f]"
              role="tablist"
              aria-label="Kindergarten Subjects"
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
                    className={`relative cursor-pointer rounded-xl px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="usKgSubjPill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-xl border-[1.5px] border-line bg-[#A3FF66]"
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
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-10"
            >
              {/* 1. English Language Arts */}
              {(activeSubject === "all" || activeSubject === "ela") && (
                <article className="rounded-[26px] border-2 border-line bg-white p-6 shadow-[7px_7px_0_#16130f] sm:p-9">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b-2 border-line/10 pb-5">
                    <div>
                      <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                        <BookOpen className="h-3.5 w-3.5 text-[#FF4422]" />
                        CCSS · ELA · Reading · Writing · Speaking · Language
                      </span>
                      <h3 className="text-2xl font-bold sm:text-3xl">
                        📖 English Language Arts
                      </h3>
                    </div>
                  </div>

                  <p className="mb-6 text-[15.5px] leading-relaxed text-muted">
                    In Kindergarten, children go from knowing their ABCs to
                    sounding out and reading simple words. They learn to listen
                    carefully to stories, answer questions about what they
                    heard, and begin writing short sentences — using a mix of
                    drawing, invented spelling, and real letters.
                  </p>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {ELA_DOMAINS.map((dom) => (
                      <div
                        key={dom.title}
                        className="rounded-2xl border-2 border-line bg-cream p-4 shadow-[3px_3px_0_#16130f]"
                      >
                        <h4 className="mb-2.5 text-base font-extrabold text-ink">
                          {dom.title}
                        </h4>
                        <ul className="space-y-1.5 text-xs font-semibold text-ink/85">
                          {dom.items.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="text-[#FF4422]">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8">
                    <h4 className="mb-4 text-lg font-extrabold text-ink">
                      How reading and writing progresses across the year
                    </h4>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {ELA_QUARTERS.map((q) => (
                        <div
                          key={q.quarter}
                          className={`rounded-2xl border-2 border-line p-4 shadow-[3px_3px_0_#16130f] ${q.bg}`}
                        >
                          <div className="mb-2.5 inline-block rounded-full border border-line bg-white px-2.5 py-0.5 text-xs font-extrabold">
                            {q.quarter}
                          </div>
                          <ul className="space-y-1.5 text-xs font-bold text-ink">
                            {q.items.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span className="text-[#FF4422]">✓</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              )}

              {/* 2. Mathematics */}
              {(activeSubject === "all" || activeSubject === "math") && (
                <article className="rounded-[26px] border-2 border-line bg-white p-6 shadow-[7px_7px_0_#16130f] sm:p-9">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b-2 border-line/10 pb-5">
                    <div>
                      <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink">
                        <Calculator className="h-3.5 w-3.5 text-[#FF4422]" />
                        CCSS · Math · Numbers · Operations · Shapes · Measurement
                      </span>
                      <h3 className="text-2xl font-bold sm:text-3xl">
                        🔢 Mathematics
                      </h3>
                    </div>
                  </div>

                  <p className="mb-6 text-[15.5px] leading-relaxed text-muted">
                    Kindergarten Math is about building a solid number sense.
                    Children learn to count confidently, understand what numbers
                    mean, do simple addition and subtraction, and start
                    recognising shapes in the world around them.
                  </p>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {MATH_DOMAINS.map((dom) => (
                      <div
                        key={dom.title}
                        className="rounded-2xl border-2 border-line bg-cream p-4 shadow-[3px_3px_0_#16130f]"
                      >
                        <h4 className="mb-2.5 text-base font-extrabold text-ink">
                          {dom.title}
                        </h4>
                        <ul className="space-y-1.5 text-xs font-semibold text-ink/85">
                          {dom.items.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="text-[#FF4422]">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8">
                    <h4 className="mb-4 text-lg font-extrabold text-ink">
                      How math topics build across the year
                    </h4>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {MATH_QUARTERS.map((q) => (
                        <div
                          key={q.quarter}
                          className={`rounded-2xl border-2 border-line p-4 shadow-[3px_3px_0_#16130f] ${q.bg}`}
                        >
                          <div className="mb-2.5 inline-block rounded-full border border-line bg-white px-2.5 py-0.5 text-xs font-extrabold">
                            {q.quarter}
                          </div>
                          <ul className="space-y-1.5 text-xs font-bold text-ink">
                            {q.items.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span className="text-[#FF4422]">✓</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              )}

              {/* 3. Science */}
              {(activeSubject === "all" || activeSubject === "science") && (
                <article className="rounded-[26px] border-2 border-line bg-[#BAE6FD]/45 p-6 shadow-[7px_7px_0_#16130f] sm:p-9">
                  <div className="mb-5">
                    <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                      <Microscope className="h-3.5 w-3.5 text-[#FF4422]" />
                      NGSS · K · Weather · Living Things · Forces
                    </span>
                    <h3 className="text-2xl font-bold sm:text-3xl">
                      🔬 Science
                    </h3>
                  </div>

                  <p className="mb-6 text-[15.5px] leading-relaxed text-ink/90">
                    Kindergarten Science is all about observing the world
                    through curiosity. Children explore weather patterns,
                    discover what plants and animals need to survive, and
                    investigate how pushes and pulls make things move — mostly
                    through hands-on activities and simple experiments.
                  </p>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {SCIENCE_DOMAINS.map((dom) => (
                      <div
                        key={dom.title}
                        className="rounded-2xl border-2 border-line bg-white p-4 shadow-[3px_3px_0_#16130f]"
                      >
                        <h4 className="mb-2.5 text-base font-extrabold text-ink">
                          {dom.title}
                        </h4>
                        <ul className="space-y-1.5 text-xs font-semibold text-muted">
                          {dom.items.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="text-[#FF4422]">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </article>
              )}

              {/* 4. Social Studies */}
              {(activeSubject === "all" || activeSubject === "social") && (
                <article className="rounded-[26px] border-2 border-line bg-[#FEF08A]/65 p-6 shadow-[7px_7px_0_#16130f] sm:p-9">
                  <div className="mb-5">
                    <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                      <Globe2 className="h-3.5 w-3.5 text-[#FF4422]" />
                      C3 Framework · Community · Geography · History · Economics
                    </span>
                    <h3 className="text-2xl font-bold sm:text-3xl">
                      🌍 Social Studies
                    </h3>
                  </div>

                  <p className="mb-6 text-[15.5px] leading-relaxed text-ink/90">
                    Kindergarteners begin to understand their place in the world
                    — starting with themselves and their family, expanding to
                    the classroom, the community, and the wider country. They
                    explore maps, learn about rules and fairness, and discover
                    how people depend on each other.
                  </p>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {SOCIAL_DOMAINS.map((dom) => (
                      <div
                        key={dom.title}
                        className="rounded-2xl border-2 border-line bg-white p-4 shadow-[3px_3px_0_#16130f]"
                      >
                        <h4 className="mb-2.5 text-base font-extrabold text-ink">
                          {dom.title}
                        </h4>
                        <ul className="space-y-1.5 text-xs font-semibold text-muted">
                          {dom.items.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="text-[#FF4422]">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </article>
              )}

              {/* 5. Arts and Physical Education */}
              {(activeSubject === "all" || activeSubject === "arts") && (
                <article className="rounded-[26px] border-2 border-line bg-[#FBCFE8]/50 p-6 shadow-[7px_7px_0_#16130f] sm:p-9">
                  <div className="mb-5">
                    <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                      <Palette className="h-3.5 w-3.5 text-[#FF4422]" />
                      National Core Arts · Visual Arts · Music · Drama · Movement
                    </span>
                    <h3 className="text-2xl font-bold sm:text-3xl">
                      🎨 Arts and Physical Education
                    </h3>
                  </div>

                  <p className="mb-6 text-[15.5px] leading-relaxed text-ink/90">
                    Creative and physical development are just as important as
                    academics. Arts and PE help children express themselves,
                    build coordination, develop teamwork, and discover a love
                    for movement and creativity.
                  </p>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {ARTS_PE_DOMAINS.map((dom) => (
                      <div
                        key={dom.title}
                        className="rounded-2xl border-2 border-line bg-white p-4 shadow-[3px_3px_0_#16130f]"
                      >
                        <h4 className="mb-2.5 text-base font-extrabold text-ink">
                          {dom.title}
                        </h4>
                        <ul className="space-y-1.5 text-xs font-semibold text-muted">
                          {dom.items.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="text-[#FF4422]">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </article>
              )}

              {/* 6. Social-Emotional Learning */}
              {(activeSubject === "all" || activeSubject === "sel") && (
                <article className="rounded-[26px] border-2 border-line bg-lav2 p-6 shadow-[7px_7px_0_#16130f] sm:p-9">
                  <div className="mb-5">
                    <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                      <HeartHandshake className="h-3.5 w-3.5 text-[#FF4422]" />
                      CASEL · K · Feelings · Relationships · Decision Making
                    </span>
                    <h3 className="text-2xl font-bold sm:text-3xl">
                      💛 Social-Emotional Learning
                    </h3>
                  </div>

                  <p className="mb-6 text-[15.5px] leading-relaxed text-ink/90">
                    SEL is woven into everyday classroom life. Children learn to
                    name their feelings, manage big emotions, show empathy for
                    others, and make responsible choices — skills that support
                    all learning and healthy relationships throughout life.
                  </p>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {SEL_DOMAINS.map((dom) => (
                      <div
                        key={dom.title}
                        className="rounded-2xl border-2 border-line bg-white p-4 shadow-[3px_3px_0_#16130f]"
                      >
                        <h4 className="mb-2.5 text-base font-extrabold text-ink">
                          {dom.title}
                        </h4>
                        <ul className="space-y-1.5 text-xs font-semibold text-muted">
                          {dom.items.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="text-[#FF4422]">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </article>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* How is kindergarten child assessed? */}
      <section className="border-t-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[740px]">
            <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink">
              <ClipboardCheck className="h-3.5 w-3.5" />
              Kindergarten evaluation
            </span>
            <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              How is kindergarten child{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                assessed?
              </span>
            </h2>
            <p className="text-[16px] leading-relaxed text-muted">
              Most states do not give standardized tests in Kindergarten.
              Progress is mainly tracked through teacher observations, learning
              portfolios, and reading check-ins throughout the year.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ASSESSMENT_METHODS.map((item) => (
              <div
                key={item.title}
                className={`rounded-[20px] border-2 border-line p-6 shadow-[5px_5px_0_#16130f] ${item.bg}`}
              >
                <h3 className="mb-2 text-lg font-bold text-ink">
                  {item.title}
                </h3>
                <p className="text-[14.5px] leading-relaxed text-ink/90">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blue Graph-Paper Closing CTA: Do you Need a Tutor For Your Kid? */}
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
                Kindergarten Tutoring
              </div>
              <span className="hidden rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[10px] font-extrabold sm:inline-block">
                1-on-1 Sessions
              </span>
            </div>

            <div className="relative px-6 py-10 text-center sm:px-12 sm:py-12">
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-[#FF4422]" />
                Reading, Math &amp; Foundational Readiness
              </span>

              <h2 className="mx-auto max-w-[700px] text-2xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl">
                Do you Need a Tutor{" "}
                <span className="inline-block bg-[#FF4422] px-2.5 py-0.5 text-white">
                  For Your Kid?
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-[600px] text-[15.5px] leading-relaxed text-muted">
                Tuitioned expert tutors offer personalised 1-on-1 online sessions
                in Reading, Math, and more.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <Link className={btnCoral} href="/k-12-tutoring/kindergarten">
                  <span>Book A Free Session With Kindergarten Tutor</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link className={btnLav} href="/us-curriculum">
                  All US K–12 Curricula
                </Link>
              </div>
            </div>
          </motion.div>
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
              <h4 className="mb-3 font-bold text-white">Resources &amp; Legal</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/us-curriculum"
                    className="underline hover:text-white"
                  >
                    US K-12 Curriculum Guide
                  </Link>
                </li>
                <li>
                  <Link
                    href="/us-curriculum/kindergarten"
                    className="underline hover:text-white"
                  >
                    Kindergarten Curriculum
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
                  <Link href="/terms" className="underline hover:text-white">
                    Terms Of Service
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
