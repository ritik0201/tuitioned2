"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Code2,
  Cpu,
  Globe,
  Layers,
  Laptop,
  MessageCircle,
  MousePointer2,
  Rocket,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "js-gold",
    gridBg: "#FEF08A",
    pillText: "#1 Language on the Web",
    subText: "Front-End UI, Node.js Back-End, React Native & Electron",
    cursorText: "Free JS Trial",
    cursorBg: "#FF4422",
  },
  {
    id: "js-blue",
    gridBg: "#BAE6FD",
    pillText: "Zero Setup Needed",
    subText: "Runs natively inside Chrome, Firefox & Safari from day one",
    cursorText: "Full-Stack Career Path",
    cursorBg: "#1f4fff",
  },
  {
    id: "js-lime",
    gridBg: "#A3FF66",
    pillText: "Interactive Projects",
    subText: "Animations, maps, real-time apps & API integrations",
    cursorText: "1-on-1 Live Coaching",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "LEARN JAVASCRIPT ONLINE WITH TUITIONED",
  "DEFAULT LANGUAGE OF MODERN WEB BROWSERS",
  "REACT · ANGULAR · NODE.JS · REACT NATIVE · ELECTRON",
  "BEGINNER FRIENDLY TO FULL-STACK MASTERY",
  "BUILD INTERACTIVE MAPS, ANIMATIONS & REAL-TIME APPS",
  "CLAIM YOUR FREE JAVASCRIPT TRIAL TODAY",
];

const JS_REASONS = [
  {
    num: "01",
    title: "JavaScript is the Most Popular Programming Language",
    desc: "According to developer surveys such as StackOverflow, JavaScript consistently ranks as the top choice globally — powering front-end interfaces, back-end services, and cross-platform apps.",
    icon: TrendingUp,
    bg: "bg-white",
    badge: "bg-[#FEF08A]",
  },
  {
    num: "02",
    title: "It’s the Default Language of the Web",
    desc: "Every modern browser — Chrome, Firefox, Safari — executes JavaScript natively, making it essential for building engaging, dynamic user experiences across the internet.",
    icon: Globe,
    bg: "bg-lav2",
    badge: "bg-lav",
  },
  {
    num: "03",
    title: "JavaScript Goes Beyond the Browser",
    desc: "Build iOS & Android mobile apps with React Native, cross-platform desktop software with Electron, smart IoT projects, and scalable servers via Node.js.",
    icon: Cpu,
    bg: "bg-[#FFF4CC]",
    badge: "bg-gold",
  },
  {
    num: "04",
    title: "JavaScript is Beginner-Friendly",
    desc: "Built right into every web browser, JavaScript lets newcomers write and test code immediately with just a text editor and clear step-by-step tutor guidance.",
    icon: Sparkles,
    bg: "bg-[#ECFCCB]",
    badge: "bg-[#A3FF66]",
  },
  {
    num: "05",
    title: "Versatility: One Language, Many Applications",
    desc: "Move smoothly between browser UI, Node.js servers, mobile apps, interactive games, and browser machine-learning workflows using one unified skill set.",
    icon: Layers,
    bg: "bg-white",
    badge: "bg-[#BAE6FD]",
  },
  {
    num: "06",
    title: "Interactive and Engaging Projects",
    desc: "Craft animated components, interactive maps, responsive form validations, and real-time live updates through practical, portfolio-ready web projects.",
    icon: Laptop,
    bg: "bg-lav2",
    badge: "bg-lav",
  },
  {
    num: "07",
    title: "The Power of Full Stack Development",
    desc: "Work across both the client (React or Angular) and server (Node.js) layers using a single language — a huge advantage for full-stack developer roles.",
    icon: Rocket,
    bg: "bg-[#FFF4CC]",
    badge: "bg-gold",
  },
  {
    num: "08",
    title: "High Demand in the Job Market",
    desc: "From e-commerce platforms and SaaS products to cloud apps and mobile startups, JavaScript proficiency remains one of tech’s most sought-after skills.",
    icon: Briefcase,
    bg: "bg-[#ECFCCB]",
    badge: "bg-[#A3FF66]",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function JavascriptCoursePageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);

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
            <span className="text-[#FEF08A]">JavaScript</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>Enjoy a free trial on an exclusive JavaScript course</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[48px]">
                Why Enrol in a{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  JavaScript Course:
                </span>{" "}
                Top Reasons
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                JavaScript powers dynamic websites, modern frameworks, mobile
                apps, and full-stack servers alike — making it a must-learn
                language for beginners and advancing programmers preparing for
                in-demand developer careers.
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
                <a href="#js-reasons" className={btnLav}>
                  Explore Top Reasons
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
                    alt="Learn JavaScript Online at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Learn JavaScript With Tuitioned
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <div className="flex flex-wrap gap-2 text-xs font-bold">
                    <Link
                      href="/online-coding-tutors/html"
                      className="rounded-full border border-line bg-lav2 px-3 py-1 text-ink hover:bg-lav"
                    >
                      HTML 5 Course →
                    </Link>
                    <Link
                      href="/online-coding-tutors/css"
                      className="rounded-full border border-line bg-white px-3 py-1 text-ink hover:bg-cream"
                    >
                      CSS Course →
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

      {/* 8 Compelling Reasons */}
      <section
        id="js-reasons"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-[740px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Learn JavaScript With Tuitioned
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                Reasons Why You Should Learn{" "}
                <span className="font-serif italic font-normal text-blue">
                  JavaScript Online
                </span>
              </h2>
            </div>
            <a
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
              className={btnCoral}
            >
              <span>Claim Your Free Trial</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {JS_REASONS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className={`flex items-start gap-4 rounded-[20px] border-2 border-line ${item.bg} p-6 shadow-[5px_5px_0_#16130f]`}
                >
                  <div
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border-2 border-line ${item.badge} shadow-[2px_2px_0_#16130f]`}
                  >
                    <Icon className="h-5 w-5 text-ink" />
                  </div>
                  <div>
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-muted">
                      Reason {item.num}
                    </div>
                    <h3 className="text-lg font-extrabold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-graph-paper-blue py-16">
        <div className="mx-auto w-full max-w-[820px] px-5 text-center">
          <div className="rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
              <MessageCircle className="h-3.5 w-3.5 text-[#FF4422]" />
              Front-End · Full-Stack · React Native · Node.js
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Start Building With{" "}
              <span className="font-serif italic font-normal text-blue">
                JavaScript
              </span>{" "}
              Today
            </h2>
            <p className="mx-auto mt-3 max-w-[540px] text-[15px] text-muted">
              Claim your free 1-on-1 JavaScript trial session with Tuitioned and
              build your first interactive web project live with an experienced
              mentor.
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
                Live 1-on-1 JavaScript mentoring across web interactivity,
                React, Node.js, and full-stack software building.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Coding Tracks</h4>
              <ul className="space-y-2 text-xs">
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
              <Code2 className="h-3.5 w-3.5" />
              <span>© 2026 Tuitioned. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
