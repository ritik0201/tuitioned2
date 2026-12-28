"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Compass,
  CreditCard,
  Eye,
  FileText,
  Globe,
  GraduationCap,
  Headphones,
  LineChart,
  MessageCircle,
  MousePointer2,
  Palette,
  PenTool,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "draw-pink",
    gridBg: "#FBCFE8",
    pillText: "Beginner to Conceptual Art",
    subText: "Shapes, Lines, Shading, Perspective, Portraiture & Figure Drawing",
    cursorText: "Free Drawing Trial",
    cursorBg: "#FF4422",
  },
  {
    id: "draw-gold",
    gridBg: "#FEF08A",
    pillText: "Step-by-Step Mentorship",
    subText: "1-on-1 personalized art coaching tuned to your pace",
    cursorText: "Video Recaps Included",
    cursorBg: "#1f4fff",
  },
  {
    id: "draw-lime",
    gridBg: "#A3FF66",
    pillText: "Flexible Packages & Plans",
    subText: "Single course, combo & long-term studio tracks",
    cursorText: "Download Syllabus",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "ONLINE DRAWING TUTORING WITH TUITIONED",
  "SHAPES · LINES · SHADING · PERSPECTIVE · PROPORTIONS",
  "FIGURE DRAWING · PORTRAITURE · CONCEPTUAL ART",
  "PROFESSIONAL ARTISTS & PERSONALIZED 1-ON-1 FEEDBACK",
  "RECORDED SESSIONS · WORKSHEETS · PROGRESS TRACKING",
  "CLAIM YOUR FREE DRAWING TRIAL CLASS",
];

