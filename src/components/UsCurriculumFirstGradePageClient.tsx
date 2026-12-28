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
  Activity,
  GraduationCap,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_BADGES = [
  "🇺🇸 CCSS Aligned (ELA & Math)",
  "🔬 NGSS Aligned & Accelerated",
  "🌍 C3 Social Studies Framework",
  "🎨 Arts, PE & SEL Included",
] as const;

const SUBJECT_TABS = [
  { id: "all", label: "All Core Subjects" },
  { id: "ela", label: "📖 English Language Arts" },
  { id: "math", label: "🔢 Mathematics" },
  { id: "science", label: "🔬 Science" },
  { id: "social", label: "🌍 Social Studies" },
] as const;

type SubjectTab = (typeof SUBJECT_TABS)[number]["id"];

const READING_SKILLS = [
  {
    label: "Phonics & Decoding",
    detail:
      "Master consonant blends (bl, st, tr), digraphs (sh, ch, th), and vowel teams (ai, ea, oa, oo)",
  },
  {
    label: "Sight Words",
    detail: "Learn 100+ high-frequency words for reading fluency",
  },
  {
    label: "Reading Comprehension",
    detail:
      "Understand story elements including characters, setting, and beginning-middle-end structure",
  },
  {
    label: "Text Types",
    detail: "Distinguish between fiction and non-fiction texts",
  },
  {
    label: "Reading Fluency",
    detail:
      "Read grade-level texts with appropriate speed, accuracy, and expression",
  },
] as const;

const WRITING_TYPES = [
  {
    type: "Narrative",
    detail: "Create stories with a clear beginning, middle, and end",
  },
  {
    type: "Informative",
    detail: "Write simple how-to texts and factual descriptions",
  },
  {
    type: "Opinion",
    detail: "State preferences and provide supporting reasons",
  },
] as const;

const WRITING_FOUNDATIONS = [
  {
    label: "Grammar Foundations",
    detail:
      "Correct usage of capitalization and punctuation (periods, question marks, exclamation points)",
  },
  {
    label: "Sentence Structure",
    detail: "Write complete sentences with proper subject-verb agreement",
  },
  {
    label: "Parts of Speech",
    detail: "Identify and use nouns, verbs, and adjectives",
  },
] as const;

const MATH_DOMAINS = [
  {
    title: "Number Sense & Operations",
    bg: "bg-[#A3FF66]/40",
    items: [
      "Count, read, and write numbers up to 120",
      "Understand place value: tens and ones",
      "Master addition and subtraction facts within 20",
      "Solve word problems using addition and subtraction",
      "Understand the relationship between addition and subtraction (fact families)",
    ],
  },
  {
    title: "Measurement & Data",
    bg: "bg-[#FEF08A]/65",
    items: [
      "Measure length using non-standard and standard units",
      "Tell and write time to the hour and half-hour",
      "Organize and interpret simple data using charts and graphs",
      "Recognize and count coins (pennies, nickels, dimes, quarters)",
    ],
  },
  {
    title: "Geometry",
    bg: "bg-[#BAE6FD]/50",
    items: [
      "Identify and create 2D shapes (triangles, squares, rectangles, circles, hexagons)",
      "Recognize 3D shapes (cubes, cones, cylinders, spheres)",
      "Partition shapes into halves and quarters",
      "Understand spatial relationships and positional words",
    ],
  },
] as const;

const SCIENCE_DOMAINS = [
  {
    title: "Physical Science",
    items: [
      "Explore matter (solid, liquid, gas)",
      "Investigate how objects move (push, pull, speed, direction)",
      "Discover light and sound",
    ],
  },
  {
    title: "Life Science",
    items: [
      "Study plant and animal life cycles",
      "Learn about different habitats and ecosystems",
      "Understand what living things need to survive",
      "Explore hereditary traits (parents and offspring)",
    ],
  },
  {
    title: "Earth & Space Science",
    items: [
      "Observe and record weather patterns",
      "Understand seasonal changes",
      "Learn about the sun, moon, and stars",
      "Discover patterns in the sky",
    ],
  },
] as const;

const SOCIAL_STUDIES_DOMAINS = [
  {
    title: "Geography",
    items: [
      "Read and create simple maps",
      "Use directional words (north, south, east, west)",
      "Identify continents and oceans",
      "Understand local, state, and country distinctions",
    ],
  },
  {
    title: "Civics & Government",
    items: [
      "Learn about rules, laws, and civic responsibilities",
      "Discover American symbols (flag, Statue of Liberty, bald eagle)",
      "Learn about national holidays and their significance",
    ],
  },
  {
    title: "Economics",
    items: [
      "Understand needs vs. wants",
      "Learn about goods and services",
      "Discover how people earn, save, and spend money",
      "Explore different jobs in the community",
    ],
  },
  {
    title: "History & Culture",
    items: [
      "Study community helpers and their roles",
      "Learn about important historical figures",
      "Explore family traditions and cultural diversity",
      "Understand how communities change over time",
    ],
  },
] as const;

