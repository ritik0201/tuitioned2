"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Binary,
  Bot,
  BrainCircuit,
  Code2,
  Cpu,
  Globe,
  Layers,
  Layout,
  MousePointer2,
  Smartphone,
  Sparkles,
  Terminal,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "code-lime",
    gridBg: "#A3FF66",
    pillText: "11 Live Coding Tracks",
    subText: "Web Dev · Python · Java/C++ · AI & Machine Learning",
    cursorText: "Free Coding Trial",
    cursorBg: "#FF4422",
  },
  {
    id: "code-blue",
    gridBg: "#BAE6FD",
    pillText: "Beginner to AI & DSA",
    subText: "Live screen-share coding & real-world project building",
    cursorText: "1-on-1 Code Mentors",
    cursorBg: "#1f4fff",
  },
  {
    id: "code-gold",
    gridBg: "#FEF08A",
    pillText: "Hands-On Projects",
    subText: "Build interactive websites, mobile apps & ML models",
    cursorText: "Flexible Timings",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "CODING MASTERY STARTS HERE",
  "HTML · CSS · JAVASCRIPT · WEB DEVELOPMENT",
  "PYTHON BASICS & ADVANCED · C, C++ & JAVA",
  "DS & ALGORITHMS · APP DEVELOPMENT",
  "MACHINE LEARNING & ARTIFICIAL INTELLIGENCE",
  "BOOK YOUR FREE 1-ON-1 CODING TRIAL",
];

const FILTER_TABS = [
  { id: "all", label: "All Coding Courses (11)" },
  { id: "web-app", label: "Web & App Dev (5)" },
  { id: "core", label: "Languages & DSA (4)" },
  { id: "ai-ml", label: "AI & ML (2)" },
] as const;

type CodingCategory = (typeof FILTER_TABS)[number]["id"];

const CODING_COURSES = [
  {
    id: "html",
    group: "web-app",
    title: "HTML",
    badge: "Web Foundations",
    desc: "Master the fundamentals of web development with our HTML course.",
    titleHref: "/online-coding-tutors/html",
    ctaHref: "/online-coding-tutors/html",
    icon: Code2,
    bg: "bg-white",
    pillBg: "bg-[#BAE6FD]",
  },
  {
    id: "css",
    group: "web-app",
    title: "CSS",
    badge: "Responsive UI & Styling",
    desc: "Craft visually stunning websites with our comprehensive CSS mastery course.",
    titleHref: "/online-coding-tutors/css",
    ctaHref: "/online-coding-tutors/css",
    icon: Layout,
    bg: "bg-lav2",
    pillBg: "bg-lav",
  },
  {
    id: "python-basics",
    group: "core",
    title: "Python Basics",
    badge: "Beginner Friendly",
    desc: "Unlock the power of programming with our beginner-friendly Python Basics course.",
    titleHref: "/online-coding-tutors/python-basic",
    ctaHref: "/online-coding-tutors/python-basic",
    icon: Terminal,
    bg: "bg-[#ECFCCB]",
    pillBg: "bg-[#A3FF66]",
  },
  {
    id: "python-advanced",
    group: "core",
    title: "Python Advanced",
    badge: "OOP · Automation & Data",
    desc: "Elevate your coding skills with our advanced Python mastery course.",
    titleHref: "/online-coding-tutors/python-advanced",
    ctaHref: "/online-coding-tutors/python-advanced",
    icon: Terminal,
    bg: "bg-[#FFF4CC]",
    pillBg: "bg-gold",
  },
  {
    id: "javascript",
    group: "web-app",
    title: "Java Script",
    badge: "Interactive Web Logic",
    desc: "Unleash the full potential of web development with JavaScript mastery.",
    titleHref: "/online-coding-tutors/javascript",
    ctaHref: "/online-coding-tutors/javascript",
    icon: Code2,
    bg: "bg-white",
    pillBg: "bg-[#FEF08A]",
  },
  {
    id: "c-cpp-java",
    group: "core",
    title: "C, C++ Java",
    badge: "Core Computer Science",
    desc: "Master the foundational languages of programming: C, C++, and Java.",
    titleHref: "/learn-c-and-java",
    ctaHref: "/learn-c-and-java",
    icon: Cpu,
    bg: "bg-lav2",
    pillBg: "bg-lav",
  },
  {
    id: "web-development",
    group: "web-app",
    title: "Web Development",
    badge: "Full-Stack Projects",
    desc: "Build dynamic, interactive websites with our comprehensive web development course.",
    titleHref: "/online-coding-tutors/web-development",
    ctaHref: "/online-coding-tutors/web-development",
    icon: Globe,
    bg: "bg-[#ECFCCB]",
    pillBg: "bg-[#A3FF66]",
  },
  {
    id: "ds-algo",
    group: "core",
    title: "DS Algo",
    badge: "Problem Solving & Interviews",
    desc: "Unlock the secrets of efficient problem-solving with our DS Algo course.",
    titleHref: "/learn-data-structures-and-algorithms",
    ctaHref: "/learn-data-structures-and-algorithms",
    icon: Binary,
    bg: "bg-[#FFF4CC]",
    pillBg: "bg-gold",
  },
  {
    id: "machine-learning",
    group: "ai-ml",
    title: "Machine Learning",
    badge: "Data & Intelligent Models",
    desc: "Dive into the world of intelligent systems with our Machine Learning course.",
    titleHref: "/learn-machine-learning",
    ctaHref: "/learn-machine-learning",
    icon: BrainCircuit,
    bg: "bg-white",
    pillBg: "bg-[#BAE6FD]",
  },
  {
    id: "artificial-intelligence",
    group: "ai-ml",
    title: "Artificial Intelligence",
    badge: "Future-Ready AI",
    desc: "Explore the limitless possibilities of AI with our comprehensive course.",
    titleHref: "/learn-artificial-intelligence",
    ctaHref: "/learn-artificial-intelligence",
    icon: Bot,
    bg: "bg-[#FBCFE8]/45",
    pillBg: "bg-[#FBCFE8]",
  },
  {
    id: "app-development",
    group: "web-app",
    title: "App Development",
    badge: "Mobile & UI Builds",
    desc: "Bring your app ideas to life with our app development course.",
    titleHref: "/learn-app-development",
    ctaHref: "/learn-app-development",
    icon: Smartphone,
    bg: "bg-[#ECFCCB]",
    pillBg: "bg-[#A3FF66]",
  },
] as const;

