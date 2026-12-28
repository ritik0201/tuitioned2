"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Binary,
  Cpu,
  FileCode2,
  Gauge,
  Layers,
  MessageCircle,
  MousePointer2,
  Sparkles,
  Target,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "dsa-gold",
    gridBg: "#FEF08A",
    pillText: "Time & Space Complexity",
    subText: "Big O Notation · Arrays · Hash Maps · Trees · Graphs · DP",
    cursorText: "Free DSA Trial",
    cursorBg: "#FF4422",
  },
  {
    id: "dsa-blue",
    gridBg: "#BAE6FD",
    pillText: "Product Interview Prep",
    subText: "Solve timed coding challenges cleanly & optimize bottlenecks",
    cursorText: "Meta · Apple · Netflix Style",
    cursorBg: "#1f4fff",
  },
  {
    id: "dsa-lime",
    gridBg: "#A3FF66",
    pillText: "Full-Stack Scalability",
    subText: "Power efficient databases, query lookups & fast backend APIs",
    cursorText: "1-on-1 Live Mentors",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "LEARN DATA STRUCTURES & ALGORITHMS WITH TUITIONED",
  "ARRAYS · LINKED LISTS · HASH MAPS · STACKS · QUEUES",
  "TREES · GRAPHS · BINARY SEARCH · SORTING · DYNAMIC PROGRAMMING",
  "OPTIMIZE TIME & SPACE COMPLEXITY (BIG O NOTATION)",
  "CRACK PRODUCT-BASED TECHNICAL INTERVIEWS",
  "CLAIM YOUR FREE DSA TRIAL CLASS TODAY",
];

const CORE_DSA_PILLARS = [
  "Arrays & Linked Lists",
  "Hash Maps & Hash Tables",
  "Stacks & Queues",
  "Trees & Graph Traversal",
  "Sorting & Binary Search",
  "Dynamic Programming",
  "Big O Complexity",
] as const;

