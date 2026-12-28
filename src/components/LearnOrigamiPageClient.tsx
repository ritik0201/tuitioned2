"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Compass,
  CreditCard,
  Eye,
  FileText,
  Globe,
  GraduationCap,
  Headphones,
  Layers,
  MessageCircle,
  MousePointer2,
  Quote,
  Scissors,
  Sparkles,
  Wrench,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "origami-gold",
    gridBg: "#FEF08A",
    pillText: "All Ages & Skill Levels",
    subText: "From simple foundational folds to intricate geometric paper sculpture",
    cursorText: "Free Origami Trial",
    cursorBg: "#FF4422",
  },
  {
    id: "origami-lav",
    gridBg: "#d9c9ff",
    pillText: "7 Origami Traditions",
    subText: "Traditional, Modular, Wet-folding, Kirigami, Pureland, Action & Tessellations",
    cursorText: "Live Step-by-Step Demos",
    cursorBg: "#1f4fff",
  },
  {
    id: "origami-lime",
    gridBg: "#A3FF66",
    pillText: "Focus, Spatial Skill & Calm",
    subText: "Live 1-on-1 feedback, interactive fold diagrams & video tutorials",
    cursorText: "Download Syllabus",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "MASTER THE ART OF ORIGAMI WITH TUITIONED",
  "TRADITIONAL · MODULAR · WET-FOLDING · KIRIGAMI",
  "PURELAND · ACTION ORIGAMI · TESSELLATIONS",
  "SPATIAL SKILLS · PATIENCE · HAND-EYE COORDINATION",
  "STEP-BY-STEP DIAGRAMS & LIVE TUTOR FEEDBACK",
  "CLAIM YOUR FREE ORIGAMI TRIAL CLASS",
];

const STYLE_FILTERS = [
  { id: "all", label: "All 7 Styles" },
  { id: "classic", label: "Classic & Pureland" },
  { id: "geometric", label: "Modular & Action" },
  { id: "sculptural", label: "Sculptural & Cut" },
] as const;

type StyleCategory = (typeof STYLE_FILTERS)[number]["id"];

