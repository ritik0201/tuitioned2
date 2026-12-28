"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  CloudUpload,
  Code2,
  Database,
  Globe,
  Layers,
  Layout,
  MessageCircle,
  MousePointer2,
  Server,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "web-lime",
    gridBg: "#A3FF66",
    pillText: "6-Stage Full-Stack Track",
    subText: "HTML & CSS · JavaScript · React/Vue · Node.js · Databases · CI/CD",
    cursorText: "Free Web Dev Trial",
    cursorBg: "#FF4422",
  },
  {
    id: "web-blue",
    gridBg: "#BAE6FD",
    pillText: "Front-End & Back-End",
    subText: "Build REST APIs, interactive DOM apps & SQL/NoSQL schemas",
    cursorText: "React & Express.js",
    cursorBg: "#1f4fff",
  },
  {
    id: "web-gold",
    gridBg: "#FEF08A",
    pillText: "Production Deployment",
    subText: "Ship live sites using Vercel, Netlify, Heroku & DNS pipelines",
    cursorText: "1-on-1 Live Mentors",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "ADVANCED WEB DEVELOPMENT AT TUITIONED",
  "HTML & CSS · JAVASCRIPT & DOM MANIPULATION",
  "REACT.JS & VUE.JS FRONT-END FRAMEWORKS",
  "NODE.JS · EXPRESS.JS · RESTFUL APIS",
  "SQL & MONGODB DATABASES · CI/CD DEPLOYMENT",
  "CLAIM YOUR FREE WEB DEVELOPMENT TRIAL",
];

const WEB_CURRICULUM = [
  {
    id: "html-css",
    num: "01",
    group: "frontend",
    title: "HTML and CSS",
    badge: "Foundations & Responsive Design",
    icon: Layout,
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
    desc: "The journey into web development begins with mastering HTML (HyperText Markup Language) and CSS (Cascading Style Sheets). HTML is the backbone of any webpage — defining headings, paragraphs, images, and links — while CSS styles those elements to build visually appealing, functional sites.",
    benefits: [
      "Develop a strong grasp of the core technologies that form the foundation of web development.",
      "Learn to create responsive designs that adapt to various screen sizes and devices.",
      "Understand the importance of semantic HTML for improved accessibility and search engine optimization (SEO).",
      "Acquire skills in debugging and troubleshooting common HTML and CSS issues.",
    ],
    relatedLinks: [
      { href: "/online-coding-tutors/html", label: "HTML 5 Track" },
      { href: "/online-coding-tutors/css", label: "CSS Track" },
    ],
  },
  {
    id: "javascript",
    num: "02",
    group: "frontend",
    title: "JavaScript",
    badge: "Interactivity & DOM",
    icon: Code2,
    bg: "bg-lav2",
    pill: "bg-lav",
    desc: "Once comfortable with HTML and CSS, dive into JavaScript — the language bringing interactivity to the web through dynamic content, multimedia control, animations, variables, data types, functions, control structures, and live Document Object Model (DOM) manipulation.",
    benefits: [
      "Gain proficiency in a versatile programming language essential for front-end and back-end development.",
      "Learn to create interactive features that enhance user engagement on websites.",
      "Develop problem-solving skills through programming exercises and challenges.",
      "Understand the fundamentals of event-driven programming and how to handle user input effectively.",
    ],
    relatedLinks: [
      { href: "/online-coding-tutors/javascript", label: "JavaScript Track" },
    ],
  },
  {
    id: "frameworks",
    num: "03",
    group: "frontend",
    title: "Front-End Frameworks",
    badge: "React.js & Vue.js",
    icon: Layers,
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
    desc: "Explore popular component-based front-end frameworks like React.js and Vue.js. Cover React JSX syntax, state management, and component lifecycles alongside Vue.js’s flexibility to build reusable UI components and handle complex applications efficiently.",
    benefits: [
      "Learn to build scalable and maintainable applications using modern frameworks.",
      "Improve coding speed and efficiency by utilizing reusable components.",
      "Gain experience with industry-standard tools and practices that are highly valued by employers.",
      "Understand state management and how to efficiently manage data flow in applications.",
    ],
    relatedLinks: [],
  },
  {
    id: "backend",
    num: "04",
    group: "backend",
    title: "Backend Technologies",
    badge: "Node.js · Express.js · APIs",
    icon: Server,
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
    desc: "Master server-side programming using Node.js and Express.js for processing data, managing user accounts, and enforcing business logic. Design RESTful APIs connecting front-end UI with servers while understanding middleware and routing.",
    benefits: [
      "Develop skills in server-side programming, expanding overall web development capabilities.",
      "Learn to design and implement RESTful APIs for data exchange between client and server.",
      "Gain insights into how to manage user authentication and sessions securely.",
      "Understand the basics of server architecture and how to handle requests and responses effectively.",
    ],
    relatedLinks: [],
  },
  {
    id: "databases",
    num: "05",
    group: "backend",
    title: "Databases",
    badge: "SQL & MongoDB (NoSQL)",
    icon: Database,
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
    desc: "Explore both SQL relational databases (tables, records, relationships, queries) and NoSQL document-based databases like MongoDB — preparing you to choose and model the right persistence layer for any web application.",
    benefits: [
      "Learn to design and implement efficient database schemas that support application requirements.",
      "Gain hands-on experience with both SQL and NoSQL databases, understanding their use cases and advantages.",
      "Develop skills in writing complex queries and optimizing database performance.",
      "Understand data modeling and how to maintain data integrity and consistency.",
    ],
    relatedLinks: [],
  },
  {
    id: "deployment",
    num: "06",
    group: "backend",
    title: "Deployment",
    badge: "Hosting · DNS · CI/CD",
    icon: CloudUpload,
    bg: "bg-lav2",
    pill: "bg-lav",
    desc: "Ship applications live to real users — comparing shared, VPS, and dedicated hosting, configuring domains and DNS, and automating continuous integration and deployment (CI/CD) on platforms like Heroku, Vercel, and Netlify.",
    benefits: [
      "Understand the deployment process, from server selection to domain management.",
      "Learn to set up CI/CD pipelines for seamless updates and changes to applications.",
      "Gain experience with popular deployment platforms used in the industry.",
      "Develop skills to troubleshoot deployment issues and ensure applications run smoothly in a production environment.",
    ],
    relatedLinks: [],
  },
] as const;

