"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Compass,
  CreditCard,
  Eye,
  Globe,
  GraduationCap,
  Headphones,
  Layers,
  MessageCircle,
  MousePointer2,
  PenTool,
  Quote,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "sketch-lav",
    gridBg: "#d9c9ff",
    pillText: "6 Progressive Modules",
    subText:
      "Line drawing, light & shadow, 1-2-3 point perspective, portraiture & textures",
    cursorText: "Free Sketching Trial",
    cursorBg: "#FF4422",
  },
  {
    id: "sketch-gold",
    gridBg: "#FEF08A",
    pillText: "Personalized Learning Plans",
    subText: "Interactive live demos, hands-on practice & continuous tutor review",
    cursorText: "Recorded Lessons Included",
    cursorBg: "#1f4fff",
  },
  {
    id: "sketch-lime",
    gridBg: "#A3FF66",
    pillText: "Beginner to Design Pro",
    subText: "Build a portfolio of sketches you can showcase with confidence",
    cursorText: "Installment Options",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "ONLINE SKETCHING TUTORING AT TUITIONED",
  "BASIC SHAPES · LINE WORK · LIGHT & SHADOW SHADING",
  "ONE-POINT, TWO-POINT & THREE-POINT PERSPECTIVE",
  "FACIAL PROPORTIONS · PORTRAITURE · TEXTURES",
  "HANDS-ON PRACTICE & CONTINUOUS LIVE FEEDBACK",
  "CLAIM YOUR FREE SKETCHING TRIAL CLASS",
];

const SKETCH_MODULES = [
  {
    id: "module-1",
    shortLabel: "Module 1",
    title: "Module 1: Introduction to Sketching",
    badge: "Foundations & Tools",
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
    topics: [
      "Understanding the basics of sketching",
      "Tools and materials needed",
      "Basic shapes and forms",
    ],
  },
  {
    id: "module-2",
    shortLabel: "Module 2",
    title: "Module 2: Line Drawing",
    badge: "Stroke Confidence",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
    topics: [
      "Types of lines and their uses",
      "Techniques for line drawing",
      "Exercises for improving line work",
    ],
  },
  {
    id: "module-3",
    shortLabel: "Module 3",
    title: "Module 3: Shading Techniques",
    badge: "Light & Value",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
    topics: [
      "Understanding light and shadow",
      "Different shading techniques",
      "Exercises for practicing shading",
    ],
  },
  {
    id: "module-4",
    shortLabel: "Module 4",
    title: "Module 4: Perspective Drawing",
    badge: "Spatial Depth",
    bg: "bg-lav2",
    pill: "bg-lav",
    topics: [
      "Basics of perspective drawing",
      "One-point, two-point, and three-point perspectives",
      "Exercises for practicing perspective drawing",
    ],
  },
  {
    id: "module-5",
    shortLabel: "Module 5",
    title: "Module 5: Portraiture",
    badge: "Faces & Proportions",
    bg: "bg-white",
    pill: "bg-[#FBCFE8]",
    topics: [
      "Basics of drawing faces",
      "Understanding facial proportions",
      "Techniques for drawing realistic portraits",
    ],
  },
  {
    id: "module-6",
    shortLabel: "Module 6",
    title: "Module 6: Advanced Sketching Techniques",
    badge: "Textures & Final Project",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
    topics: [
      "Techniques for adding details and textures",
      "Drawing different materials and surfaces",
      "Creating a final project",
    ],
  },
] as const;