const ADDITIONAL_AREAS = [
  {
    title: "Creative Arts",
    icon: Palette,
    bg: "bg-[#FBCFE8]/55",
    items: [
      "Visual arts: Drawing, painting, and basic art concepts",
      "Music: Rhythm, melody, and simple songs",
      "Creative expression and imagination development",
    ],
  },
  {
    title: "Physical Education & Health",
    icon: Activity,
    bg: "bg-[#A3FF66]/40",
    items: [
      "Gross motor skills development",
      "Coordination and balance activities",
      "Healthy habits (nutrition, hygiene, exercise)",
      "Teamwork and sportsmanship",
    ],
  },
  {
    title: "Social-Emotional Learning (SEL)",
    icon: HeartHandshake,
    bg: "bg-[#BAE6FD]/50",
    items: [
      "Identifying and managing emotions",
      "Building positive relationships",
      "Problem-solving and conflict resolution",
      "Developing self-confidence and resilience",
      "Following classroom rules and routines",
    ],
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function UsCurriculumFirstGradePageClient() {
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
            <span className="text-lav">1st Grade</span>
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
                  US CURRICULUM · GRADE 1
                </span>
                <span>CCSS · NGSS · C3 Framework</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="mt-4 mb-4 text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[52px]"
              >
                Grade 1 Curriculum -{" "}
                <span className="font-serif italic font-normal text-lav">
                  USA
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="mb-6 max-w-[640px] text-[16px] leading-relaxed text-[#c9d1cb]"
              >
                Grade 1 curriculum is carefully designed to align with Common
                Core State Standards (CCSS), Next Generation Science Standards
                (NGSS), and the C3 Framework for Social Studies; these standards
                are followed by schools across the United States.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16 }}
                className="mb-7 flex flex-wrap gap-2.5"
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

              <div className="flex flex-wrap gap-3.5">
                <a className={btnCoral} href="#g1-core-subjects">
                  <span>Explore Core Subjects</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link className={btnLav} href="/k-12-tutoring/1st-grade">
                  1st Grade 1-on-1 Tutoring
                </Link>
              </div>
            </div>

            {/* Right Visual Summary Card */}
            <aside className="relative lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 -z-0 rounded-3xl border-2 border-white/20"
                style={{
                  backgroundColor: "#BAE6FD",
                  backgroundImage:
                    "linear-gradient(to right, rgba(22,19,15,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,19,15,0.14) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              />

              <div className="relative z-10 overflow-hidden rounded-[22px] border-2 border-line bg-cream text-ink shadow-[7px_7px_0_#16130f]">
                <div className="relative flex h-44 items-center justify-center border-b-2 border-line bg-white p-4">
                  <img
                    src="/illustrations/daily-class.svg"
                    alt="Grade 1 Curriculum USA at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    100+ Sight Words · Numbers to 120
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Core + Additional Areas
                  </div>
                  <h2 className="mb-3 text-xl font-bold leading-snug tracking-tight">
                    ELA, Math, Science, Social Studies, Arts, PE &amp; SEL
                  </h2>
                  <div className="rounded-xl border-[1.5px] border-line bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink">
                    US National Standards · <b>Ages 6–7 Syllabus</b>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </header>

      {/* Core Subjects */}
      <section id="g1-core-subjects" className="py-16 md:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                US Grade 1 Academic Framework
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Core{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Subjects
                </span>
              </h2>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-2xl border-2 border-line bg-white p-1.5 shadow-[4px_4px_0_#16130f]"
              role="tablist"
              aria-label="Grade 1 Core Subjects"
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
                        layoutId="usG1SubjPill"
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
                  <div className="mb-6 border-b-2 border-line/10 pb-5">
                    <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                      <BookOpen className="h-3.5 w-3.5 text-[#FF4422]" />
                      CCSS · Reading &amp; Writing
                    </span>
                    <h3 className="text-2xl font-bold sm:text-3xl">
                      English Language Arts (Reading &amp; Writing)
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {/* Reading Skills */}
                    <div className="rounded-2xl border-2 border-line bg-[#FEF08A]/45 p-5 shadow-[4px_4px_0_#16130f]">
                      <h4 className="mb-4 text-xl font-extrabold text-ink">
                        Reading Skills
                      </h4>
                      <div className="space-y-3">
                        {READING_SKILLS.map((skill) => (
                          <div
                            key={skill.label}
                            className="rounded-xl border border-line bg-white p-3.5 text-sm"
                          >
                            <b className="text-ink">{skill.label}:</b>{" "}
                            <span className="text-muted">{skill.detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Writing Skills */}
                    <div className="rounded-2xl border-2 border-line bg-[#BAE6FD]/45 p-5 shadow-[4px_4px_0_#16130f]">
                      <h4 className="mb-4 text-xl font-extrabold text-ink">
                        Writing Skills
                      </h4>

                      <div className="mb-4 rounded-xl border border-line bg-white p-4">
                        <b className="mb-2 block text-sm text-ink">
                          Three Writing Types:
                        </b>
                        <ul className="space-y-2 text-sm">
                          {WRITING_TYPES.map((w) => (
                            <li key={w.type} className="flex items-start gap-2">
                              <span className="text-[#FF4422]">•</span>
                              <span>
                                <b>{w.type}:</b>{" "}
                                <span className="text-muted">{w.detail}</span>
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3">
                        {WRITING_FOUNDATIONS.map((wf) => (
                          <div
                            key={wf.label}
                            className="rounded-xl border border-line bg-white p-3.5 text-sm"
                          >
                            <b className="text-ink">{wf.label}:</b>{" "}
                            <span className="text-muted">{wf.detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              )}

              {/* 2. Mathematics */}
              {(activeSubject === "all" || activeSubject === "math") && (
                <article className="rounded-[26px] border-2 border-line bg-white p-6 shadow-[7px_7px_0_#16130f] sm:p-9">
                  <div className="mb-6 border-b-2 border-line/10 pb-5">
                    <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink">
                      <Calculator className="h-3.5 w-3.5 text-[#FF4422]" />
                      CCSS · Grade 1 Mathematics
                    </span>
                    <h3 className="text-2xl font-bold sm:text-3xl">
                      Mathematics
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                    {MATH_DOMAINS.map((dom) => (
                      <div
                        key={dom.title}
                        className={`rounded-2xl border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${dom.bg}`}
                      >
                        <h4 className="mb-3 text-lg font-extrabold text-ink">
                          {dom.title}
                        </h4>
                        <ul className="space-y-2 rounded-xl border border-line bg-white/95 p-4 text-sm font-semibold text-ink">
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

              {/* 3. Science */}
              {(activeSubject === "all" || activeSubject === "science") && (
                <article className="rounded-[26px] border-2 border-line bg-[#A3FF66]/35 p-6 shadow-[7px_7px_0_#16130f] sm:p-9">
                  <div className="mb-6">
                    <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                      <Microscope className="h-3.5 w-3.5 text-[#FF4422]" />
                      NGSS-Aligned &amp; Accelerated
                    </span>
                    <h3 className="text-2xl font-bold sm:text-3xl">
                      Science (NGSS-Aligned &amp; Accelerated)
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    {SCIENCE_DOMAINS.map((dom) => (
                      <div
                        key={dom.title}
                        className="rounded-2xl border-2 border-line bg-white p-5 shadow-[4px_4px_0_#16130f]"
                      >
                        <h4 className="mb-3 text-lg font-extrabold text-ink">
                          {dom.title}
                        </h4>
                        <ul className="space-y-2 text-sm font-semibold text-muted">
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
                  <div className="mb-6">
                    <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                      <Globe2 className="h-3.5 w-3.5 text-[#FF4422]" />
                      C3 Framework-Aligned
                    </span>
                    <h3 className="text-2xl font-bold sm:text-3xl">
                      Social Studies (C3 Framework-Aligned)
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {SOCIAL_STUDIES_DOMAINS.map((dom) => (
                      <div
                        key={dom.title}
                        className="rounded-2xl border-2 border-line bg-white p-5 shadow-[4px_4px_0_#16130f]"
                      >
                        <h4 className="mb-3 text-lg font-extrabold text-ink">
                          {dom.title}
                        </h4>
                        <ul className="space-y-2 text-xs font-semibold text-muted">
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

      {/* Additional Learning Areas */}
      <section className="border-t-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[700px]">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Whole-Child Development
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              Additional{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Learning Areas
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {ADDITIONAL_AREAS.map((area) => {
              const Icon = area.icon;
              return (
                <div
                  key={area.title}
                  className={`rounded-[22px] border-2 border-line p-6 shadow-[5px_5px_0_#16130f] ${area.bg}`}
                >
                  <div className="mb-3 flex items-center gap-2">
                    <Icon className="h-5 w-5 text-[#FF4422]" />
                    <h3 className="text-xl font-bold">{area.title}</h3>
                  </div>
                  <ul className="space-y-2 rounded-xl border border-line bg-white/95 p-4 text-sm font-semibold text-ink">
                    {area.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#FF4422]">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Blue Graph-Paper Closing CTA */}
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
                1st Grade Free Trial
              </div>
              <span className="hidden rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[10px] font-extrabold sm:inline-block">
                CCSS · NGSS · C3
              </span>
            </div>

            <div className="relative px-6 py-10 text-center sm:px-12 sm:py-12">
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-[#FF4422]" />
                Math, English, Science &amp; Writing
              </span>

              <h2 className="mx-auto max-w-[700px] text-2xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl">
                Want an Expert Online Tutor for Your{" "}
                <span className="inline-block bg-[#FF4422] px-2.5 py-0.5 text-white">
                  First Grader?
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-[600px] text-[15.5px] leading-relaxed text-muted">
                Tuitioned experienced tutors provide dedicated support in Math,
                English, Science and Writing. We help your child master
                essential first-grade skills while fostering a lifelong love of
                learning.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Claim Your Free Trial Now</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link className={btnLav} href="/k-12-tutoring/1st-grade">
                  1st Grade Tutoring Program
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
                  <Link
                    href="/us-curriculum/1st-grade"
                    className="underline hover:text-white"
                  >
                    Grade 1 Curriculum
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
                    Terms of Service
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
