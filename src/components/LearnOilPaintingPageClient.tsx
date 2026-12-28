"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Brush,
  CheckCircle2,
  CreditCard,
  FileText,
  Globe,
  GraduationCap,
  Headphones,
  Layers,
  MessageCircle,
  MousePointer2,
  Palette,
  Quote,
  Sparkles,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "oil-gold",
    gridBg: "#FEF08A",
    pillText: "Beginner to Advanced",
    subText: "Color Theory, Brushwork, Glazing, Scumbling & Alla Prima",
    cursorText: "Free Oil Painting Trial",
    cursorBg: "#FF4422",
  },
  {
    id: "oil-lav",
    gridBg: "#d9c9ff",
    pillText: "5 Structured Modules",
    subText: "Video lessons, hands-on canvas practice & live tutor feedback",
    cursorText: "Download Syllabus",
    cursorBg: "#1f4fff",
  },
  {
    id: "oil-lime",
    gridBg: "#A3FF66",
    pillText: "Classical to Modern Styles",
    subText: "Realistic landscapes, expressive textures & abstract compositions",
    cursorText: "Try Before You Commit",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "ONLINE OIL PAINTING TUTORING AT TUITIONED",
  "COLOR THEORY · VALUE & TEMPERATURE · BRUSHWORK",
  "GLAZING · SCUMBLING · FAT OVER LEAN · ALLA PRIMA",
  "CLASSICAL TO MODERN STYLES ON CANVAS",
  "BEGINNER · INTERMEDIATE · ADVANCED PACKAGES",
  "CLAIM YOUR FREE OIL PAINTING TRIAL CLASS",
];

const OIL_MODULES = [
  {
    id: "module-1",
    shortLabel: "Module 1",
    title: "Module 1: Introduction to Oil Painting",
    badge: "Foundations & Materials",
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
    topics: [
      "History and basics of oil painting",
      "Introduction to oil painting techniques and materials",
      "Painting simple forms in space",
      "Introduction to color theory",
    ],
  },
  {
    id: "module-2",
    shortLabel: "Module 2",
    title: "Module 2: Understanding Colors",
    badge: "Color & Temperature",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
    topics: [
      "Deep dive into color theory",
      "Practical exercises on color mixing",
      "Understanding value, color, and temperature relationships",
    ],
  },
  {
    id: "module-3",
    shortLabel: "Module 3",
    title: "Module 3: Brushwork Techniques",
    badge: "Texture & Handling",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
    topics: [
      "Mastering various brushwork techniques",
      "Creating different textures and effects with brushes",
      "Practice exercises on brush and paint handling",
    ],
  },
  {
    id: "module-4",
    shortLabel: "Module 4",
    title: "Module 4: Creating Your First Painting",
    badge: "Direct & Indirect Painting",
    bg: "bg-lav2",
    pill: "bg-lav",
    topics: [
      "Applying learned techniques to create your first oil painting",
      "Personalized feedback and improvement suggestions from tutors",
      "Introduction to indirect painting (glazing, scumbling, “fat over lean”)",
      "Introduction to direct painting / alla prima",
    ],
  },
  {
    id: "module-5",
    shortLabel: "Module 5",
    title: "Module 5: Advanced Techniques",
    badge: "Personal Aesthetic & Final Project",
    bg: "bg-white",
    pill: "bg-[#FBCFE8]",
    topics: [
      "Learning advanced techniques for oil painting",
      "Developing personal ideas, aesthetics, and direction in painting through idea-based prompts",
      "Exploring “non-traditional” approaches that expand ideas of what painting can be",
      "Final project to demonstrate understanding of aesthetic and intellectual sources",
    ],
  },
] as const;

const TESTIMONIALS = [
  {
    name: "Riya Sharma",
    tag: "Beginner Oil Painter",
    quote:
      "As a beginner in oil painting, I was looking for a course that could guide me step by step. Tuitioned’s online oil painting course was just what I needed. The tutors are incredibly supportive and patient. They helped me understand the basics and encouraged me to experiment with my style. I highly recommend Tuitioned to anyone interested in learning oil painting.",
    bg: "bg-white",
  },
  {
    name: "Aman Verma",
    tag: "Color Mixing & Brushwork",
    quote:
      "I’ve always been passionate about art, but oil painting seemed daunting. Tuitioned changed that for me. The tutors are professional artists who provide clear instructions and constructive feedback. The course is well-structured and covers everything from color mixing to brushwork. My confidence and skills have improved significantly since I started this course.",
    bg: "bg-[#FFF4CC]",
  },
] as const;

