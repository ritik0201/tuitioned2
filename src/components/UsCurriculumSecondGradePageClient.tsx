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
  GraduationCap,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_BADGES = [
  "🎂 Age 7–8",
  "🗓 Full-year coverage",
  "🇺🇸 Common Core (41 states)",
] as const;

const SUBJECT_TABS = [
  { id: "all", label: "All 3 Subjects" },
  { id: "ela", label: "📖 English Language Arts" },
  { id: "math", label: "🔢 Mathematics" },
  { id: "science", label: "🔬 Science" },
] as const;

type SubjectTab = (typeof SUBJECT_TABS)[number]["id"];

const ELA_AREAS = [
  {
    title: "Phonics and Word Study",
    detail: "Common spelling patterns, sight words",
    bg: "bg-[#FEF08A]/65",
  },
  {
    title: "Reading Comprehension",
    detail: "Characters and settings, asking and answering questions",
    bg: "bg-[#A3FF66]/40",
  },
  {
    title: "Vocabulary",
    detail: "Learning new words, synonyms and antonyms",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    title: "Writing",
    detail:
      "Complete sentences, simple paragraphs, short stories, editing for spelling and grammar",
    bg: "bg-[#FBCFE8]/50",
  },
  {
    title: "Grammar and Language",
    detail:
      "Nouns, verbs and adjectives, capitalisation rules, using commas, types of sentences",
    bg: "bg-lav2",
  },
  {
    title: "Speaking and Listening",
    detail:
      "Following instructions, group discussions, retelling stories, listening and responding",
    bg: "bg-[#a7f3d0]/45",
  },
] as const;

const MATH_AREAS = [
  {
    title: "3-Digit Addition & Subtraction",
    detail:
      "Addition and subtraction up to 3-digit numbers, mental maths strategies, word problems",
    bg: "bg-[#A3FF66]/40",
  },
  {
    title: "Multiplication & Division",
    detail: "Basic Multiplication and division",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    title: "Fractions",
    detail: "Fractions, fractions of shapes and objects",
    bg: "bg-[#FEF08A]/65",
  },
  {
    title: "Measurement & Time",
    detail:
      "Measuring length in cm and inches, comparing height and weight, telling time to five minutes, reading calendars",
    bg: "bg-[#FBCFE8]/50",
  },
  {
    title: "Money",
    detail:
      "Recognising coins and notes, counting amounts, simple addition and subtraction with money, giving change",
    bg: "bg-lav2",
  },
  {
    title: "Geometry",
    detail: "2D and 3D shapes, symmetry, dividing shapes into equal parts",
    bg: "bg-[#a7f3d0]/45",
  },
  {
    title: "Data & Graphs",
    detail: "Bar graphs and picture graphs, answering questions from a graph",
    bg: "bg-[#FEF08A]/65",
  },
] as const;