const ORIGAMI_STYLES = [
  {
    id: "traditional",
    group: "classic",
    title: "Traditional Origami",
    badge: "Heritage Paper Folding",
    desc: "Classic cranes, lotuses, and timeless Japanese models built on core folds and bases.",
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
  {
    id: "pureland",
    group: "classic",
    title: "Pureland Origami",
    badge: "Clean Valley & Mountain Folds",
    desc: "Accessible folding discipline using only simple mountain and valley folds — great for clarity and focus.",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
  {
    id: "modular",
    group: "geometric",
    title: "Modular Origami",
    badge: "Multi-Unit Polyhedra",
    desc: "Fold interlocking paper units and assemble striking geometric spheres, stars, and complex sculptures.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    id: "action",
    group: "geometric",
    title: "Action Origami",
    badge: "Kinetic Moving Models",
    desc: "Interactive paper creations that flap, hop, spin, or pop open cleanly through structural creases.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    id: "tessellations",
    group: "geometric",
    title: "Origami Tessellations",
    badge: "Repeating Geometric Grids",
    desc: "Pleated geometric grids and repeating tiled patterns bridging paper art, math, and architectural structure.",
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
  {
    id: "wet-folding",
    group: "sculptural",
    title: "Wet-folding Origami",
    badge: "Soft Curved Sculpture",
    desc: "Dampened paper sculpting that achieves graceful organic curves and lifelike dimensional form.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    id: "kirigami",
    group: "sculptural",
    title: "Kirigami",
    badge: "Cut & Fold Artistry",
    desc: "Expressive Japanese paper art pairing precision paper cutting with symmetrical folding and pop-up geometry.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
] as const;

const STUDENT_TESTIMONIALS = [
  {
    name: "Mia",
    age: "Age 12",
    quote:
      "I always thought Origami was difficult until I joined Tuitioned. The tutors are so patient and explain everything clearly. I can now make a crane and a lotus, all thanks to my amazing tutor!",
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
  {
    name: "Raj",
    age: "Age 35",
    quote:
      "I took up Origami as a stress-buster and I must say, it’s been a wonderful journey with Tuitioned. The tutors are knowledgeable and the classes are very interactive. Highly recommended!",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    name: "Emma",
    age: "Age 16",
    quote:
      "Tuitioned has made learning Origami so much fun! The tutors are friendly and the lessons are easy to follow. I love showing off my Origami creations to my friends. Thank you, Tuitioned!",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
] as const;

const ORIGAMI_FAQS = [
  {
    q: "a) What is Origami?",
    a: "Origami is the traditional Japanese art of paper folding. It involves transforming a flat sheet of paper into a finished sculpture through folding and sculpting techniques.",
  },
  {
    q: "b) Who can learn Origami at Tuitioned?",
    a: "Our Origami courses are designed for everyone, regardless of age or skill level. Whether you are a beginner just starting out or an advanced learner looking to master complex folds, we have a course for you.",
  },
  {
    q: "c) How are the classes conducted?",
    a: "Our classes are conducted live in an online learning environment, allowing students to interact with tutors in real time alongside video tutorials, step-by-step guides, and interactive diagrams.",
  },
  {
    q: "d) What does each course package include?",
    a: "Each package includes live online classes, interactive learning resources, personalized feedback from tutors, and dedicated customer service support. Higher-tier packages also add more class hours, one-on-one sessions, and priority support.",
  },
  {
    q: "e) How can I sign up for a free trial class?",
    a: "Click any ‘Claim Your Free Trial’ button on this page to register and experience our live teaching style and course content before making a commitment.",
  },
  {
    q: "f) What payment methods do you accept?",
    a: "We accept credit/debit cards and major online payment platforms under transparent, straightforward, customer-friendly payment policies.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function LearnOrigamiPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeStyle, setActiveStyle] = useState<StyleCategory>("all");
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
  const visibleStyles =
    activeStyle === "all"
      ? ORIGAMI_STYLES
      : ORIGAMI_STYLES.filter((style) => style.group === activeStyle);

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
            <span className="text-[#FEF08A]">Origami</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>Enjoy a free trial on exclusive Origami course</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[48px]">
                Master the Art of Origami with Tuitioned:{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Online Tutoring at Its Best
                </span>
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Transform flat sheets of paper into expressive three-dimensional
                sculptures with the traditional Japanese art of Origami. Our
                dedicated online classes serve every age and skill level — from
                first simple folds to complex modular and tessellated creations.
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
                <a href="#origami-courses" className={btnLav}>
                  Explore Origami Styles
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
                    src="/illustrations/learn-origami.svg"
                    alt="Online Origami Tutoring at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Unfold Your Creativity
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <p className="text-xs leading-relaxed text-muted">
                    Experience live guided paper folding firsthand with a free
                    trial class before committing.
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

      {/* Why Origami & About Us */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                <Scissors className="h-3.5 w-3.5 text-[#FF4422]" />
                Our Mission &amp; Vision
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Making Origami Accessible to Every Age &amp; Skill Level
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Tuitioned brings together passionate educators and Origami
                enthusiasts around one clear goal: building concentration,
                patience, attention to detail, and genuine creative joy through
                guided online paper folding.
              </p>
            </div>

            <div className="rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#A3FF66] px-3 py-0.5 text-xs font-extrabold text-ink">
                Why Learn Origami?
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Spatial Skills, Calm Focus &amp; Real-World Engineering
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Beyond relaxing stress relief and hand-eye coordination, Origami
                principles power modern packaging design and architectural
                structures — while connecting students with Japanese cultural
                heritage.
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

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "The Art of Origami",
                desc: "Centuries-old Japanese art transforming a single flat sheet into intricate sculpture.",
                icon: Layers,
              },
              {
                title: "Cognitive Benefits",
                desc: "Strengthens spatial reasoning, concentration, patience, and soothing mindfulness.",
                icon: Sparkles,
              },
              {
                title: "Real-Life Applications",
                desc: "Structural folding principles apply directly in engineering, packaging, and architecture.",
                icon: Wrench,
              },
              {
                title: "Culture & Heritage",
                desc: "Explore Japanese artistic tradition alongside history and classical fold symbolism.",
                icon: Compass,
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

      {/* Origami Courses, 7 Traditions & Syllabus */}
      <section
        id="origami-courses"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[700px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Courses &amp; Modular Structure
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                7 Origami{" "}
                <span className="font-serif italic font-normal text-blue">
                  Styles &amp; Curriculum
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Structured into clear progressive modules — covering basic folds
                and bases through complex models, Origami terminology, diagram
                reading, theory, and history.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {STYLE_FILTERS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveStyle(tab.id)}
                  className={`cursor-pointer rounded-full border-2 border-line px-3.5 py-1.5 text-xs font-extrabold transition ${
                    activeStyle === tab.id
                      ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                      : "bg-white text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleStyles.map((style) => (
              <div
                key={style.id}
                className={`rounded-[20px] border-2 border-line ${style.bg} p-6 shadow-[5px_5px_0_#16130f] transition hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#16130f]`}
              >
                <span
                  className={`inline-block rounded-full border border-line ${style.pill} px-3 py-0.5 text-[11px] font-extrabold text-ink`}
                >
                  {style.badge}
                </span>
                <h3 className="mt-3 text-xl font-extrabold text-ink">
                  {style.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {style.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Comprehensive Syllabus Card */}
          <div className="mt-10 flex flex-col justify-between gap-5 rounded-[22px] border-2 border-line bg-white p-6 shadow-[6px_6px_0_#16130f] sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-[660px]">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue">
                <FileText className="h-4 w-4" />
                <span>Access Our Comprehensive Syllabus</span>
              </div>
              <h3 className="mt-1 text-2xl font-extrabold text-ink">
                Full Module Descriptions, Learning Objectives &amp; Key Folds
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Every course is mapped as a clear roadmap — helping you master
                Origami terminology, diagram reading, and signature models at
                your own speed. Let’s fold some fun together!
              </p>
            </div>
            <a
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
              className={`${btnCoral} shrink-0`}
            >
              <span>Claim Your Free Trial</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* How We Teach & Meet Our Tutors */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                How We Teach
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                Student-Centric{" "}
                <span className="font-serif italic font-normal text-blue">
                  Live Learning
                </span>{" "}
                &amp; Tutors
              </h2>
            </div>
            <Link href="/tutors" className={btnLav}>
              <span>Meet Our Tutors</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Student-Centric Philosophy",
                desc: "Every learner is unique — tutors adapt explanations and fold pacing to suit your learning style.",
                icon: GraduationCap,
                bg: "bg-[#FFF4CC]",
              },
              {
                title: "Live Online Environment",
                desc: "Real-time classes keep folding interactive, clear, and easy to follow from home.",
                icon: Eye,
                bg: "bg-cream",
              },
              {
                title: "Interactive Tools & Diagrams",
                desc: "Video tutorials, step-by-step guides, and interactive crease diagrams make tricky folds click.",
                icon: BookOpen,
                bg: "bg-[#BAE6FD]/45",
              },
              {
                title: "Personalized Feedback",
                desc: "Constructive real-time coaching helps refine crisp creases, symmetry, and complex assemblies.",
                icon: Sparkles,
                bg: "bg-[#ECFCCB]",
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

      {/* Testimonials & Pricing */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[700px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Student Stories
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              From First Folds to{" "}
              <span className="font-serif italic font-normal text-blue">
                Cranes, Lotuses &amp; Beyond
              </span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {STUDENT_TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className={`flex flex-col justify-between rounded-[20px] border-2 border-line ${item.bg} p-6 shadow-[5px_5px_0_#16130f]`}
              >
                <div>
                  <Quote className="mb-3 h-5 w-5 text-[#FF4422]" />
                  <p className="text-sm leading-relaxed text-ink/90">
                    “{item.quote}”
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-3">
                  <span className="text-sm font-extrabold text-ink">
                    {item.name}
                  </span>
                  <span
                    className={`rounded-full border border-line ${item.pill} px-2.5 py-0.5 text-[11px] font-bold text-ink`}
                  >
                    {item.age}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Pricing & Support Summary */}
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="rounded-[18px] border-2 border-line bg-white p-5 shadow-[4px_4px_0_#16130f]">
              <CreditCard className="mb-2 h-5 w-5 text-blue" />
              <h3 className="text-base font-extrabold text-ink">
                Transparent Pricing Structure
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Flexible options for every budget — credit/debit cards and
                online payment platforms accepted with straightforward,
                customer-friendly policies.
              </p>
            </div>
            <div className="rounded-[18px] border-2 border-line bg-[#FFF4CC] p-5 shadow-[4px_4px_0_#16130f]">
              <Sparkles className="mb-2 h-5 w-5 text-[#FF4422]" />
              <h3 className="text-base font-extrabold text-ink">
                What Each Package Includes
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Live classes, interactive fold resources, personalized feedback,
                and customer support — with extra hours, 1-on-1 focus, and
                priority support in higher tiers.
              </p>
            </div>
            <div className="rounded-[18px] border-2 border-line bg-[#BAE6FD]/45 p-5 shadow-[4px_4px_0_#16130f]">
              <Headphones className="mb-2 h-5 w-5 text-ink" />
              <h3 className="text-base font-extrabold text-ink">
                Get in Touch &amp; Support
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Questions about Origami tracks, schedules, or pricing? Our
                customer service team helps during business hours.{" "}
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
      </section>

      {/* FAQs */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[820px] px-5">
          <div className="text-center">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Common Questions
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Origami Course{" "}
              <span className="font-serif italic font-normal">FAQs</span>
            </h2>
          </div>

          <div className="mt-9 space-y-3">
            {ORIGAMI_FAQS.map((faq, index) => {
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
                        <div className="border-t border-black/10 bg-white px-5 py-4 text-sm leading-relaxed text-muted">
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
              Unfold Your Potential With Tuitioned
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Join Our{" "}
              <span className="font-serif italic font-normal text-blue">
                Free Origami Trial
              </span>{" "}
              Class
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-[15px] text-muted">
              Experience live step-by-step folding, interactive crease diagrams,
              and encouraging tutor feedback before you commit.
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
                Live 1-on-1 online Origami tutoring across Traditional, Modular,
                Wet-folding, Kirigami, Pureland, Action Origami, and
                Tessellations.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Art &amp; Enrichment</h4>
              <ul className="space-y-2 text-xs">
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
                    href="/learn-drawing"
                    className="underline hover:text-white"
                  >
                    Drawing Course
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
                    href="/art-and-craft-courses"
                    className="underline hover:text-white"
                  >
                    All Art &amp; Crafts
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