const DRAWING_LEVELS = [
  {
    id: "beginner",
    title: "Beginner’s Course",
    badge: "Foundations · Shapes, Shading & Perspective",
    summary:
      "Designed for newcomers to drawing — starting from lines and basic shapes before moving into shading and perspective.",
    modules: [
      {
        code: "a) Understanding Shapes and Lines",
        desc: "Learn the fundamentals of drawing by mastering basic shapes, forms, and confident line control.",
      },
      {
        code: "b) Introduction to Shading",
        desc: "Discover foundational shading techniques to bring depth, value, and three-dimensional dimension.",
      },
      {
        code: "c) Basics of Perspective",
        desc: "Get introduced to linear perspective and draw convincing three-dimensional objects in space.",
      },
    ],
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
  {
    id: "intermediate",
    title: "Intermediate Course",
    badge: "Realism · Proportions & Life Drawing",
    summary:
      "For learners who mastered fundamentals and want sharper realism through refined shading, proportions, and observational study.",
    modules: [
      {
        code: "a) Advanced Shading Techniques",
        desc: "Master tonal transitions, textures, and lighting contrast to add realistic depth to drawings.",
      },
      {
        code: "b) Understanding Proportions",
        desc: "Develop accurate spatial relationships and proportional measurement for lifelike subjects.",
      },
      {
        code: "c) Drawing from Life",
        desc: "Practice drawing directly from real objects and references to heighten visual observation.",
      },
    ],
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    id: "advanced",
    title: "Advanced Course",
    badge: "Mastery · Figure, Portrait & Concept",
    summary:
      "For proficient artists refining expressive skill across figure anatomy, portraiture, and original conceptual artwork.",
    modules: [
      {
        code: "a) Figure Drawing",
        desc: "Master human anatomy, gesture, and balance to capture dynamic forms accurately.",
      },
      {
        code: "b) Portraiture",
        desc: "Capture subtle facial features, likeness, lighting, and individual character.",
      },
      {
        code: "c) Conceptual Art",
        desc: "Explore visual storytelling and express original creative concepts cleanly on paper.",
      },
    ],
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
] as const;

const COURSE_STRUCTURE_ITEMS = [
  {
    title: "Step-by-Step Guidance",
    desc: "Each lesson breaks complex techniques into manageable steps easy for learners at any stage.",
    icon: Compass,
  },
  {
    title: "Hands-On Practice",
    desc: "Practical studio exercises inside every lesson ensure you build real muscle memory and artistic ease.",
    icon: PenTool,
  },
  {
    title: "Personalized Feedback",
    desc: "Tutors review your strokes live — highlighting strengths and exactly what to refine next.",
    icon: Eye,
  },
  {
    title: "Progress Tracking",
    desc: "Track artistic milestones over time so you see steady improvement across pieces.",
    icon: LineChart,
  },
  {
    title: "Access to Learning Materials",
    desc: "Reference guides, video tutorials, and printable worksheets support practice between sessions.",
    icon: BookOpen,
  },
] as const;

const DRAWING_FAQS = [
  {
    q: "What is the structure of your drawing courses?",
    a: "Our courses are structured into Beginner, Intermediate, and Advanced levels. Each course is broken down into manageable step-by-step lessons with practical exercises and personalized tutor feedback.",
  },
  {
    q: "Do I need any prior experience to enroll in the beginner’s course?",
    a: "No prior drawing or sketching experience is needed for our Beginner’s Course. Our tracks cater cleanly across beginners, intermediate learners, and advanced artists.",
  },
  {
    q: "What materials and tools do I need for the course?",
    a: "Basic drawing supplies like pencils, erasers, and a sketchbook are enough to begin. Specific intermediate or portrait courses list any extra materials up front in course details.",
  },
  {
    q: "What qualifications do your tutors have?",
    a: "Our tutors are professional artists with years of drawing and teaching experience, diverse artistic styles, and ongoing training to share current art techniques effectively.",
  },
  {
    q: "Do you offer free trial classes, and how does it work?",
    a: "Yes. Free trial classes let you experience our live teaching methodology, interact directly with an art tutor, and see how our structure fits your artistic goals before enrolling.",
  },
  {
    q: "What if I miss a class?",
    a: "All our classes are recorded and can be accessed later at your convenience so you never fall behind.",
  },
  {
    q: "What are the different package options available?",
    a: "We offer single course packages, combo packages covering multiple levels, and long-term packages for continuous artistic growth.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept credit/debit cards, online banking transfers, and digital wallets — with installment payment options available as well.",
  },
  {
    q: "What should I do if I’m facing technical issues?",
    a: "Our customer service team is available via email or phone for troubleshooting and technical support whenever needed.",
  },
  {
    q: "How can I contact you for more information?",
    a: "Reach our support team anytime via email, phone, social media channels, or our Contact Us page.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function LearnDrawingPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeLevel, setActiveLevel] = useState<string>("beginner");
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
            <span className="text-[#FEF08A]">Drawing</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>Enjoy a free trial on exclusive Drawing course</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[50px]">
                Tuitioned: Your Partner in Online{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Drawing Tutoring
                </span>
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Build hand-eye coordination, visual observation, shading depth,
                and expressive creativity through 1-on-1 live drawing classes —
                tailored seamlessly from Beginner shapes and lines to
                portraiture and conceptual art.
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
                <a href="#drawing-courses" className={btnLav}>
                  Explore Drawing Courses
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
                    alt="Online Drawing Tutoring at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Express Yourself Through Art
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <p className="text-xs leading-relaxed text-muted">
                    No-risk free trial classes + recorded sessions for any age
                    or skill level.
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

      {/* Importance of Drawing & Why Choose Tuitioned */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                <Palette className="h-3.5 w-3.5 text-[#FF4422]" />
                The Importance of Learning to Draw
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Communication, Observation &amp; Creative Expression
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Drawing develops hand-eye coordination, visual awareness, and
                artistic expression — making it both an enriching lifelong skill
                and a rewarding, calming creative outlet.
              </p>
            </div>
            <div className="rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#A3FF66] px-3 py-0.5 text-xs font-extrabold text-ink">
                Your Unique Learning Journey
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Flexible 1-on-1 Classes Tailored to Your Pace
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Whether exploring drawing as a fresh beginner or refining figure
                work and shading, our experienced artist mentors adapt lessons
                to fit your artistic goals and schedule.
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
                title: "Our Holistic Approach",
                desc: "Understand principles of art, creative nuance, and genuine self-expression rather than rote copying.",
                icon: Sparkles,
              },
              {
                title: "Experienced Artist Tutors",
                desc: "Passionate educators and practicing artists who tailor explanations cleanly to each learner’s style.",
                icon: GraduationCap,
              },
              {
                title: "Flexible Lifestyle Scheduling",
                desc: "Learn at your own pace across global time slots with recorded lessons ready anytime.",
                icon: Calendar,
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

      {/* Drawing Courses (Beginner, Intermediate, Advanced) + Structure */}
      <section
        id="drawing-courses"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[700px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Progressive Art Curriculum
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                Our{" "}
                <span className="font-serif italic font-normal text-blue">
                  Drawing Courses
                </span>{" "}
                &amp; Syllabus
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {DRAWING_LEVELS.map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setActiveLevel(lvl.id)}
                  className={`cursor-pointer rounded-full border-2 border-line px-4 py-1.5 text-xs font-extrabold transition ${
                    activeLevel === lvl.id
                      ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                      : "bg-white text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                  }`}
                >
                  {lvl.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {DRAWING_LEVELS.map((lvl) => {
              const isSelected = activeLevel === lvl.id;
              return (
                <div
                  key={lvl.id}
                  onClick={() => setActiveLevel(lvl.id)}
                  className={`cursor-pointer rounded-[20px] border-2 border-line ${lvl.bg} p-6 transition ${
                    isSelected
                      ? "-translate-y-0.5 shadow-[7px_7px_0_#16130f]"
                      : "opacity-90 shadow-[4px_4px_0_#16130f]"
                  }`}
                >
                  <span
                    className={`inline-block rounded-full border border-line ${lvl.pill} px-3 py-0.5 text-[11px] font-extrabold text-ink`}
                  >
                    {lvl.badge}
                  </span>
                  <h3 className="mt-3 text-xl font-extrabold text-ink">
                    {lvl.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink/85">
                    {lvl.summary}
                  </p>
                  <div className="mt-4 space-y-2.5">
                    {lvl.modules.map((mod) => (
                      <div
                        key={mod.code}
                        className="rounded-xl border border-line bg-white/90 p-3"
                      >
                        <div className="text-xs font-extrabold text-ink">
                          {mod.code}
                        </div>
                        <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted">
                          {mod.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Syllabus Download + Course Structure */}
          <div className="mt-12 rounded-[22px] border-2 border-line bg-white p-6 shadow-[6px_6px_0_#16130f] sm:p-8">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue">
                  <FileText className="h-4 w-4" />
                  <span>Course Structure &amp; Syllabus</span>
                </div>
                <h3 className="mt-1 text-2xl font-extrabold text-ink">
                  Comprehensive Studio Guidance
                </h3>
              </div>
              <a
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
                className={btnCoral}
              >
                <span>Download Syllabus / Trial</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {COURSE_STRUCTURE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-line bg-cream p-4"
                  >
                    <Icon className="mb-2 h-4 w-4 text-ink" />
                    <div className="text-xs font-extrabold text-ink">
                      {item.title}
                    </div>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-muted">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Tutors, Success Stories & Pricing */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-12 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[22px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[6px_6px_0_#16130f] lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-blue" />
                Meet Our Art Tutors
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Professional Artists &amp; Lifelong Mentors
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Tutors bring diverse artistic backgrounds, patient 1-on-1
                guidance tailored to your style, and up-to-date techniques to
                nurture confident drawing habits.
              </p>
              <Link href="/tutors" className={`${btnLav} mt-5 text-sm`}>
                <span>Browse Tutor Directory</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-[20px] border-2 border-line bg-cream p-5 shadow-[5px_5px_0_#16130f]">
                <span className="inline-block rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
                  Success Story · Beginner Track
                </span>
                <h3 className="mt-2.5 text-lg font-extrabold text-ink">
                  Emily Brown
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  Joined our beginner’s course with little prior drawing
                  experience — through consistent practice, mastered complex
                  objects with accurate shading and perspective.
                </p>
              </div>
              <div className="rounded-[20px] border-2 border-line bg-lav2 p-5 shadow-[5px_5px_0_#16130f]">
                <span className="inline-block rounded-full border border-line bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
                  Success Story · Exhibition
                </span>
                <h3 className="mt-2.5 text-lg font-extrabold text-ink">
                  Robert Johnson
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  Enrolled in our advanced course to elevate figure drawing — had
                  one of his portraits selected for a local art exhibition and
                  now builds conceptual series.
                </p>
              </div>
            </div>
          </div>

          {/* Pricing & Contact Summary */}
          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-[18px] border-2 border-line bg-cream p-5 shadow-[4px_4px_0_#16130f]">
              <CreditCard className="mb-2 h-5 w-5 text-blue" />
              <h3 className="text-base font-extrabold text-ink">
                Pricing &amp; Packages
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Competitive fees scaled across Beginner, Intermediate, and
                Advanced courses with single-course, combo, and long-term
                packages plus card/transfer/installment options.
              </p>
            </div>
            <div className="rounded-[18px] border-2 border-line bg-[#BAE6FD]/45 p-5 shadow-[4px_4px_0_#16130f]">
              <Headphones className="mb-2 h-5 w-5 text-ink" />
              <h3 className="text-base font-extrabold text-ink">
                Office Hours &amp; Support
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Responsive customer support for technical help, schedules, or
                sharing your latest artwork!{" "}
                <Link
                  href="/contact-us"
                  className="font-bold text-blue underline"
                >
                  Contact Us →
                </Link>
              </p>
            </div>
            <div className="rounded-[18px] border-2 border-line bg-[#FFF4CC] p-5 shadow-[4px_4px_0_#16130f]">
              <Award className="mb-2 h-5 w-5 text-[#FF4422]" />
              <h3 className="text-base font-extrabold text-ink">
                Recorded Lessons Always Included
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Missed a live session or want to revisit a shading demo? Watch
                recorded sessions anytime alongside worksheets and guides.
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
              Answers Before Your First Sketch
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Drawing Course{" "}
              <span className="font-serif italic font-normal">FAQs</span>
            </h2>
          </div>

          <div className="mt-9 space-y-3">
            {DRAWING_FAQS.map((faq, index) => {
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
              Creative Community · Beginner to Advanced
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Unlock Your{" "}
              <span className="font-serif italic font-normal text-blue">
                Drawing Potential
              </span>{" "}
              Today
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-[15px] text-muted">
              Experience 1-on-1 online drawing instruction firsthand in a free
              trial session — no prior sketching experience needed for beginners.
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
                Live 1-on-1 online drawing tutoring covering lines, shapes,
                shading, perspective, portraiture, and conceptual art.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Art &amp; Enrichment</h4>
              <ul className="space-y-2 text-xs">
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
                <li>
                  <Link
                    href="/online-coding-tutors"
                    className="underline hover:text-white"
                  >
                    Coding Courses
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
