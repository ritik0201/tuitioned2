"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Clock,
  Compass,
  FileCode2,
  GraduationCap,
  Layers,
  Laptop,
  MessageCircle,
  MousePointer2,
  Sparkles,
  Terminal,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "pya-gold",
    gridBg: "#FEF08A",
    pillText: "Basics to Pythonic Mastery",
    subText: "OOP · Decorators · Generators · Context Managers · Heaps",
    cursorText: "Free Python Trial",
    cursorBg: "#FF4422",
  },
  {
    id: "pya-lav",
    gridBg: "#d9c9ff",
    pillText: "10 Career & Learning Benefits",
    subText: "Web Dev, Automation, Data Analysis & Machine Learning prep",
    cursorText: "1-on-1 Live Mentors",
    cursorBg: "#1f4fff",
  },
  {
    id: "pya-lime",
    gridBg: "#A3FF66",
    pillText: "Portfolio-Ready Code",
    subText: "Hands-on debugging, error handling & real-world datasets",
    cursorText: "Lifetime Resources",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "LEARN PYTHON ADVANCED WITH TUITIONED",
  "LIST COMPREHENSIONS · LAMBDAS · OOP · DECORATORS · GENERATORS",
  "CONTEXT MANAGERS · SETS · HEAPS · QUEUES · DEBUGGING",
  "LIVE 1-ON-1 MENTORSHIP FOR BEGINNERS & EXPERTS",
  "WEB DEV · AUTOMATION · DATA SCIENCE · AI READY",
  "CLAIM YOUR FREE PYTHON ADVANCED TRIAL",
];

const TOP_ADVANTAGES = [
  {
    num: "01",
    title: "Accessibility and Convenience",
    desc: "Learn Python from anywhere globally with zero commute — balancing live classes seamlessly alongside school or full-time work.",
    icon: Clock,
  },
  {
    num: "02",
    title: "Structured Learning Path",
    desc: "Follow a clear progression from Python syntax and built-in data structures into web apps, data analysis, and machine learning.",
    icon: Compass,
  },
  {
    num: "03",
    title: "Interactive Learning Experience",
    desc: "Live real-time coding, interactive quizzes, challenges, and practical problems keep retention high and active.",
    icon: Laptop,
  },
  {
    num: "04",
    title: "Access to Expert Instructors",
    desc: "Experienced Python engineers teach not only the “how” behind syntax, but the deeper architectural “why.”",
    icon: GraduationCap,
  },
  {
    num: "05",
    title: "Networking Opportunities",
    desc: "Connect inside an engaged learner and mentor community to exchange code ideas, collaborate on projects, and grow professionally.",
    icon: Users,
  },
  {
    num: "06",
    title: "Focus on Practical Skills",
    desc: "Build automation workflows, web tools, and dataset analyses so your portfolio proves real engineering capability.",
    icon: Briefcase,
  },
  {
    num: "07",
    title: "Continuous Learning & Resources",
    desc: "Revisit recorded lectures, supplementary guides, and discussion forums anytime as the Python ecosystem evolves.",
    icon: BookOpen,
  },
] as const;

const PYTHON_BASICS_MODULES = [
  {
    title: "Introduction to Python",
    desc: "Understand what Python is, why it leads across software & data roles, basic syntax, and writing clean initial scripts.",
  },
  {
    title: "Data Types and Variables",
    desc: "Work cleanly with integers, floats, strings, booleans, and dynamic variable assignments.",
  },
  {
    title: "Control Structures",
    desc: "Control execution flow dynamically using for/while loops and if, elif, and else conditional logic.",
  },
  {
    title: "Functions and Modules",
    desc: "Write reusable parameterized functions with return values and import external Python modules cleanly.",
  },
  {
    title: "Data Structures",
    desc: "Store, query, and organize collections effectively using lists, tuples, and dictionaries.",
  },
  {
    title: "File I/O",
    desc: "Read from and write cleanly to local files so your Python scripts persist data reliably.",
  },
  {
    title: "Error Handling",
    desc: "Recover gracefully from runtime issues using structured try, except, and finally blocks.",
  },
] as const;