const STORIES_AND_TESTIMONIALS = [
  {
    kind: "Success Story 1 · High School Student",
    name: "Sarah",
    quote:
      "Tuitioned’s course was a game-changer for me. The tutors were patient and the lessons were easy to follow. I can now sketch with confidence.",
    detail:
      "Joined our beginner’s course struggling with technical fundamentals and achieved clear improvement in just a few months.",
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
  {
    kind: "Success Story 2 · Graphic Designer",
    name: "David",
    quote:
      "The course was comprehensive and the tutors were extremely knowledgeable. My sketching skills have improved tremendously and it has positively impacted my work.",
    detail:
      "Enrolled in our advanced sketching track to elevate design ideation and visual communication.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    kind: "Testimonial 1 · Self-Paced Hobby",
    name: "Emma",
    quote:
      "As a busy mom, the self-paced courses worked perfectly for me. The tutors were supportive and the feedback on my work was invaluable. I highly recommend Tuitioned.",
    detail: "Balanced family schedule smoothly with flexible online lessons.",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
  {
    kind: "Testimonial 2 · Retired Engineer",
    name: "Mike",
    quote:
      "The course was well-structured and the tutors were excellent. I was surprised by how much I learned in such a short time. If you’re looking to learn sketching, Tuitioned is the way to go.",
    detail: "Started from scratch in the beginner’s course.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
] as const;

const SKETCHING_FAQS = [
  {
    q: "a) What is the duration of the sketching courses?",
    a: "The duration varies depending on the course level. Each course is self-paced, allowing you to learn comfortably at your own speed and revisit topics whenever needed.",
  },
  {
    q: "b) Do I need any prior experience in sketching to enroll in the courses?",
    a: "No prior sketching experience is needed to enroll in our beginner’s course. Our curriculum supports every skill stage from complete beginners to advanced artists.",
  },
  {
    q: "c) What materials and tools do I need for the course?",
    a: "Basic sketching materials like pencils, erasers, and sketchbooks are enough to start. Any additional tools for specific modules are listed clearly in the course details.",
  },
  {
    q: "d) How does the free trial class work?",
    a: "Our free trial class gives you a chance to experience Tuitioned’s teaching methodology, interact directly with an experienced tutor, and confirm the track fits your goals before committing.",
  },
  {
    q: "e) What if I miss a class?",
    a: "All classes are recorded and accessible afterward so you can easily catch up at your convenience.",
  },
  {
    q: "f) How do I pay for the courses?",
    a: "We accept credit/debit cards, online banking, and popular digital wallets — and also provide flexible installment payment options.",
  },
  {
    q: "g) What if I have more questions?",
    a: "Our customer service team is always ready to assist via email, phone, or our Contact Us page.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function LearnSketchingPageClient() {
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
      ? SKETCH_MODULES
      : SKETCH_MODULES.filter((mod) => mod.id === activeModule);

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
            <span className="text-[#FEF08A]">Sketching</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>Enjoy a free trial on exclusive Sketching course</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[50px]">
                Tuitioned: Online{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Sketching Tutoring
                </span>
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Sketching is more than putting pencil to paper — it is a way of
                observing and understanding the world around you. Learn at your
                own pace from home with expert tutors, personalized feedback,
                and step-by-step practice across every skill level.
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
                <a href="#sketching-curriculum" className={btnLav}>
                  Explore 6-Module Syllabus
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
                    src="/illustrations/learn-sketching.svg"
                    alt="Online Sketching Tutoring at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Observe, Shade &amp; Express
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <p className="text-xs leading-relaxed text-muted">
                    Includes live demonstrations, interactive exercises, video
                    tutorials, and recorded sessions for easy review.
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

      {/* Why Sketching & About Us */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                <Eye className="h-3.5 w-3.5 text-[#FF4422]" />
                Why Learn Sketching?
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Sharpen Observation, Creativity &amp; Visual Communication
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Whether you are an aspiring artist, a working designer, or a
                curious hobbyist, sketching builds observation skills, artistic
                confidence, and creative problem-solving without geographic
                limits.
              </p>
            </div>

            <div className="rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#A3FF66] px-3 py-0.5 text-xs font-extrabold text-ink">
                About Tuitioned
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                A Global Community of Learners &amp; Artist Mentors
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Founded out of a love for visual art, our team of experienced
                sketching tutors combines technology with personalized guidance
                so everyone can discover the artist within.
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
                title: "1. Interactive Learning",
                desc: "Video tutorials, live studio demonstrations, and interactive exercises turn theory into intuitive pencil control.",
                icon: Sparkles,
              },
              {
                title: "2. Hands-On Practice",
                desc: "Guided drawing drills inside every module help you see measurable improvement across real-time sketches.",
                icon: PenTool,
              },
              {
                title: "3. Continuous Feedback",
                desc: "Tutors review sketches closely, giving constructive suggestions and digital sketching tips tuned to your level.",
                icon: GraduationCap,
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

      {/* Interactive 6-Module Curriculum */}
      <section
        id="sketching-curriculum"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[700px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Course Curriculum &amp; Outcomes
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                6-Module{" "}
                <span className="font-serif italic font-normal text-blue">
                  Sketching Syllabus
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Each module includes video lessons, practice exercises, and
                assignments so you graduate with stronger technique and a
                showcase-ready portfolio.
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
                All 6 Modules
              </button>
              {SKETCH_MODULES.map((mod) => (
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

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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

          {/* Tech & Learning Plan Banner */}
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]">
              <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue">
                <Layers className="h-4 w-4" />
                <span>Use of Technology in Teaching</span>
              </div>
              <h3 className="text-lg font-extrabold text-ink">
                Live Video Studio &amp; Digital Feedback Tools
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Live video conferencing, digital sketching practice tools, and
                an interactive discussion &amp; review space keep feedback clear
                and personal.
              </p>
            </div>
            <div className="rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f]">
              <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FF4422]">
                <Compass className="h-4 w-4" />
                <span>Personalized Learning Plans</span>
              </div>
              <h3 className="text-lg font-extrabold text-ink">
                Tailored to Your Level, Learning Style &amp; Goals
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink/85">
                Your custom roadmap adapts seamlessly across beginner shapes,
                architectural perspective, or realistic portrait studies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories, Testimonials & Pricing */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Before &amp; After Progress
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                Student Stories &amp;{" "}
                <span className="font-serif italic font-normal text-blue">
                  Testimonials
                </span>
              </h2>
            </div>
            <Link href="/tutors" className={btnLav}>
              <span>Meet Our Tutors</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {STORIES_AND_TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className={`flex flex-col justify-between rounded-[20px] border-2 border-line ${item.bg} p-6 shadow-[5px_5px_0_#16130f]`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full border border-line ${item.pill} px-3 py-0.5 text-[11px] font-extrabold text-ink`}
                  >
                    {item.kind}
                  </span>
                  <div className="mt-4 flex items-start gap-2.5">
                    <Quote className="mt-0.5 h-5 w-5 shrink-0 text-[#FF4422]" />
                    <p className="text-sm leading-relaxed text-ink">
                      “{item.quote}”
                    </p>
                  </div>
                </div>
                <div className="mt-4 border-t border-black/10 pt-3">
                  <div className="text-sm font-extrabold text-ink">
                    {item.name}
                  </div>
                  <p className="mt-0.5 text-xs text-muted">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Pricing, Discounts, Installments & Support */}
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="rounded-[18px] border-2 border-line bg-cream p-5 shadow-[4px_4px_0_#16130f]">
              <Award className="mb-2 h-5 w-5 text-[#FF4422]" />
              <h3 className="text-base font-extrabold text-ink">
                Packages &amp; Discounts
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Competitively priced plans covering materials, video tutorials,
                live sessions, and tutor feedback — plus multi-course packages,
                early bird discounts, and referral perks.
              </p>
            </div>
            <div className="rounded-[18px] border-2 border-line bg-[#BAE6FD]/45 p-5 shadow-[4px_4px_0_#16130f]">
              <CreditCard className="mb-2 h-5 w-5 text-ink" />
              <h3 className="text-base font-extrabold text-ink">
                Payments &amp; Installments
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Pay securely with credit/debit cards, online banking, or digital
                wallets — with flexible installment options so you can start
                without upfront strain.
              </p>
            </div>
            <div className="rounded-[18px] border-2 border-line bg-[#FFF4CC] p-5 shadow-[4px_4px_0_#16130f]">
              <Headphones className="mb-2 h-5 w-5 text-ink" />
              <h3 className="text-base font-extrabold text-ink">
                Need Enrollment Help?
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Reach our team via email or phone for scheduling, syllabus
                guidance, or material lists.{" "}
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
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[820px] px-5">
          <div className="text-center">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Common Questions
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Sketching Course{" "}
              <span className="font-serif italic font-normal">FAQs</span>
            </h2>
          </div>

          <div className="mt-9 space-y-3">
            {SKETCHING_FAQS.map((faq, index) => {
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

      {/* 3-Step Free Trial & Enrollment Closing CTA */}
      <section className="bg-graph-paper-blue py-16">
        <div className="mx-auto w-full max-w-[920px] px-5">
          <div className="rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                <MessageCircle className="h-3.5 w-3.5 text-[#FF4422]" />
                Free Trial &amp; Enrollment Process
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Ready to Start Your{" "}
                <span className="font-serif italic font-normal text-blue">
                  Sketching Journey
                </span>
                ?
              </h2>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                {
                  num: "1",
                  title: "Book a Free Trial",
                  desc: "Sign up for a trial session to experience our live teaching methodology and meet your tutor.",
                },
                {
                  num: "2",
                  title: "Choose Your Course",
                  desc: "Select the beginner, perspective, portrait, or full track matching your skill goals.",
                },
                {
                  num: "3",
                  title: "Start Sketching",
                  desc: "Unlock full materials, live sessions, and tutor feedback right away.",
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="rounded-xl border-2 border-line bg-cream p-4 text-left"
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-line bg-[#A3FF66] text-xs font-extrabold text-ink">
                    {step.num}
                  </span>
                  <div className="mt-2 text-sm font-extrabold text-ink">
                    {step.title}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-3.5">
              <a
                href="https://tuition-ed.com/book-a-free-trial/?category_name=Art+and+Craft&course_name=Sketching"
                target="_blank"
                rel="noopener noreferrer"
                className={btnCoral}
              >
                <span>Sign Up for a Free Trial Class</span>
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
                Live online sketching tutoring covering line drawing, shading,
                1-2-3 point perspective, facial proportions, and surface
                textures.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Art &amp; Enrichment</h4>
              <ul className="space-y-2 text-xs">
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
                    href="/learn-drawing"
                    className="underline hover:text-white"
                  >
                    Drawing Course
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