const SUCCESS_STORIES = [
  {
    badge: "Success Story · Art Exhibition",
    name: "Ananya Singh",
    story:
      "A former student of our oil painting course who had always dreamed of hosting her own art exhibition. After completing our course, she turned that dream into reality — crediting Tuitioned for the skills and confidence to showcase a collection of oil paintings in a local art gallery.",
    bg: "bg-[#ECFCCB]",
  },
  {
    badge: "Success Story · Art Magazine Feature",
    name: "Karan Kapoor",
    story:
      "A hobbyist painter who wanted to take his passion to the next level. Through our oil painting course, Karan refined his technique and developed his unique style — catching the attention of a renowned art critic at an online art competition and earning a feature in a popular art magazine.",
    bg: "bg-lav2",
  },
] as const;

const PACKAGES = [
  {
    title: "Beginner Package",
    badge: "Ideal for Newcomers",
    desc: "Covers the essentials of oil painting, including foundational color theory, materials, and core brushwork techniques.",
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
  {
    title: "Intermediate Package",
    badge: "Build Depth & Form",
    desc: "Designed for learners with prior oil painting experience ready to sharpen value control, texture, and layered canvas techniques.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    title: "Advanced Package",
    badge: "Refine Personal Style",
    desc: "Built for experienced artists exploring advanced glazing, scumbling, non-traditional prompts, and exhibition-ready work.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
] as const;

const ENROLL_STEPS = [
  "Visit our website and navigate to the ‘Courses’ section.",
  "Select the ‘Oil Painting’ course.",
  "Choose the package that suits your learning needs and budget.",
  "Click on ‘Enroll Now’ to add the course to your cart.",
  "Proceed to checkout and complete the payment process.",
  "Receive a confirmation email with your full enrollment details.",
] as const;

const OIL_FAQS = [
  {
    q: "What is the duration of the course?",
    a: "The duration depends on the package you choose and your personal pace. Our course is self-paced and flexible, allowing you to progress at your own convenience.",
  },
  {
    q: "Do I need any prior experience in oil painting to enroll in this course?",
    a: "No prior experience is needed. Our course is structured to welcome complete beginners as well as intermediate and advanced artists refining their craft.",
  },
  {
    q: "What materials will I need for this course?",
    a: "You will need basic oil painting supplies such as oil paints, brushes, a palette, and canvas. A detailed list of required materials is provided once you enroll.",
  },
  {
    q: "Can I interact with the tutors?",
    a: "Yes. Our course includes interactive sessions where you ask questions and receive personalized tutor feedback, alongside tutor-supported community forums.",
  },
  {
    q: "What if I’m not satisfied with the course?",
    a: "We strive to deliver the best learning experience. If you are ever unsatisfied or need assistance, please reach out through our Contact Us page and our support team will help right away.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function LearnOilPaintingPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeModule, setActiveModule] = useState<string>("all");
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
  const visibleModules =
    activeModule === "all"
      ? OIL_MODULES
      : OIL_MODULES.filter((mod) => mod.id === activeModule);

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
              href="/art-and-craft-courses"
              className="underline hover:text-white"
            >
              Art and Crafts Courses
            </Link>
            <span>»</span>
            <span className="text-[#FEF08A]">Oil Painting</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>Enjoy a free trial on exclusive oil painting course</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[50px]">
                Tuitioned: Online Tutoring for{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Oil Painting
                </span>
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Discover the timeless art of oil painting with personalized
                guidance from professional artists. Whether picking up brushes
                for the first time or mastering glazing, scumbling, and alla
                prima, create vibrant, textured canvas works at your own pace.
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
                <a href="#oil-curriculum" className={btnLav}>
                  Explore 5-Module Syllabus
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
                <div className="relative flex h-52 items-center justify-center border-b-2 border-line bg-white p-3">
                  <img
                    src="/illustrations/learn-oil-painting.svg"
                    alt="Online Oil Painting Tutoring at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Learn Oil Painting With Tuitioned
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <p className="text-xs leading-relaxed text-muted">
                    Try before you commit with a live free trial class and
                    step-by-step mentorship from professional artists.
                  </p>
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

      {/* Welcome, Importance & Why Choose Tuitioned */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                <Palette className="h-3.5 w-3.5 text-[#FF4422]" />
                Discover the Art of Oil Painting
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                A Timeless Medium for Vibrant, Textured Expression
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Cherished for centuries, oil painting offers rich depth, luminous
                layering, and enduring brilliance. Whether pursuing a rewarding
                creative hobby or a serious artistic path, our program meets you
                at your current level.
              </p>
            </div>

            <div className="rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#A3FF66] px-3 py-0.5 text-xs font-extrabold text-ink">
                Try Before You Commit
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Experience Our Teaching Style With a Free Trial Class
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Interact directly with an experienced oil painting tutor, sample
                our step-by-step curriculum, and confirm the course fits your
                creative goals before committing.
              </p>
              <a
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnCoral} mt-5 text-sm`}
              >
                <span>Claim Your Free Trial</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Unleash Your Creativity",
                desc: "Expert tutors guide every stage — from studio setup and simple forms to expressive advanced compositions.",
                icon: Sparkles,
              },
              {
                title: "Learn from Professional Artists",
                desc: "Qualified educators and practicing oil painters share constructive, actionable feedback tailored to your canvas.",
                icon: GraduationCap,
              },
              {
                title: "Personalized Platform Advantage",
                desc: "Unlike one-size-fits-all videos, Tuitioned adapts pacing, critiques, and trial matching to each individual student.",
                icon: Brush,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[18px] border-2 border-line bg-cream p-5 shadow-[4px_4px_0_#16130f]"
                >
                  <Icon className="mb-2.5 h-5 w-5 text-blue" />
                  <h3 className="text-base font-extrabold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Course Overview, Objectives & Interactive 5-Module Curriculum */}
      <section
        id="oil-curriculum"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[700px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Course Structure &amp; Curriculum
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                5-Module{" "}
                <span className="font-serif italic font-normal text-blue">
                  Oil Painting Syllabus
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Each self-paced module builds progressively upon the last with
                video lessons, practice exercises, and tutor feedback sessions.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveModule("all")}
                className={`cursor-pointer rounded-full border-2 border-line px-3.5 py-1.5 text-xs font-extrabold transition ${
                  activeModule === "all"
                    ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                    : "bg-white text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                }`}
              >
                All 5 Modules
              </button>
              {OIL_MODULES.map((mod) => (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveModule(mod.id)}
                  className={`cursor-pointer rounded-full border-2 border-line px-3.5 py-1.5 text-xs font-extrabold transition ${
                    activeModule === mod.id
                      ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                      : "bg-white text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                  }`}
                >
                  {mod.shortLabel}
                </button>
              ))}
            </div>
          </div>

          {/* Course Objectives Strip */}
          <div className="mb-8 grid gap-4 md:grid-cols-3">
            {[
              "Understand the fundamentals of oil painting",
              "Master essential and advanced oil painting techniques",
              "Create original oil paintings with skill and confidence",
            ].map((goal) => (
              <div
                key={goal}
                className="flex items-center gap-3 rounded-2xl border-2 border-line bg-white px-4 py-3.5 shadow-[3px_3px_0_#16130f]"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#059669]" />
                <span className="text-xs font-extrabold text-ink">{goal}</span>
              </div>
            ))}
          </div>

          {/* Modules Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            {visibleModules.map((mod) => (
              <div
                key={mod.id}
                className={`rounded-[20px] border-2 border-line ${mod.bg} p-6 shadow-[5px_5px_0_#16130f] transition hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#16130f]`}
              >
                <span
                  className={`inline-block rounded-full border border-line ${mod.pill} px-3 py-0.5 text-[11px] font-extrabold text-ink`}
                >
                  {mod.badge}
                </span>
                <h3 className="mt-3 text-xl font-extrabold text-ink">
                  {mod.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {mod.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2.5 rounded-xl border border-line bg-white/95 p-3 text-xs leading-relaxed text-ink"
                    >
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Download Full Syllabus Banner */}
          <div className="mt-10 flex flex-col justify-between gap-5 rounded-[22px] border-2 border-line bg-white p-6 shadow-[6px_6px_0_#16130f] sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-[660px]">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue">
                <FileText className="h-4 w-4" />
                <span>Download the Full Syllabus</span>
              </div>
              <h3 className="mt-1 text-2xl font-extrabold text-ink">
                Full Module Breakdown, Lesson Topics &amp; Supply Guide
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Review the full syllabus details alongside required materials
                and practice resources — or jump straight into a live free trial
                session with an oil painting mentor.
              </p>
            </div>
            <a
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
              className={`${btnCoral} shrink-0`}
            >
              <span>Claim Free Trial &amp; Syllabus</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Course Details & Learning Resources */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[700px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Studio Depth &amp; Community
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Techniques, Styles &amp;{" "}
              <span className="font-serif italic font-normal text-blue">
                Learning Resources
              </span>
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Techniques Covered",
                desc: "Color mixing, brushwork control, indirect glazing & scumbling, fat-over-lean layering, and direct alla prima with live tutor demonstrations.",
                icon: Brush,
                bg: "bg-[#FFF4CC]",
              },
              {
                title: "Classical to Modern Styles",
                desc: "Explore everything from realistic landscapes and classic studies to expressive modern and abstract canvas compositions.",
                icon: Layers,
                bg: "bg-cream",
              },
              {
                title: "Online Guides & Video Tutorials",
                desc: "Reinforce every live session with curated video tutorials, structured articles, and visual technique reference guides.",
                icon: BookOpen,
                bg: "bg-[#BAE6FD]/45",
              },
              {
                title: "Interactive Learning Tools",
                desc: "Practice assignments, knowledge quizzes, and live guided painting sessions keep skills sharpening steadily week to week.",
                icon: Sparkles,
                bg: "bg-[#ECFCCB]",
              },
              {
                title: "Peer & Tutor Community Forums",
                desc: "Share canvases with fellow painters, exchange creative feedback, and ask active Tuitioned tutors questions between lessons.",
                icon: Users,
                bg: "bg-lav2",
              },
              {
                title: "Professional Artist Mentors",
                desc: "Qualified educators with years of oil painting and teaching experience guide you cleanly through every hurdle.",
                icon: GraduationCap,
                bg: "bg-cream",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className={`rounded-[18px] border-2 border-line ${card.bg} p-5 shadow-[4px_4px_0_#16130f]`}
                >
                  <Icon className="mb-2.5 h-5 w-5 text-ink" />
                  <h3 className="text-base font-extrabold text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/85">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials, Success Stories & Tutors */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Student Outcomes
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                Testimonials &amp;{" "}
                <span className="font-serif italic font-normal text-blue">
                  Success Stories
                </span>
              </h2>
            </div>
            <Link href="/tutors" className={btnLav}>
              <span>Meet Our Art Tutors</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className={`rounded-[20px] border-2 border-line ${item.bg} p-6 shadow-[5px_5px_0_#16130f]`}
              >
                <Quote className="mb-3 h-5 w-5 text-[#FF4422]" />
                <p className="text-sm leading-relaxed text-ink/90">
                  “{item.quote}”
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-black/10 pt-3">
                  <span className="text-sm font-extrabold text-ink">
                    {item.name}
                  </span>
                  <span className="rounded-full border border-line bg-white px-2.5 py-0.5 text-[11px] font-bold text-ink">
                    {item.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {SUCCESS_STORIES.map((story) => (
              <div
                key={story.name}
                className={`rounded-[20px] border-2 border-line ${story.bg} p-6 shadow-[5px_5px_0_#16130f]`}
              >
                <span className="inline-block rounded-full border border-line bg-white px-3 py-0.5 text-[11px] font-extrabold text-ink">
                  {story.badge}
                </span>
                <h3 className="mt-3 text-xl font-extrabold text-ink">
                  {story.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/85">
                  {story.story}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages, Enrollment & Support */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[700px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Pricing &amp; Packages
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Packages Built for{" "}
              <span className="font-serif italic font-normal text-blue">
                Every Painter
              </span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Every package includes full access to online guides, interactive
              tools, and community forums — with transparent module pricing and
              periodic discounts.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.title}
                className={`flex flex-col justify-between rounded-[20px] border-2 border-line ${pkg.bg} p-6 shadow-[5px_5px_0_#16130f]`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full border border-line ${pkg.pill} px-3 py-0.5 text-[11px] font-extrabold text-ink`}
                  >
                    {pkg.badge}
                  </span>
                  <h3 className="mt-3 text-xl font-extrabold text-ink">
                    {pkg.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {pkg.desc}
                  </p>
                </div>
                <a
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${btnCoral} mt-5 text-xs`}
                >
                  <span>Start Free Trial</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>

          {/* Enrollment Process & Support Cards */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[22px] border-2 border-line bg-cream p-6 shadow-[6px_6px_0_#16130f] lg:col-span-7">
              <h3 className="text-xl font-extrabold text-ink">
                How to Enroll Step by Step
              </h3>
              <ol className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {ENROLL_STEPS.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-start gap-2.5 rounded-xl border border-line bg-white p-3 text-xs leading-relaxed text-ink"
                  >
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-line bg-[#FEF08A] text-[10px] font-extrabold text-ink">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="rounded-[18px] border-2 border-line bg-[#BAE6FD]/45 p-5 shadow-[4px_4px_0_#16130f]">
                <CreditCard className="mb-2 h-5 w-5 text-ink" />
                <h3 className="text-base font-extrabold text-ink">
                  Secure Payments &amp; Offers
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Pay securely via credit/debit cards or online banking, with
                  periodic course discounts and confirmation delivered by email.
                </p>
              </div>
              <div className="rounded-[18px] border-2 border-line bg-[#FFF4CC] p-5 shadow-[4px_4px_0_#16130f]">
                <Headphones className="mb-2 h-5 w-5 text-[#FF4422]" />
                <h3 className="text-base font-extrabold text-ink">
                  Customer Support (Mon–Fri, 9 AM – 5 PM)
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Questions about enrollment, materials, or scheduling? Our team
                  responds within 24 hours.{" "}
                  <Link
                    href="/contact-us"
                    className="font-bold text-blue underline"
                  >
                    Contact Us →
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[820px] px-5">
          <div className="text-center">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Common Questions
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Oil Painting Course{" "}
              <span className="font-serif italic font-normal">FAQs</span>
            </h2>
          </div>

          <div className="mt-9 space-y-3">
            {OIL_FAQS.map((faq, index) => {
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

      {/* Closing CTA */}
      <section className="bg-graph-paper-blue py-16">
        <div className="mx-auto w-full max-w-[840px] px-5 text-center">
          <div className="rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
              <MessageCircle className="h-3.5 w-3.5 text-[#FF4422]" />
              Free Trial Registration Open
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Start Your{" "}
              <span className="font-serif italic font-normal text-blue">
                Oil Painting Journey
              </span>{" "}
              Today
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-[15px] text-muted">
              Select the Oil Painting course, register for your free trial class,
              and get session confirmation right in your inbox — no prior
              experience required.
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
              <Link href="/art-and-craft-courses" className={btnLav}>
                All Art &amp; Crafts Courses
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
                Live 1-on-1 online oil painting tutoring covering color mixing,
                brushwork, glazing, scumbling, fat over lean, and alla prima.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Art &amp; Enrichment</h4>
              <ul className="space-y-2 text-xs">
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
                    href="/learn-drawing"
                    className="underline hover:text-white"
                  >
                    Drawing Course
                  </Link>
                </li>
                <li>
                  <Link
                    href="/art-and-craft-courses"
                    className="underline hover:text-white"
                  >
                    All Art &amp; Crafts
                  </Link>
                </li>
                <li>
                  <Link
                    href="/learn-chess"
                    className="underline hover:text-white"
                  >
                    Chess Coaching
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Explore</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/tutors" className="underline hover:text-white">
                    Our Tutors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/k-12-tutoring"
                    className="underline hover:text-white"
                  >
                    K-12 Tutoring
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
