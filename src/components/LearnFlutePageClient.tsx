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
  Globe,
  GraduationCap,
  Headphones,
  Laptop,
  Mail,
  MessageCircle,
  MousePointer2,
  Music,
  Sparkles,
  Wrench,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "flute-blue",
    gridBg: "#BAE6FD",
    pillText: "Beginner to Audition Prep",
    subText: "Posture, Note Reading, Scales, Tone Color, Vibrato & Musicality",
    cursorText: "Free Flute Trial",
    cursorBg: "#FF4422",
  },
  {
    id: "flute-gold",
    gridBg: "#FEF08A",
    pillText: "Degree-Qualified Flutists",
    subText: "Live 1-on-1 online lessons tailored to your pace & goals",
    cursorText: "Practice Assignments",
    cursorBg: "#1f4fff",
  },
  {
    id: "flute-lime",
    gridBg: "#A3FF66",
    pillText: "Installment Plans Offered",
    subText: "Beginner, Intermediate & Advanced monthly packages",
    cursorText: "Schedule Flexibility",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "MASTER THE FLUTE ONLINE WITH TUITIONED",
  "BEGINNER POSTURE & MELODIES · INTERMEDIATE SCALES & TONE",
  "ADVANCED VIBRATO · INTERPRETATION · AUDITION PREPARATION",
  "LIVE 1-ON-1 PROFESSIONAL FLUTE TUTORS",
  "WEEKLY PRACTICE ASSIGNMENTS & PROGRESS TRACKING",
  "CLAIM YOUR FREE FLUTE TRIAL CLASS TODAY",
];

const HOW_WE_STAND_OUT = [
  {
    title: "Personalized Learning",
    desc: "Student-centric instruction adapted directly to your learning style, rhythm comfort, and personal pace.",
    icon: Compass,
  },
  {
    title: "Qualified Flute Tutors",
    desc: "Skilled performing flutists holding music degrees and music education experience.",
    icon: GraduationCap,
  },
  {
    title: "Interactive Live Lessons",
    desc: "Live classes where students demonstrate tone, ask questions openly, and receive instant correction.",
    icon: Laptop,
  },
  {
    title: "Comprehensive Curriculum",
    desc: "Engaging progression covering technique, theory, repertoire, and expressive interpretation.",
    icon: BookOpen,
  },
] as const;

