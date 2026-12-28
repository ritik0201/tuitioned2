"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Globe,
  GraduationCap,
  Languages,
  Layers,
  MousePointer2,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "lang-gold",
    gridBg: "#FEF08A",
    pillText: "7+ Global Languages",
    subText: "Live 1-on-1 Speaking, Grammar & Culture Immersion",
    cursorText: "IELTS & TOEFL Coaching",
    cursorBg: "#FF4422",
  },
  {
    id: "lang-lav",
    gridBg: "#d9c9ff",
    pillText: "Beginner to C1 Mastery",
    subText: "Spanish, French, German, Japanese, Korean & Hindi",
    cursorText: "Native & Certified Tutors",
    cursorBg: "#1f4fff",
  },
  {
    id: "lang-lime",
    gridBg: "#A3FF66",
    pillText: "Free Trial Session",
    subText: "School, travel, career & exam preparation",
    cursorText: "Flexible Global Timings",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "LANGUAGE MASTERY AT TUITIONED",
  "ENGLISH (IELTS & TOEFL)",
  "FRENCH · GERMAN · SPANISH",
  "JAPANESE · KOREAN · HINDI",
  "1-ON-1 LIVE IMMERSION LESSONS",
  "BEGINNER TO ADVANCED PROFICIENCY",
];

const FILTER_TABS = [
  { id: "all", label: "All Languages (7)" },
  { id: "exam", label: "Exam & Global English" },
  { id: "european", label: "European Languages" },
  { id: "asian", label: "Asian Languages" },
] as const;

type LangCategory = (typeof FILTER_TABS)[number]["id"];

const LANGUAGE_COURSES = [
  {
    id: "english-ielts-toefl",
    group: "exam",
    title: "English (IELTS & TOEFL)",
    badge: "Academic & Exam Proficiency",
    desc: "Achieve language proficiency with expert guidance in IELTS and TOEFL.",
    ctaHref: "/online-language-tutors/ielts-toefl",
    internalHref: "/online-language-tutors/ielts-toefl",
    internalLabel: "Explore IELTS & TOEFL",
    bg: "bg-white",
    pillBg: "bg-[#BAE6FD]",
  },
  {
    id: "french",
    group: "european",
    title: "French",
    badge: "DELF · School & Conversation",
    desc: "Embark on a journey through French language and culture immersion.",
    ctaHref: "/online-language-tutors/french",
    internalHref: "/online-language-tutors/french",
    internalLabel: "Explore French Program",
    bg: "bg-lav2",
    pillBg: "bg-lav",
  },
  {
    id: "german",
    group: "european",
    title: "German",
    badge: "Goethe · A1 to C2",
    desc: "Unlock the richness of German language and cultural exploration.",
    ctaHref: "/online-language-tutors/german",
    internalHref: "/online-language-tutors/german",
    internalLabel: "Explore German Program",
    bg: "bg-[#FFF4CC]",
    pillBg: "bg-gold",
  },
  {
    id: "japanese",
    group: "asian",
    title: "Japanese",
    badge: "JLPT · Kana & Kanji",
    desc: "Embark on an adventure in Japanese language and cultural immersion.",
    ctaHref: "/online-language-tutors/japanese",
    internalHref: "/online-language-tutors/japanese",
    internalLabel: "Explore Japanese Program",
    bg: "bg-[#FBCFE8]/45",
    pillBg: "bg-[#FBCFE8]",
  },
  {
    id: "korean",
    group: "asian",
    title: "Korean",
    badge: "TOPIK · Hangul & Fluency",
    desc: "Dive into Korean language and culture with immersive learning experiences.",
    ctaHref: "/online-language-tutors/korean",
    internalHref: "/online-language-tutors/korean",
    internalLabel: "Explore Korean Program",
    bg: "bg-[#ECFCCB]",
    pillBg: "bg-[#A3FF66]",
  },
  {
    id: "spanish",
    group: "european",
    title: "Spanish",
    badge: "DELE · A1 to C2",
    desc: "Immerse yourself in Spanish language and vibrant cultural experiences.",
    ctaHref: "/online-language-tutors/spanish",
    internalHref: "/tutors/aatika-khan",
    internalLabel: "View Tutor: Aatika Khan",
    bg: "bg-[#FFF4CC]",
    pillBg: "bg-gold",
  },
  {
    id: "hindi",
    group: "asian",
    title: "Hindi",
    badge: "Native-Speaking Tutors",
    desc: "Learn hindi from the best native hindi speaking tutors.",
    ctaHref:
      "https://tuition-ed.com/request-a-course/?category_name=Languages",
    bg: "bg-white",
    pillBg: "bg-[#FEF08A]",
  },
] as const;

