"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Brush,
  Globe,
  Layers,
  MousePointer2,
  Palette,
  PenTool,
  Scissors,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "art-gold",
    gridBg: "#FEF08A",
    pillText: "4 Creative Programs",
    subText: "Drawing · Sketching · Origami · Oil Painting",
    cursorText: "Live 1-on-1 Guidance",
    cursorBg: "#FF4422",
  },
  {
    id: "art-lav",
    gridBg: "#d9c9ff",
    pillText: "Beginner to Portfolio",
    subText: "Step-by-step live instruction across paper, pencil & canvas",
    cursorText: "Free Trial Session",
    cursorBg: "#1f4fff",
  },
  {
    id: "art-lime",
    gridBg: "#A3FF66",
    pillText: "Custom Course Requests",
    subText: "Explore watercolor, crafts & tailored creative tracks",
    cursorText: "Flexible Timings",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "CRAFTING DREAMS WITH TUITIONED",
  "DRAWING · SKETCHING · ORIGAMI · OIL PAINTING",
  "LIVE 1-ON-1 CREATIVE MENTORSHIP",
  "BEGINNER FRIENDLY TO ADVANCED PORTFOLIO",
  "INTERACTIVE GUIDANCE & STEP-BY-STEP DEMOS",
  "BOOK YOUR FREE ART & CRAFT TRIAL",
];

const FILTER_TABS = [
  { id: "all", label: "All Courses (4)" },
  { id: "illustration", label: "Drawing & Sketching" },
  { id: "craft-canvas", label: "Origami & Oil Painting" },
] as const;

type ArtCategory = (typeof FILTER_TABS)[number]["id"];

const ART_COURSES = [
  {
    id: "drawing",
    group: "illustration",
    title: "Drawing",
    badge: "Lines · Shapes · Color",
    desc: "Capture imagination through vibrant lines, shapes, and colors on paper.",
    ctaHref: "/learn-drawing",
    icon: PenTool,
    bg: "bg-white",
    pillBg: "bg-[#BAE6FD]",
  },
  {
    id: "sketching",
    group: "illustration",
    title: "Sketching",
    badge: "Proportion · Shading · Form",
    desc: "Transform ideas into visual stories with precise strokes and shading.",
    ctaHref: "/learn-sketching",
    icon: Brush,
    bg: "bg-lav2",
    pillBg: "bg-lav",
  },
  {
    id: "origami",
    group: "craft-canvas",
    title: "Origami",
    badge: "Geometry · Paper Folding",
    desc: "Fold, twist, and craft paper into intricate shapes and delightful creations.",
    ctaHref: "/learn-origami",
    icon: Scissors,
    bg: "bg-[#ECFCCB]",
    pillBg: "bg-[#A3FF66]",
  },
  {
    id: "oil-painting",
    group: "craft-canvas",
    title: "Oil Painting",
    badge: "Texture · Rich Canvas Color",
    desc: "Express emotions with rich textures and vibrant colors on canvas.",
    ctaHref: "/learn-oil-painting",
    icon: Palette,
    bg: "bg-[#FFF4CC]",
    pillBg: "bg-gold",
  },
] as const;