const SCIENCE_AREAS = [
  {
    title: "Plants and Habitats",
    detail: "growth of plants, types of plants, changes in plants across seasons",
    bg: "bg-[#A3FF66]/40",
  },
  {
    title: "Animals and Habitats",
    detail: "Animal habitats",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    title: "Life Cycles",
    detail:
      "life cycle of a butterfly, life cycle of a frog, Growth of animals",
    bg: "bg-[#FEF08A]/65",
  },
  {
    title: "Matter and Materials",
    detail:
      "Solids, liquids and gases, properties of materials, effects of heating and cooling, sorting objects by properties",
    bg: "bg-[#FBCFE8]/50",
  },
  {
    title: "Weather and Climate",
    detail:
      "Difference between weather and climate, measuring weather, extreme weather events, how weather affects daily life",
    bg: "bg-lav2",
  },
  {
    title: "Earth and Soil",
    detail:
      "What soil is made of, importance of soil, rocks and their properties, how water shapes the land",
    bg: "bg-[#a7f3d0]/45",
  },
  {
    title: "Light and Shadow",
    detail:
      "How light travels, transparent and opaque materials, how shadows are formed, how shadows change",
    bg: "bg-[#FEF08A]/65",
  },
  {
    title: "Forces and Movement",
    detail:
      "Push and pull forces, how force affects movement, gravity, friction",
    bg: "bg-[#BAE6FD]/45",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function UsCurriculumSecondGradePageClient() {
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
            <span className="text-lav">2nd Grade</span>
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
                  US CURRICULUM · GRADE 2
                </span>
                <span>Common Core &amp; NGSS Aligned</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="mt-4 mb-4 text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[52px]"
              >
                Grade 2{" "}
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
                Subject-by-subject guide to the Grade 2 Common Core curriculum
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
                <b className="mb-1 block text-white">About this curriculum</b>
                Based on Common Core State Standards (CCSS), followed by 41 US
                states. Topics and pacing may vary slightly by school district.
              </div>

              <div className="flex flex-wrap gap-3.5">
                <a className={btnCoral} href="#g2-subjects">
                  <span>Explore Grade 2 Subjects</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link className={btnLav} href="/k-12-tutoring/grade-2">
                  Explore Our 2nd Grade Program
                </Link>
              </div>
            </div>

            {/* Right Visual Summary Card */}
            <aside className="relative lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 -z-0 rounded-3xl border-2 border-white/20"
                style={{
                  backgroundColor: "#FBCFE8",
                  backgroundImage:
                    "linear-gradient(to right, rgba(22,19,15,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,19,15,0.14) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              />

              <div className="relative z-10 overflow-hidden rounded-[22px] border-2 border-line bg-cream text-ink shadow-[7px_7px_0_#16130f]">
                <div className="relative flex h-44 items-center justify-center border-b-2 border-line bg-white p-4">
                  <img
                    src="/illustrations/perso-learning.svg"
                    alt="Grade 2 Curriculum USA at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    Age 7–8 · Full Year
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Core Subjects Covered
                  </div>
                  <h2 className="mb-3 text-xl font-bold leading-snug tracking-tight">
                    English Language Arts, Mathematics &amp; Science
                  </h2>
                  <div className="rounded-xl border-[1.5px] border-line bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink">
                    CCSS (41 States) · <b>NGSS Science</b>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </header>

      {/* Subject-by-Subject Interactive Explorer */}
      <section id="g2-subjects" className="py-16 md:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                US Grade 2 Syllabus
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Subject-by-Subject{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Curriculum Guide
                </span>
              </h2>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-2xl border-2 border-line bg-white p-1.5 shadow-[4px_4px_0_#16130f]"
              role="tablist"
              aria-label="Grade 2 Subjects"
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
                        layoutId="usG2SubjPill"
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
                      CCSS · ELA · Reading · Writing · Speaking · Language
                    </span>
                    <h3 className="text-2xl font-bold sm:text-3xl">
                      📖 English Language Arts
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {ELA_AREAS.map((area) => (
                      <div
                        key={area.title}
                        className={`rounded-2xl border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${area.bg}`}
                      >
                        <h4 className="mb-2 text-lg font-extrabold text-ink">
                          {area.title}
                        </h4>
                        <p className="text-sm font-medium leading-relaxed text-ink/90">
                          {area.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              )}

              {/* 2. Mathematics */}
              {(activeSubject === "all" || activeSubject === "math") && (
                <article className="rounded-[26px] border-2 border-line bg-white p-6 shadow-[7px_7px_0_#16130f] sm:p-9">
                  <div className="mb-6 border-b-2 border-line/10 pb-5">
                    <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink">
                      <Calculator className="h-3.5 w-3.5 text-[#FF4422]" />
                      CCSS · Math · Numbers · Operations · Geometry · Measurement
                    </span>
                    <h3 className="text-2xl font-bold sm:text-3xl">
                      🔢 Mathematics
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {MATH_AREAS.map((area) => (
                      <div
                        key={area.title}
                        className={`rounded-2xl border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${area.bg}`}
                      >
                        <h4 className="mb-2 text-base font-extrabold text-ink">
                          {area.title}
                        </h4>
                        <p className="text-xs font-semibold leading-relaxed text-ink/90">
                          {area.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              )}

              {/* 3. Science */}
              {(activeSubject === "all" || activeSubject === "science") && (
                <article className="rounded-[26px] border-2 border-line bg-white p-6 shadow-[7px_7px_0_#16130f] sm:p-9">
                  <div className="mb-6 border-b-2 border-line/10 pb-5">
                    <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#BAE6FD] px-3 py-1 text-xs font-extrabold text-ink">
                      <Microscope className="h-3.5 w-3.5 text-[#FF4422]" />
                      NGSS · Plants, Weather, Living Things, Forces
                    </span>
                    <h3 className="text-2xl font-bold sm:text-3xl">
                      🔬 Science
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {SCIENCE_AREAS.map((area) => (
                      <div
                        key={area.title}
                        className={`rounded-2xl border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${area.bg}`}
                      >
                        <h4 className="mb-2 text-base font-extrabold text-ink">
                          {area.title}
                        </h4>
                        <p className="text-xs font-semibold leading-relaxed text-ink/90">
                          {area.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              )}
            </motion.div>
          </AnimatePresence>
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
                2nd Grade 1-on-1 Support
              </div>
              <span className="hidden rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[10px] font-extrabold sm:inline-block">
                Age 7–8
              </span>
            </div>

            <div className="relative px-6 py-10 text-center sm:px-12 sm:py-12">
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-[#FF4422]" />
                Reading, Math, Science &amp; More
              </span>

              <h2 className="mx-auto max-w-[700px] text-2xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl">
                Do you Need a{" "}
                <span className="inline-block bg-[#FF4422] px-2.5 py-0.5 text-white">
                  2nd Grade Tutor?
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-[600px] text-[15.5px] leading-relaxed text-muted">
                Tuitioned expert tutors offer personalised 1-on-1 online sessions
                in Reading, Math, Science and more.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <Link className={btnCoral} href="/k-12-tutoring/grade-2">
                  <span>Explore Our 2nd Grade Program</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  className={btnLav}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a Free Demo Class
                </a>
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
                  <Link
                    href="/us-curriculum/2nd-grade"
                    className="underline hover:text-white"
                  >
                    Grade 2 Curriculum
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