const PYTHON_ADVANCED_MODULES = [
  {
    title: "Advanced Python Syntax",
    desc: "Write clean, idiomatic Python using list comprehensions, dictionary comprehensions, and lambda functions.",
  },
  {
    title: "Object-Oriented Programming (OOP)",
    desc: "Architect modular, maintainable systems with classes, objects, encapsulation, inheritance, and polymorphism.",
  },
  {
    title: "Decorators and Generators",
    desc: "Reuse function behavior cleanly via decorators and streamline large-dataset memory with lazy generator iterators.",
  },
  {
    title: "Context Managers",
    desc: "Ensure files, sockets, and database connections open and release reliably using Python context management (`with`).",
  },
  {
    title: "Advanced Data Structures",
    desc: "Apply sets, heaps, and queues to solve algorithmic bottlenecks and optimize real-world performance.",
  },
  {
    title: "Error Handling & Debugging",
    desc: "Combine robust custom exception handling with interactive debugging techniques to isolate and resolve subtle bugs.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function PythonAdvancedPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [syllabusTab, setSyllabusTab] = useState<"advanced" | "basics">(
    "advanced"
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  const scene = HERO_SCENES[sceneIdx];

  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
      <Navbar />

      {/* Dark Hero */}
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
              href="/online-coding-tutors"
              className="underline hover:text-white"
            >
              Coding Courses
            </Link>
            <span>»</span>
            <span className="text-[#FEF08A]">Python Advanced</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>
                  Enjoy a free trial on an exclusive Python Advanced course
                </span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[46px]">
                Benefits of Enrolling in a{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Python Online Course
                </span>{" "}
                for Beginners &amp; Experts
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Move from foundational Python scripts to Pythonic mastery —
                covering OOP, decorators, generators, context managers, heaps &amp;
                queues, and debugging for high-demand careers in data science,
                automation, web engineering, and AI.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnCoral}
                >
                  <span>Claim Your Free Trial</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#python-syllabus" className={btnLav}>
                  Explore Full Syllabus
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
                    alt="Online Python Advanced Course at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Learn Python Advanced With Tuitioned
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <div className="flex flex-wrap gap-2 text-xs font-bold">
                    <Link
                      href="/online-coding-tutors/python-basic"
                      className="rounded-full border border-line bg-lav2 px-3 py-1 text-ink hover:bg-lav"
                    >
                      Python Basics Track →
                    </Link>
                    <Link
                      href="/online-coding-tutors"
                      className="rounded-full border border-line bg-white px-3 py-1 text-ink hover:bg-cream"
                    >
                      All Coding Tracks →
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

      {/* Top Advantages */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[760px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Why Python Online
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Top Advantages of Choosing Tuitioned’s{" "}
              <span className="font-serif italic font-normal text-blue">
                Online Python Course
              </span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TOP_ADVANTAGES.map((adv) => {
              const Icon = adv.icon;
              return (
                <div
                  key={adv.num}
                  className="rounded-[18px] border-2 border-line bg-cream p-5 shadow-[4px_4px_0_#16130f]"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-full border border-line bg-[#FEF08A] px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
                      {adv.num}
                    </span>
                    <Icon className="h-4 w-4 text-blue" />
                  </div>
                  <h3 className="text-base font-extrabold text-ink">
                    {adv.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {adv.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Basics & Advanced Curriculum Breakdown */}
      <section
        id="python-syllabus"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Complete Progression at Tuitioned
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                Detailed{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Python Course Content
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSyllabusTab("advanced")}
                className={`cursor-pointer rounded-full border-2 border-line px-4 py-1.5 text-xs font-extrabold transition ${
                  syllabusTab === "advanced"
                    ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                    : "bg-white text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                }`}
              >
                Python Advanced (6 Modules)
              </button>
              <button
                type="button"
                onClick={() => setSyllabusTab("basics")}
                className={`cursor-pointer rounded-full border-2 border-line px-4 py-1.5 text-xs font-extrabold transition ${
                  syllabusTab === "basics"
                    ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                    : "bg-white text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                }`}
              >
                Python Basics Refresher (7 Modules)
              </button>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(syllabusTab === "advanced"
              ? PYTHON_ADVANCED_MODULES
              : PYTHON_BASICS_MODULES
            ).map((mod, idx) => (
              <div
                key={mod.title}
                className={`rounded-[20px] border-2 border-line ${
                  syllabusTab === "advanced" ? "bg-white" : "bg-lav2"
                } p-6 shadow-[5px_5px_0_#16130f]`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="rounded-full border border-line bg-[#A3FF66] px-3 py-0.5 text-[11px] font-extrabold text-ink">
                    Module {idx + 1}
                  </span>
                  <FileCode2 className="h-4 w-4 text-ink" />
                </div>
                <h3 className="text-lg font-extrabold text-ink">{mod.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {mod.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f]">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-ink">
                  <Layers className="h-4 w-4 text-blue" />
                  <span>Starting from Zero?</span>
                </div>
                <p className="mt-1 text-sm text-ink/85">
                  Review our full 7-module beginner track on the dedicated Python
                  Basics Tutoring Service page.
                </p>
              </div>
              <Link
                href="/online-coding-tutors/python-basic"
                className={btnLav}
              >
                <span>Open Python Basics</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Conclusion & Closing CTA */}
      <section className="bg-graph-paper-blue py-16">
        <div className="mx-auto w-full max-w-[840px] px-5 text-center">
          <div className="rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
              <MessageCircle className="h-3.5 w-3.5 text-[#FF4422]" />
              Web Dev · Data Analysis · Artificial Intelligence
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Elevate Your{" "}
              <span className="font-serif italic font-normal text-blue">
                Python Engineering
              </span>{" "}
              Journey
            </h2>
            <p className="mx-auto mt-3 max-w-[580px] text-[15px] text-muted">
              Build real-world confidence with personalized 1-on-1 Python
              tutoring across clean syntax, OOP, decorators, generators, and
              advanced algorithms — claim your free trial today.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3.5">
              <a
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
                className={btnCoral}
              >
                <span>Claim Your Free Trial</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <Link href="/online-coding-tutors" className={btnLav}>
                All Coding Courses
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
                Comprehensive 1-on-1 Python tutoring from beginner fundamentals
                through advanced OOP, generators, heaps, and debugging.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Coding Tracks</h4>
              <ul className="space-y-2 text-xs">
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
                    href="/online-coding-tutors/python-basic"
                    className="underline hover:text-white"
                  >
                    Python Basics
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
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Explore</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/online-coding-tutors"
                    className="underline hover:text-white"
                  >
                    All Coding Courses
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
              <Terminal className="h-3.5 w-3.5" />
              <span>© 2026 Tuitioned. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