const ART_FAQS = [
  {
    q: "How do I access the free trial for art & craft courses?",
    a: "Click any 'Book a Free Trial' button or 'Request a Course' on this page to choose Drawing, Sketching, Origami, or Oil Painting along with your preferred time slot. Our team confirms your live trial session promptly.",
  },
  {
    q: "Are these art & craft courses suitable for beginners?",
    a: "Yes. Every program adapts to your starting experience — from foundational pencil grip, paper folds, and color mixing for beginners to advanced shading and canvas compositions.",
  },
  {
    q: "Is there any technical support available during the trial?",
    a: "Yes. Our student support team assists before and during your live session so camera angles, audio, and screen-shared visual demos run smoothly.",
  },
  {
    q: "Can I access course materials after the trial ends?",
    a: "Once you enroll in regular classes, you receive ongoing reference sheets, step-by-step templates, technique guides, and practice prompts.",
  },
  {
    q: "Are there any additional fees apart from the course fee?",
    a: "No hidden platform fees. Your free trial comes at no cost, and regular plan pricing is shared transparently once you pick your course format and schedule (using basic art supplies at home).",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function ArtAndCraftCoursesPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<ArtCategory>("all");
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
      ? ART_COURSES
      : ART_COURSES.filter((c) => c.group === activeTab);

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
            <span className="text-[#FEF08A]">Art and Crafts Courses</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  CREATIVE STUDIO
                </span>
                <span>Drawing · Sketching · Origami · Oil Painting</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[52px]">
                Crafting Dreams: Unleash Your Creativity with{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Art and Crafts
                </span>
              </h1>

              <p className="mt-5 max-w-[610px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Build observational skill, hand-eye coordination, color sense,
                and artistic confidence through live 1-on-1 online lessons — from
                expressive drawing and shaded sketching to origami folding and
                rich oil painting on canvas.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="https://tuition-ed.com/request-a-course/?category_name=Art+and+Craft"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnCoral}
                >
                  <span>Request a Course</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#art-courses" className={btnLav}>
                  Explore Art Courses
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
                    src="/enrichment/art.svg"
                    alt="Online Art and Crafts Courses at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Hands-On Creative Mentorship
                  </div>
                  <h2 className="mb-3 text-xl font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <div className="flex flex-wrap gap-2 text-xs font-bold">
                    <Link
                      href="/online-summer-camp"
                      className="rounded-full border border-line bg-lav2 px-3 py-1 text-ink hover:bg-lav"
                    >
                      Summer Art Camps →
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

      {/* Art & Craft Courses Grid */}
      <section
        id="art-courses"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Choose Your Creative Track
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                Art &amp; Crafts{" "}
                <span className="font-serif italic font-normal text-blue">
                  Courses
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
                  Custom Art Request
                </span>
                <h3 className="mt-4 text-2xl font-extrabold text-white">
                  Request a Course
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#cfd7d1]">
                  Discover new passions and skills with our tailored learning
                  programs
                </p>
              </div>
              <div className="mt-6 border-t border-white/15 pt-4">
                <a
                  href="https://tuition-ed.com/request-a-course/?category_name=Art+and+Craft"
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
            {ART_FAQS.map((faq, index) => {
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
              <Palette className="h-3.5 w-3.5 text-[#FF4422]" />
              Live 1-on-1 Creative Coaching
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Start Crafting With{" "}
              <span className="font-serif italic font-normal text-blue">
                Confidence
              </span>{" "}
              Today
            </h2>
            <p className="mx-auto mt-3 max-w-[540px] text-[15px] text-muted">
              Whether exploring sketching fundamentals, intricate origami, or oil
              painting on canvas — book a live trial session with Tuitioned.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3.5">
              <a
                href="https://tuition-ed.com/request-a-course/?category_name=Art+and+Craft"
                target="_blank"
                rel="noopener noreferrer"
                className={btnCoral}
              >
                <span>Request an Art Course</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <Link href="/online-language-tutors" className={btnLav}>
                Explore Language Courses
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
                Creative live 1-on-1 courses in Drawing, Sketching, Origami, and
                Oil Painting for young artists and learners worldwide.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Enrichment</h4>
              <ul className="space-y-2 text-xs">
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
                    href="/learn-drawing"
                    className="underline hover:text-white"
                  >
                    Drawing Course
                  </Link>
                </li>
                <li>
                  <Link
                    href="/learn-sketching"
                    className="underline hover:text-white"
                  >
                    Sketching Course
                  </Link>
                </li>
                <li>
                  <Link
                    href="/learn-origami"
                    className="underline hover:text-white"
                  >
                    Origami Course
                  </Link>
                </li>
                <li>
                  <Link
                    href="/learn-oil-painting"
                    className="underline hover:text-white"
                  >
                    Oil Painting Course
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
                  <Link
                    href="/online-language-tutors"
                    className="underline hover:text-white"
                  >
                    Language Courses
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