const LANGUAGE_FAQS = [
  {
    q: "How do I access the free trial for language courses?",
    a: "Click any 'Book a Free Trial' button or 'Request a Course' on this page to pick your target language, preferred schedule, and timezone. Our team confirms your live 1-on-1 trial session right away.",
  },
  {
    q: "Are these language courses suitable for beginners?",
    a: "Yes. Every language track adapts to your starting level — from absolute beginners learning alphabets and basic phrases to advanced learners targeting IELTS/TOEFL, DELF, Goethe, JLPT, TOPIK, or C1 fluency.",
  },
  {
    q: "Is there any technical support available during the trial?",
    a: "Yes. Our student support team assists before and during your live session via email and support chat to ensure smooth audio, video, and digital whiteboard access.",
  },
  {
    q: "Can I access course materials after the trial ends?",
    a: "When you continue with regular lessons, you receive ongoing structured worksheets, vocabulary notes, practice exercises, and lesson resources through Tuitioned's learning portal.",
  },
  {
    q: "Are there any additional fees apart from the course fee?",
    a: "No hidden charges. The trial class is free, and regular 1-on-1 plan pricing is shared transparently once you select your language track and weekly schedule.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function OnlineLanguageTutorsPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<LangCategory>("all");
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
  const visibleCourses =
    activeTab === "all"
      ? LANGUAGE_COURSES
      : LANGUAGE_COURSES.filter((c) => c.group === activeTab);

  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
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
            <span className="text-[#FEF08A]">Language Courses</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIVE LANGUAGES
                </span>
                <span>IELTS · TOEFL · French · German · Japanese · Korean · Spanish · Hindi</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[52px]">
                Language Mastery: Explore Our Diverse{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Language Courses
                </span>
              </h1>

              <p className="mt-5 max-w-[610px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Build fluency, pronunciation, exam confidence, and cultural
                understanding through live 1-on-1 language sessions tailored to
                your goals — whether for school exams, IELTS/TOEFL, travel, or
                career growth.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="https://tuition-ed.com/request-a-course/?category_name=Languages"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnCoral}
                >
                  <span>Request a Course</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#language-courses" className={btnLav}>
                  Explore 7 Languages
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
                    src="/enrichment/learning-languages.svg"
                    alt="Online Language Courses at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Interactive 1-on-1 Fluency
                  </div>
                  <h2 className="mb-3 text-xl font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <div className="flex flex-wrap gap-2 text-xs font-bold">
                    <Link
                      href="/tutors/aatika-khan"
                      className="rounded-full border border-line bg-lav2 px-3 py-1 text-ink hover:bg-lav"
                    >
                      Aatika Khan · Spanish C1 →
                    </Link>
                    <Link
                      href="/tutors"
                      className="rounded-full border border-line bg-white px-3 py-1 text-ink hover:bg-cream"
                    >
                      View All Tutors →
                    </Link>
                  </div>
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

      {/* Language Courses Directory */}
      <section
        id="language-courses"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Choose Your Language Track
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                Diverse{" "}
                <span className="font-serif italic font-normal text-blue">
                  Language Courses
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`cursor-pointer rounded-full border-2 border-line px-3.5 py-1.5 text-xs font-extrabold transition ${
                    activeTab === tab.id
                      ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                      : "bg-white text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCourses.map((course) => (
              <div
                key={course.id}
                className={`flex flex-col justify-between rounded-[20px] border-2 border-line ${course.bg} p-6 shadow-[5px_5px_0_#16130f] transition hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#16130f]`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full border border-line ${course.pillBg} px-3 py-0.5 text-[11px] font-extrabold text-ink`}
                    >
                      {course.badge}
                    </span>
                    <div className="grid h-10 w-10 place-items-center rounded-xl border-2 border-line bg-white shadow-[2px_2px_0_#16130f]">
                      <Languages className="h-5 w-5 text-ink" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-extrabold tracking-tight text-ink">
                    {course.ctaHref.startsWith("/") ? (
                      <Link
                        href={course.ctaHref}
                        className="hover:text-blue hover:underline"
                      >
                        {course.title}
                      </Link>
                    ) : (
                      <a
                        href={course.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-blue hover:underline"
                      >
                        {course.title}
                      </a>
                    )}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {course.desc}
                  </p>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-black/10 pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {course.ctaHref.startsWith("/") ? (
                      <Link
                        href={course.ctaHref}
                        className="inline-flex items-center gap-1.5 rounded-lg border-2 border-line bg-[#FF4422] px-3.5 py-2 text-xs font-bold text-white shadow-[2px_2px_0_#16130f] transition hover:translate-x-[1px] hover:translate-y-[1px]"
                      >
                        <span>Book a Free Trial</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <a
                        href={course.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border-2 border-line bg-[#FF4422] px-3.5 py-2 text-xs font-bold text-white shadow-[2px_2px_0_#16130f] transition hover:translate-x-[1px] hover:translate-y-[1px]"
                      >
                        <span>Book a Free Trial</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {"internalHref" in course && course.internalHref && (
                      <Link
                        href={course.internalHref}
                        className="text-xs font-extrabold text-blue underline underline-offset-2"
                      >
                        {course.internalLabel} →
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Request a Course Dark Card */}
            <div className="flex flex-col justify-between rounded-[20px] border-2 border-line bg-dark p-6 text-white shadow-[5px_5px_0_#16130f]">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#FEF08A] px-3 py-0.5 text-[11px] font-extrabold text-ink">
                  <Layers className="h-3 w-3" />
                  Custom Language Request
                </span>
                <h3 className="mt-4 text-2xl font-extrabold text-white">
                  Request a Course
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#cfd7d1]">
                  Embark on your learning journey. Request your desired course
                  today!
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5 pt-2">
                <a
                  href="https://tuition-ed.com/request-a-course/?category_name=Languages"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border-2 border-line bg-[#A3FF66] px-4 py-2.5 text-xs font-extrabold text-ink shadow-[3px_3px_0_#16130f] transition hover:-translate-y-0.5"
                >
                  <span>Request a Course</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-1.5 rounded-xl border-2 border-white/30 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/20"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Language Tutors Strip */}
      <section className="border-b-2 border-line bg-white py-14">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[22px] border-2 border-line bg-lav2 p-6 shadow-[6px_6px_0_#16130f] sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-[660px]">
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-blue" />
                <span>Meet Our Verified Language Tutors</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Learn Directly With Fluent Specialists
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Study Spanish with C1-certified tutor{" "}
                <Link
                  href="/tutors/aatika-khan"
                  className="font-bold text-blue underline"
                >
                  Aatika Khan
                </Link>
                , German with JNU graduate Aditi Yadav, French &amp; English
                with Anand, or Arabic with Mohammed Ali Sahib.
              </p>
            </div>
            <Link href="/tutors" className={btnCoral}>
              <span>Meet Language Tutors</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[820px] px-5">
          <div className="text-center">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Quick Answers to Commonly Asked Questions
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Frequently Asked{" "}
              <span className="font-serif italic font-normal">Questions</span>
            </h2>
          </div>

          <div className="mt-9 space-y-3">
            {LANGUAGE_FAQS.map((faq, index) => {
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

      {/* Dark Footer */}
      <footer className="bg-[#111111] pb-10 text-sm text-[#aeb8b1]">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h4 className="mb-3 font-bold text-white">Tuitioned</h4>
              <p className="leading-relaxed">
                Live 1-on-1 language mastery and K-12 tutoring across 10+
                countries.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Language Courses</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/online-language-tutors"
                    className="underline hover:text-white"
                  >
                    All Language Courses
                  </Link>
                </li>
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
                    French Course
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-language-tutors/german"
                    className="underline hover:text-white"
                  >
                    German Course
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-language-tutors/japanese"
                    className="underline hover:text-white"
                  >
                    Japanese Course
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-language-tutors/korean"
                    className="underline hover:text-white"
                  >
                    Korean Course
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-language-tutors/spanish"
                    className="underline hover:text-white"
                  >
                    Spanish Course
                  </Link>
                </li>
                <li>
                  <Link
                    href="/tutors/aatika-khan"
                    className="underline hover:text-white"
                  >
                    Spanish Tutor (Aatika Khan)
                  </Link>
                </li>
                <li>
                  <Link href="/english" className="underline hover:text-white">
                    Online English Tutoring
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Programs</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/k-12-tutoring"
                    className="underline hover:text-white"
                  >
                    K-12 Tutoring
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-summer-camp"
                    className="underline hover:text-white"
                  >
                    Online Summer Camps
                  </Link>
                </li>
                <li>
                  <Link href="/tutors" className="underline hover:text-white">
                    Our Tutors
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