const CODING_FAQS = [
  {
    q: "How do I access the free trial for coding courses?",
    a: "Click 'Book a Free Trial' on any coding track or 'Request a Course' to select your language or specialization, experience level, and preferred schedule. We match you with a live coding mentor right away.",
  },
  {
    q: "Are these coding courses suitable for beginners?",
    a: "Yes. Tracks like HTML, CSS, and Python Basics start completely from zero — building logic step by step before progressing to JavaScript, C/C++, Java, DS & Algo, App Dev, or AI/ML.",
  },
  {
    q: "Is there any technical support available during the trial?",
    a: "Yes. Our support team helps before and during your session with editor setup, screen sharing, audio, and live sandbox tools.",
  },
  {
    q: "Can I access course materials after the trial ends?",
    a: "When enrolled in regular sessions, students receive structured lesson notes, coding challenges, project templates, and guided assignments.",
  },
  {
    q: "Are there any additional fees apart from the course fee?",
    a: "No hidden costs. Trial sessions are free, and transparent tuition details are shared based on your selected coding track and weekly schedule.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function OnlineCodingTutorsPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<CodingCategory>("all");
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
      ? CODING_COURSES
      : CODING_COURSES.filter((c) => c.group === activeTab);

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
            <span className="text-[#FEF08A]">Coding Courses</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIVE 1-ON-1 CODING
                </span>
                <span>HTML · Python · JS · C++/Java · DSA · AI &amp; ML · Apps</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[52px]">
                Learn with Ease:{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Coding Mastery
                </span>{" "}
                Starts Here
              </h1>

              <p className="mt-5 max-w-[610px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Build real websites, applications, algorithms, and AI models in
                guided 1-on-1 live classes — from beginner-friendly Python and
                HTML/CSS to competitive Data Structures, C/C++/Java, and Machine
                Learning.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="https://tuition-ed.com/request-a-course/?category_name=Coding"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnCoral}
                >
                  <span>Request a Course</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#coding-courses" className={btnLav}>
                  Explore 11 Courses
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
                    src="/enrichment/coding.svg"
                    alt="Online Coding Courses at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Project-Based Mentorship
                  </div>
                  <h2 className="mb-3 text-xl font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <div className="flex flex-wrap gap-2 text-xs font-bold">
                    <Link
                      href="/online-summer-camp"
                      className="rounded-full border border-line bg-lav2 px-3 py-1 text-ink hover:bg-lav"
                    >
                      Coding Summer Camp →
                    </Link>
                    <Link
                      href="/tutors"
                      className="rounded-full border border-line bg-white px-3 py-1 text-ink hover:bg-cream"
                    >
                      Meet Tutors →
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

      {/* Coding Courses Grid */}
      <section
        id="coding-courses"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Choose Your Tech Track
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                Online{" "}
                <span className="font-serif italic font-normal text-blue">
                  Coding Courses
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
            {visibleCourses.map((course) => {
              const Icon = course.icon;
              return (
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
                        <Icon className="h-5 w-5 text-ink" />
                      </div>
                    </div>

                    <h3 className="text-2xl font-extrabold tracking-tight text-ink">
                      {course.titleHref.startsWith("/") ? (
                        <Link
                          href={course.titleHref}
                          className="hover:text-blue hover:underline"
                        >
                          {course.title}
                        </Link>
                      ) : (
                        <a
                          href={course.titleHref}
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

                  <div className="mt-6 border-t border-black/10 pt-4">
                    {course.ctaHref.startsWith("/") ? (
                      <Link
                        href={course.ctaHref}
                        className="inline-flex items-center gap-1.5 rounded-lg border-2 border-line bg-[#FF4422] px-3.5 py-2 text-xs font-bold text-white shadow-[2px_2px_0_#16130f] transition hover:translate-x-[1px] hover:translate-y-[1px]"
                      >
                        <span>Explore Course</span>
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
                  </div>
                </div>
              );
            })}

            {/* Request a Course Dark Card */}
            <div className="flex flex-col justify-between rounded-[20px] border-2 border-line bg-dark p-6 text-white shadow-[5px_5px_0_#16130f]">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#FEF08A] px-3 py-0.5 text-[11px] font-extrabold text-ink">
                  <Layers className="h-3 w-3" />
                  Custom Coding Request
                </span>
                <h3 className="mt-4 text-2xl font-extrabold text-white">
                  Request a Course
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#cfd7d1]">
                  Expand your horizons. Request your dream course today!
                </p>
              </div>
              <div className="mt-6 border-t border-white/15 pt-4">
                <a
                  href="https://tuition-ed.com/request-a-course/?category_name=Coding"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnCoral}
                >
                  <span>Request a Course</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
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
            {CODING_FAQS.map((faq, index) => {
              const isOpen = openFaqs.includes(index);
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-[14px] border-2 border-line bg-cream shadow-[3px_3px_0_#16130f]"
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
                        isOpen ? "rotate-45 bg-[#A3FF66]" : "bg-white"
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

      {/* Bottom CTA */}
      <section className="bg-graph-paper-blue py-16">
        <div className="mx-auto w-full max-w-[820px] px-5 text-center">
          <div className="rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
              <Code2 className="h-3.5 w-3.5 text-[#FF4422]" />
              Live 1-on-1 Coding Mentors
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Launch Your{" "}
              <span className="font-serif italic font-normal text-blue">
                Coding Journey
              </span>{" "}
              Today
            </h2>
            <p className="mx-auto mt-3 max-w-[540px] text-[15px] text-muted">
              Ready to write your first Python script, craft responsive sites, or
              explore AI and Machine Learning? Book your free coding trial
              today.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3.5">
              <a
                href="https://tuition-ed.com/request-a-course/?category_name=Coding"
                target="_blank"
                rel="noopener noreferrer"
                className={btnCoral}
              >
                <span>Request a Coding Course</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <Link href="/art-and-craft-courses" className={btnLav}>
                Explore Art &amp; Crafts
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
                Live 1-on-1 online coding classes in HTML, CSS, Python,
                JavaScript, C/C++/Java, Web &amp; App Dev, DS Algo, ML, and AI.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Enrichment</h4>
              <ul className="space-y-2 text-xs">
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
                    href="/online-coding-tutors/html"
                    className="underline hover:text-white"
                  >
                    HTML 5 Course
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-coding-tutors/css"
                    className="underline hover:text-white"
                  >
                    CSS Course
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-coding-tutors/javascript"
                    className="underline hover:text-white"
                  >
                    JavaScript Course
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-coding-tutors/web-development"
                    className="underline hover:text-white"
                  >
                    Web Development
                  </Link>
                </li>
                <li>
                  <Link
                    href="/learn-app-development"
                    className="underline hover:text-white"
                  >
                    App Development
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-coding-tutors/python-basic"
                    className="underline hover:text-white"
                  >
                    Python Basics
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-coding-tutors/python-advanced"
                    className="underline hover:text-white"
                  >
                    Python Advanced
                  </Link>
                </li>
                <li>
                  <Link
                    href="/learn-c-and-java"
                    className="underline hover:text-white"
                  >
                    C, C++ &amp; Java
                  </Link>
                </li>
                <li>
                  <Link
                    href="/learn-data-structures-and-algorithms"
                    className="underline hover:text-white"
                  >
                    DS &amp; Algorithms
                  </Link>
                </li>
                <li>
                  <Link
                    href="/learn-machine-learning"
                    className="underline hover:text-white"
                  >
                    Machine Learning
                  </Link>
                </li>
                <li>
                  <Link
                    href="/learn-artificial-intelligence"
                    className="underline hover:text-white"
                  >
                    Artificial Intelligence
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
                <li>
                  <Link
                    href="/online-summer-camp"
                    className="underline hover:text-white"
                  >
                    Online Summer Camps
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Academics</h4>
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