const TOP_DSA_BENEFITS = [
  {
    num: "01",
    title: "Code Optimization and Efficiency",
    desc: "Write code optimized for both time and space complexity — moving beyond small-dataset solutions to fast, low-memory algorithms using arrays, linked lists, hash maps, sorting, searching, and dynamic programming.",
    badge: "Performance & Big O",
    icon: Gauge,
    bg: "bg-white",
    pill: "bg-[#FEF08A]",
  },
  {
    num: "02",
    title: "Building a Competitive Resume",
    desc: "Recruiters in today’s skill-driven tech market prioritize demonstrable DSA capability. Completing a structured DSA course alongside projects and coding challenges gives both fresh graduates and engineers a clear hiring edge.",
    badge: "Recruiter Priority",
    icon: FileCode2,
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    num: "03",
    title: "Solving Complex Real-World Problems",
    desc: "Break down demanding real-world bottlenecks into scalable logic — from locating records in massive databases rapidly with binary search to designing clean, high-throughput software systems.",
    badge: "Scalable Problem Solving",
    icon: Cpu,
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    num: "04",
    title: "Cracking Product-Based Company Interviews",
    desc: "Master algorithmic thinking under interview time constraints for product leaders like Meta (Facebook), Apple, and Netflix — covering sorting, searching, Big O analysis, dynamic programming, trees, graphs, stacks, and queues.",
    badge: "Technical Interview Readiness",
    icon: Target,
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
  {
    num: "05",
    title: "Path to Becoming a Full-Stack Developer",
    desc: "Empower back-end engineering using trees and hash tables for database indexing, API optimization, and reduced query latency — plus graph traversal and dynamic programming for resilient full-stack systems.",
    badge: "Backend & API Speed",
    icon: Layers,
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function LearnDsaPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeBenefit, setActiveBenefit] = useState(0);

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
            <span className="text-[#FEF08A]">
              Data Structures and Algorithms
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>Enjoy a free trial on an exclusive data structures course</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[46px]">
                Benefits of a{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Data Structures &amp; Algorithms
                </span>{" "}
                Course
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Mastering Data Structures and Algorithms (DSA) sharpens
                problem solving, powers scalable software, optimizes code for
                time and space complexity, and equips you to crack technical
                interviews at leading technology firms.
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
                <a href="#top-dsa-benefits" className={btnLav}>
                  Explore Top 5 Benefits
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
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b-2 border-line bg-cream">
                  <img
                    src="/illustrations/learn-dsa.svg"
                    alt="Online Data Structures and Algorithms Course at Tuitioned"
                    className="block h-full w-full object-cover"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Learn Data Structures &amp; Algorithms With Tuitioned
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <div className="flex flex-wrap gap-2 text-xs font-bold">
                    <Link
                      href="/learn-c-and-java"
                      className="rounded-full border border-line bg-lav2 px-3 py-1 text-ink hover:bg-lav"
                    >
                      C, C++ &amp; Java →
                    </Link>
                    <Link
                      href="/online-coding-tutors/python-advanced"
                      className="rounded-full border border-line bg-white px-3 py-1 text-ink hover:bg-cream"
                    >
                      Python Advanced →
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

      {/* Top 5 Benefits of Enrolling in DSA */}
      <section
        id="top-dsa-benefits"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-[740px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Structured Algorithmic Mastery
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[42px]">
                Top 5 Benefits of Enrolling in a{" "}
                <span className="font-serif italic font-normal text-blue">
                  DSA Course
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

          {/* Core Concepts Strip */}
          <div className="mb-8 flex flex-wrap gap-2">
            {CORE_DSA_PILLARS.map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-line bg-white px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]"
              >
                {pill}
              </span>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {TOP_DSA_BENEFITS.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = activeBenefit === idx;
              return (
                <div
                  key={item.num}
                  onClick={() => setActiveBenefit(idx)}
                  className={`cursor-pointer rounded-[20px] border-2 border-line ${item.bg} p-6 transition ${
                    isSelected
                      ? "-translate-y-0.5 shadow-[7px_7px_0_#16130f]"
                      : "shadow-[5px_5px_0_#16130f]"
                  } ${idx === 4 ? "md:col-span-2" : ""}`}
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full border border-line ${item.pill} px-3 py-0.5 text-xs font-extrabold text-ink`}
                    >
                      Benefit {item.num} · {item.badge}
                    </span>
                    <div className="grid h-10 w-10 place-items-center rounded-xl border-2 border-line bg-white shadow-[2px_2px_0_#16130f]">
                      <Icon className="h-5 w-5 text-ink" />
                    </div>
                  </div>
                  <h3 className="text-xl font-extrabold text-ink">
                    {item.num.replace(/^0/, "")}. {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-graph-paper-blue py-16">
        <div className="mx-auto w-full max-w-[840px] px-5 text-center">
          <div className="rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
              <MessageCircle className="h-3.5 w-3.5 text-[#FF4422]" />
              Arrays · Trees · Graphs · Dynamic Programming
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Master{" "}
              <span className="font-serif italic font-normal text-blue">
                Data Structures &amp; Algorithms
              </span>{" "}
              Today
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-[15px] text-muted">
              Set a strong foundation for software engineering, competitive
              coding, and product-company interviews — claim your free 1-on-1
              trial session with Tuitioned.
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
                Live 1-on-1 Data Structures &amp; Algorithms mentoring for Big O
                mastery, coding interviews, and scalable backend engineering.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Coding Tracks</h4>
              <ul className="space-y-2 text-xs">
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
                    href="/learn-c-and-java"
                    className="underline hover:text-white"
                  >
                    C, C++ &amp; Java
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
                    href="/online-coding-tutors/web-development"
                    className="underline hover:text-white"
                  >
                    Web Development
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
              <Binary className="h-3.5 w-3.5" />
              <span>© 2026 Tuitioned. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