const FILTER_TABS = [
  { id: "all", label: "All 6 Modules" },
  { id: "frontend", label: "Front-End (1–3)" },
  { id: "backend", label: "Backend, DB & Cloud (4–6)" },
] as const;

type TrackFilter = (typeof FILTER_TABS)[number]["id"];

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function WebDevelopmentCoursePageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [filterTab, setFilterTab] = useState<TrackFilter>("all");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  const scene = HERO_SCENES[sceneIdx];
  const visibleModules =
    filterTab === "all"
      ? WEB_CURRICULUM
      : WEB_CURRICULUM.filter((m) => m.group === filterTab);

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
            <span className="text-[#FEF08A]">Web Development</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>
                  Enjoy a free trial on an exclusive Web Development course
                </span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[46px]">
                Advanced{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Web Development
                </span>{" "}
                Course: Ultimate Guide
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                In the modern digital era, web development is a foundational
                skill for breaking into tech or leveling up engineering careers.
                Explore Tuitioned’s end-to-end curriculum spanning HTML &amp;
                CSS, JavaScript, React &amp; Vue, Node.js APIs, SQL/MongoDB
                databases, and cloud deployment.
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
                <a href="#web-curriculum" className={btnLav}>
                  Explore 6 Core Modules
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
                    alt="Online Web Development Course at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Learn Web Development With Tuitioned
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <div className="flex flex-wrap gap-2 text-xs font-bold">
                    <Link
                      href="/online-coding-tutors/html"
                      className="rounded-full border border-line bg-lav2 px-3 py-1 text-ink hover:bg-lav"
                    >
                      HTML 5 →
                    </Link>
                    <Link
                      href="/online-coding-tutors/css"
                      className="rounded-full border border-line bg-white px-3 py-1 text-ink hover:bg-cream"
                    >
                      CSS →
                    </Link>
                    <Link
                      href="/online-coding-tutors/javascript"
                      className="rounded-full border border-line bg-[#FFF4CC] px-3 py-1 text-ink hover:bg-gold"
                    >
                      JavaScript →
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

      {/* 6 Website Development Modules & Benefits */}
      <section
        id="web-curriculum"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-9 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[680px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Curriculum &amp; Learning Benefits
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[42px]">
                What are the Various{" "}
                <span className="font-serif italic font-normal text-blue">
                  Website Development Courses
                </span>{" "}
                at Tuitioned?
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterTab(tab.id)}
                  className={`cursor-pointer rounded-full border-2 border-line px-3.5 py-1.5 text-xs font-extrabold transition ${
                    filterTab === tab.id
                      ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                      : "bg-white text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {visibleModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.id}
                  className={`rounded-[22px] border-2 border-line ${mod.bg} p-6 shadow-[6px_6px_0_#16130f] sm:p-8`}
                >
                  <div className="grid gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-6">
                      <div className="mb-3 flex flex-wrap items-center gap-2.5">
                        <span
                          className={`rounded-full border border-line ${mod.pill} px-3 py-0.5 text-xs font-extrabold text-ink`}
                        >
                          Module {mod.num} · {mod.badge}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-line bg-white shadow-[2px_2px_0_#16130f]">
                          <Icon className="h-5 w-5 text-ink" />
                        </div>
                        <h3 className="text-2xl font-extrabold text-ink">
                          {mod.num.replace(/^0/, "")}. {mod.title}
                        </h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {mod.desc}
                      </p>

                      {mod.relatedLinks.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {mod.relatedLinks.map((lnk) => (
                            <Link
                              key={lnk.href}
                              href={lnk.href}
                              className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-3 py-1 text-xs font-extrabold text-blue hover:bg-cream"
                            >
                              <span>{lnk.label}</span>
                              <ArrowRight className="h-3 w-3" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="rounded-[16px] border-2 border-line bg-white/90 p-5 lg:col-span-6">
                      <div className="mb-3 text-xs font-extrabold uppercase tracking-wider text-ink">
                        Key Benefits
                      </div>
                      <ul className="space-y-2.5">
                        {mod.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-ink/90"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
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
              Full-Stack Projects &amp; CI/CD Deployment
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Build &amp; Ship{" "}
              <span className="font-serif italic font-normal text-blue">
                Real Web Apps
              </span>{" "}
              Today
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-[15px] text-muted">
              From your first semantic HTML tags and Flexbox layouts to RESTful
              Node.js APIs, SQL/MongoDB databases, and live Vercel/Netlify
              deployments — claim your free web development trial now.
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
                End-to-end 1-on-1 web development tutoring covering HTML, CSS,
                JavaScript, React/Vue, Node.js, Databases, and Cloud CI/CD.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Coding Tracks</h4>
              <ul className="space-y-2 text-xs">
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
                    href="/online-coding-tutors/python-basic"
                    className="underline hover:text-white"
                  >
                    Python Basics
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
              <Globe className="h-3.5 w-3.5" />
              <span>© 2026 Tuitioned. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