const FLUTE_LEVELS = [
  {
    id: "beginner",
    title: "Beginner Level",
    pkg: "Beginner Package",
    badge: "Flute Anatomy · Posture · Melodies",
    topics: [
      "Understanding the parts of the flute",
      "Proper posture and hand position",
      "Basic note reading and rhythm",
      "Playing simple melodies confidently",
    ],
    pkgDesc:
      "Covers flute fundamentals cleanly with a structured set number of monthly sessions.",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
  {
    id: "intermediate",
    title: "Intermediate Level",
    pkg: "Intermediate Package",
    badge: "Scales · Arpeggios · Articulation",
    topics: [
      "Advanced note reading and rhythm",
      "Introduction to scales and arpeggios",
      "Tone development and articulation techniques",
      "Learning to play more complex repertoire pieces",
    ],
    pkgDesc:
      "Expanded monthly session frequency designed for learners advancing past the basics.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    id: "advanced",
    title: "Advanced Level",
    pkg: "Advanced Package",
    badge: "Tone Color · Vibrato · Auditions",
    topics: [
      "Advanced scales and arpeggios",
      "Techniques for tone color and vibrato",
      "Expressive interpretation and musicality",
      "Preparation for live performances and auditions",
    ],
    pkgDesc:
      "Includes our highest monthly lesson cadence for dedicated performers refining mastery.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
] as const;

const LESSON_STEPS = [
  {
    num: "01",
    title: "Sign Up",
    desc: "Register an account and book your complimentary free trial class.",
  },
  {
    num: "02",
    title: "Schedule Lesson",
    desc: "Pick a date and time across weekdays or weekends that suits you.",
  },
  {
    num: "03",
    title: "Meet Your Tutor",
    desc: "Get matched with a professional flutist tailored to your level.",
  },
  {
    num: "04",
    title: "Attend Online",
    desc: "Log in at class time and join via your private video lesson link.",
  },
  {
    num: "05",
    title: "Live Interaction",
    desc: "Practice embouchure and passages live with immediate tutor feedback.",
  },
  {
    num: "06",
    title: "Assignments",
    desc: "Receive focused practice pieces after class to lock in technique.",
  },
  {
    num: "07",
    title: "Progress Tracking",
    desc: "Track tone, rhythm, and repertoire growth via regular assessments.",
  },
] as const;

const FLUTE_FAQS = [
  {
    q: "Q1: What equipment do I need for online flute lessons?",
    a: "You need a flute, a stable internet connection, a computer or tablet, a webcam, and a quality microphone. Headphones are recommended for clearer audio detail during live tone coaching.",
  },
  {
    q: "Q2: How long is each lesson?",
    a: "Lesson length scales smoothly with age and package level (Beginner, Intermediate, or Advanced) — you’ll confirm the ideal duration and monthly cadence during trial booking.",
  },
  {
    q: "Q3: Can I reschedule a lesson?",
    a: "Yes. Lessons can be rescheduled comfortably in advance by coordinating with your tutor or Tuitioned’s support team.",
  },
  {
    q: "Q4: What if I’m a complete beginner?",
    a: "Complete beginners are warmly welcomed! Our Beginner Level starts from flute assembly, proper posture, hand position, and first pleasant tones before moving into note reading and simple melodies.",
  },
  {
    q: "Q5: How often should I practice?",
    a: "Short, regular daily or every-other-day practice guided by your post-lesson assignments yields faster embouchure strength and muscle memory than occasional cramming.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function LearnFlutePageClient() {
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
              href="/musical-instrument-courses"
              className="underline hover:text-white"
            >
              Musical Instruments Courses
            </Link>
            <span>»</span>
            <span className="text-[#FEF08A]">Flute</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>Enjoy a free trial on an exclusive flute course</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[48px]">
                Tuitioned: Your Online Destination for Mastering the{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Flute
                </span>
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Connect live 1-on-1 with degree-qualified flute tutors from the
                comfort of home — building musicality, concentration,
                discipline, tone color, vibrato, and performance confidence at
                every level.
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
                <a href="#flute-program" className={btnLav}>
                  Explore Flute Curriculum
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
                    src="/illustrations/learn-flute.svg"
                    alt="Online Flute Tutoring at Tuitioned"
                    className="block h-full w-full object-cover"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Learn Flute With Tuitioned
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <p className="text-xs leading-relaxed text-muted">
                    Live 1-on-1 instruction with a free trial class for new
                    students.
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

      {/* Introduction, About Us & How Tuitioned Stands Out */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                <Music className="h-3.5 w-3.5 text-[#FF4422]" />
                The Importance of Learning the Flute
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Rich History, Focus &amp; Musical Expression
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Playing the flute sharpens musical ear training while boosting
                focus, discipline, breath control, and expressive creativity —
                all guided live 1-on-1 from home.
              </p>
            </div>
            <div className="rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#A3FF66] px-3 py-0.5 text-xs font-extrabold text-ink">
                About Us &amp; Free Trial Class
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Flute Lessons Accessible Anywhere
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Our mission is making high-quality flute tutoring convenient
                regardless of timezone or schedule — experience our methodology
                first with a complimentary trial class.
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
            {HOW_WE_STAND_OUT.map((item) => {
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

      {/* Our Flute Program & Curriculum Levels */}
      <section
        id="flute-program"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[700px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                3-Tier Detailed Curriculum
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                Our Flute Program &amp;{" "}
                <span className="font-serif italic font-normal text-blue">
                  Packages
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {FLUTE_LEVELS.map((lvl) => (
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
            {FLUTE_LEVELS.map((lvl) => {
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
                  <ul className="mt-3 space-y-1.5 text-xs text-ink/85">
                    {lvl.topics.map((topic) => (
                      <li key={topic}>• {topic}</li>
                    ))}
                  </ul>
                  <div className="mt-4 rounded-xl border border-line bg-white px-3.5 py-2.5 text-xs">
                    <span className="font-extrabold text-blue">
                      {lvl.pkg}:
                    </span>{" "}
                    <span className="text-muted">{lvl.pkgDesc}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Tutors + Pricing/Installments */}
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]">
              <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue">
                <Award className="h-4 w-4" />
                <span>Meet Our Professional Flute Tutors</span>
              </div>
              <h3 className="text-xl font-extrabold text-ink">
                Music Degrees, Performance Craft &amp; Inspiration
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Professional flutists with music degrees, music education
                credentials, and years of performance and online coaching —
                committed to clear embouchure, theory, and musicality growth.
              </p>
              <Link href="/tutors" className={`${btnLav} mt-4 text-xs`}>
                Browse Tutor Directory →
              </Link>
            </div>

            <div className="rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f]">
              <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FF4422]">
                <CreditCard className="h-4 w-4" />
                <span>Transparent Pricing &amp; Installment Options</span>
              </div>
              <h3 className="text-xl font-extrabold text-ink">
                Monthly Lesson Packages Scaled to Your Goals
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Every Beginner, Intermediate, and Advanced package includes
                learning materials, assessments, and tutor feedback — accepting
                credit/debit cards, online platforms, and convenient
                installment plans.
              </p>
              <a
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnCoral} mt-4 text-xs`}
              >
                <span>Download Syllabus / Trial</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How Our Lessons Work (7 Steps) + Tech Tips */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-9 max-w-[740px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Step-by-Step Guide
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              How Our{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Online Flute Lessons
              </span>{" "}
              Work
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LESSON_STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-[18px] border-2 border-line bg-cream p-4 shadow-[4px_4px_0_#16130f]"
              >
                <span className="inline-block rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
                  Step {step.num}
                </span>
                <h3 className="mt-2.5 text-base font-extrabold text-ink">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Tech Setup, Tips & Contact Row */}
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="rounded-[18px] border-2 border-line bg-[#BAE6FD]/45 p-5 shadow-[4px_4px_0_#16130f]">
              <Headphones className="mb-2 h-5 w-5 text-ink" />
              <h3 className="text-base font-extrabold text-ink">
                Equipment &amp; Tech Setup
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Stable internet connection, computer or tablet, webcam, quality
                microphone, and headphones for clean acoustic sound detail.
              </p>
            </div>
            <div className="rounded-[18px] border-2 border-line bg-lav2 p-5 shadow-[4px_4px_0_#16130f]">
              <Calendar className="mb-2 h-5 w-5 text-ink" />
              <h3 className="text-base font-extrabold text-ink">
                Tips for Online Success
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Pick a quiet practice spot, test audio before class, ask
                questions openly, and maintain steady daily practice.
              </p>
            </div>
            <div className="rounded-[18px] border-2 border-line bg-[#FFF4CC] p-5 shadow-[4px_4px_0_#16130f]">
              <Mail className="mb-2 h-5 w-5 text-ink" />
              <h3 className="text-base font-extrabold text-ink">
                Contact, Newsletter &amp; Support
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Reach out for syllabus guides, newsletter updates, or tech help
                anytime.{" "}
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

      {/* FAQs + Troubleshooting */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[820px] px-5">
          <div className="text-center">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Common Questions &amp; Troubleshooting
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Flute Tutoring{" "}
              <span className="font-serif italic font-normal">FAQs</span>
            </h2>
          </div>

          <div className="mt-9 space-y-3">
            {FLUTE_FAQS.map((faq, index) => {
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

          <div className="mt-6 flex items-start gap-3 rounded-[16px] border-2 border-line bg-white p-4 text-xs shadow-[3px_3px_0_#16130f]">
            <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4422]" />
            <p className="text-muted">
              <strong className="text-ink">Troubleshooting Guide:</strong>{" "}
              Experiencing audio or camera hiccups during a lesson? Verify your
              internet stability, webcam, and microphone settings, or contact our
              support team directly for prompt help.
            </p>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-graph-paper-blue py-16">
        <div className="mx-auto w-full max-w-[840px] px-5 text-center">
          <div className="rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
              <MessageCircle className="h-3.5 w-3.5 text-[#FF4422]" />
              Enroll Today · Start With a Free Trial Class
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Let’s Make{" "}
              <span className="font-serif italic font-normal text-blue">
                Beautiful Flute Music
              </span>{" "}
              Together
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-[15px] text-muted">
              Sign up for a complimentary live 1-on-1 flute trial class and get
              to know your coach, personalized pace, and detailed syllabus.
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
              <Link href="/learn-drums" className={btnLav}>
                Explore Drums Course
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
                Live 1-on-1 online Flute tutoring from Beginner posture and
                simple melodies to Intermediate tone and Advanced audition prep.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Music &amp; Creative</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/learn-flute"
                    className="underline hover:text-white"
                  >
                    Flute Course
                  </Link>
                </li>
                <li>
                  <Link
                    href="/learn-drums"
                    className="underline hover:text-white"
                  >
                    Drums Course
                  </Link>
                </li>
                <li>
                  <Link
                    href="/learn-guitar"
                    className="underline hover:text-white"
                  >
                    Guitar Course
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
                    Art &amp; Crafts Courses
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
