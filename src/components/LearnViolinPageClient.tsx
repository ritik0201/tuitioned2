"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Calendar,
  Compass,
  CreditCard,
  FileText,
  Globe,
  GraduationCap,
  Headphones,
  Laptop,
  MessageCircle,
  MousePointer2,
  Music,
  Quote,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "violin-gold",
    gridBg: "#FEF08A",
    pillText: "Beginner to Performance",
    subText:
      "Bowing fundamentals, simple tunes, ensemble playing & exam readiness",
    cursorText: "Free Violin Trial",
    cursorBg: "#FF4422",
  },
  {
    id: "violin-lav",
    gridBg: "#d9c9ff",
    pillText: "Qualified Music-Degree Tutors",
    subText:
      "Learn from experienced performing violinists at your own comfortable pace",
    cursorText: "Download Syllabus",
    cursorBg: "#1f4fff",
  },
  {
    id: "violin-lime",
    gridBg: "#A3FF66",
    pillText: "Online Recitals & Feedback",
    subText:
      "Flexible scheduling, regular progress reviews & scholarship options",
    cursorText: "Flexible Rescheduling",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "MASTER THE ART OF VIOLIN FROM ANYWHERE",
  "BEGINNER BOWING & SIMPLE TUNES · ENSEMBLE PLAYING",
  "IMPROVISATION · PERFORMANCES & EXAM PREP",
  "QUALIFIED DEGREE-HOLDING PROFESSIONAL VIOLINISTS",
  "ONLINE RECITALS · FLEXIBLE TIMINGS · SCHOLARSHIPS",
  "CLAIM YOUR FREE VIOLIN TRIAL CLASS TODAY",
];

const VIOLIN_COURSES = [
  {
    id: "beginner",
    title: "Beginner Course",
    badge: "Violin Basics & Bowing",
    desc: "Covers foundational posture, understanding the violin, bowing techniques, and playing simple tunes cleanly.",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
  {
    id: "intermediate",
    title: "Intermediate Course",
    badge: "Styles & Ensemble Playing",
    desc: "Focuses on advanced techniques, exploring different musical styles, and building skills for ensemble playing.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    id: "advanced",
    title: "Advanced Course",
    badge: "Improvisation & Exam Prep",
    desc: "Covers complex techniques, improvisation, musical nuance, and structured preparation for performances and examinations.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
] as const;

const VIOLIN_STORIES = [
  {
    kind: "Success Story · Sydney (Age 12)",
    name: "Sophia’s Journey",
    quote:
      "Within a year of joining Tuitioned, Sophia learned to play her favorite pieces and performed at her school’s annual function — delighting her parents with her confidence and skill.",
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
  {
    kind: "Success Story · London Retiree",
    name: "David’s Transformation",
    quote:
      "Starting later in life didn’t stop David from pursuing his passion for the violin — he now performs at local community events and calls learning the violin a source of new joy.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    kind: "Testimonial · Sophia’s Mother",
    name: "Emma",
    quote:
      "Tuitioned has been a blessing for Sophia. The online violin lessons are so convenient and the tutors are really patient with her. We’ve seen a huge improvement in her violin playing skills. Highly recommended!",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
  {
    kind: "Testimonial · Adult Learner",
    name: "David",
    quote:
      "I wish I had found Tuitioned sooner. The tutors are professional and the lessons are personalized to my pace of learning. It’s never too late to start learning, and Tuitioned is the perfect platform for it.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
] as const;

const VIOLIN_FAQS = [
  {
    q: "a) What are the technical requirements for online violin lessons?",
    a: "You will need a stable internet connection, a laptop or tablet, a webcam and microphone, and your violin.",
  },
  {
    q: "b) How are the lessons conducted?",
    a: "Lessons are conducted live online via our interactive video conferencing platform so you can interact with your violin tutor in real time.",
  },
  {
    q: "c) What materials will I need for the lessons?",
    a: "Apart from your violin, you may need a music stand, a tuner, and sheet music. Your tutor will share exact recommendations matched to your course.",
  },
  {
    q: "d) How is progress tracked?",
    a: "Progress is tracked through regular assessments and continuous tutor feedback, alongside opportunities to perform in online recitals.",
  },
  {
    q: "e) How do I schedule a lesson?",
    a: "Choose your preferred time slots on our scheduling platform to match with available tutors, or contact our team for personalized scheduling support.",
  },
  {
    q: "f) What if I miss a lesson?",
    a: "If you miss a lesson, you can easily reschedule it according to our flexible rescheduling policy.",
  },
  {
    q: "g) What if I have more questions?",
    a: "Reach out anytime via our Contact Us page, email, phone, or website live chat (Monday–Friday, 9 AM to 5 PM, with responses typically within 24 hours).",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function LearnViolinPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [selectedLevel, setSelectedLevel] = useState<string>("beginner");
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
            <span className="text-[#FEF08A]">Violin</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>Enjoy a free trial on exclusive violin course</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[48px]">
                Tuitioned: Master the Art of{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Violin from Anywhere
                </span>
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Nurture musical talent regardless of age or experience. Our live
                1-on-1 online violin tutoring pairs expressive musicality with
                flexible home scheduling — boosting cognitive skill,
                concentration, and technical poise from beginner tunes to
                performance exams.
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
                <a href="#violin-courses" className={btnLav}>
                  Explore Violin Courses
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
                    src="/illustrations/learn-violin.svg"
                    alt="Online Violin Tutoring at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Learn Art of Violin
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <p className="text-xs leading-relaxed text-muted">
                    Experience live personalized feedback firsthand in a
                    free trial class before committing.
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

      {/* Why Violin & Why Choose Tuitioned */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                <Music className="h-3.5 w-3.5 text-[#FF4422]" />
                Importance of Learning the Violin
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Rich Expressive Tone, Focus &amp; Cognitive Growth
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                A timeless, expressive instrument capable of soaring tones and
                emotion — learning the violin strengthens cognitive ability,
                sustained concentration, and lifelong artistic expression from
                anywhere in the world.
              </p>
            </div>

            <div className="rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#A3FF66] px-3 py-0.5 text-xs font-extrabold text-ink">
                Mission, Vision &amp; Personalized Approach
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                World-Class Violinists With Zero Geographic Barriers
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Every student learns differently. Our professional tutors monitor
                your progress continuously, adjust pacing to your goals, and blend
                traditional string pedagogy with modern interactive tools.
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
                title: "Music-Degree Tutors",
                desc: "Highly qualified violinists holding degrees in music and extensive stage experience teaching every age.",
                icon: GraduationCap,
              },
              {
                title: "Flexible Home Scheduling",
                desc: "Pick convenient time slots that match your week, learn at your pace, and reschedule easily when needed.",
                icon: Calendar,
              },
              {
                title: "Tailored 1-on-1 Methodology",
                desc: "Lessons combine classical bowing technique, ear training, and interactive feedback built around your pace.",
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

      {/* Courses & Curriculum */}
      <section
        id="violin-courses"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[700px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Curriculum &amp; Syllabus
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                Our{" "}
                <span className="font-serif italic font-normal text-blue">
                  Violin Courses
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Meticulously designed by educators and performing violinists —
                covering instrument handling, bowing, music theory, ensemble
                styles, improvisation, and recital/exam readiness.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {VIOLIN_COURSES.map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setSelectedLevel(lvl.id)}
                  className={`cursor-pointer rounded-full border-2 border-line px-4 py-1.5 text-xs font-extrabold transition ${
                    selectedLevel === lvl.id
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
            {VIOLIN_COURSES.map((course) => {
              const isSelected = selectedLevel === course.id;
              return (
                <div
                  key={course.id}
                  onClick={() => setSelectedLevel(course.id)}
                  className={`cursor-pointer rounded-[20px] border-2 border-line ${course.bg} p-6 transition ${
                    isSelected
                      ? "-translate-y-0.5 shadow-[7px_7px_0_#16130f]"
                      : "opacity-90 shadow-[4px_4px_0_#16130f]"
                  }`}
                >
                  <span
                    className={`inline-block rounded-full border border-line ${course.pill} px-3 py-0.5 text-[11px] font-extrabold text-ink`}
                  >
                    {course.badge}
                  </span>
                  <h3 className="mt-3 text-xl font-extrabold text-ink">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink/85">
                    {course.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Syllabus + How It Works */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[22px] border-2 border-line bg-white p-6 shadow-[6px_6px_0_#16130f] lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue">
                <FileText className="h-4 w-4" />
                <span>How It Works — Start Learning in 4 Steps</span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  "a) Sign up for a free account.",
                  "b) Choose your course level.",
                  "c) Schedule your preferred time slots.",
                  "d) Meet your violin tutor online and play!",
                ].map((step) => (
                  <div
                    key={step}
                    className="rounded-xl border border-line bg-cream p-3.5 text-xs font-bold text-ink"
                  >
                    {step}
                  </div>
                ))}
              </div>
              <a
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnCoral} mt-5 text-sm`}
              >
                <span>Download Syllabus / Claim Trial</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="rounded-[22px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[6px_6px_0_#16130f] lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FF4422]">
                <Laptop className="h-4 w-4" />
                <span>Technical Setup Needed</span>
              </div>
              <ul className="mt-4 space-y-2.5">
                {[
                  "A stable internet connection",
                  "A laptop or tablet",
                  "A webcam and microphone",
                  "Your violin (plus music stand, tuner & sheet music)",
                ].map((req) => (
                  <li
                    key={req}
                    className="flex items-center gap-2 rounded-xl border border-line bg-white p-3 text-xs font-semibold text-ink"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-blue" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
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
                Student Outcomes
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                Success Stories &amp;{" "}
                <span className="font-serif italic font-normal text-blue">
                  Testimonials
                </span>
              </h2>
            </div>
            <Link href="/tutors" className={btnLav}>
              <span>Meet Our Violin Tutors</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {VIOLIN_STORIES.map((item) => (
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
                      {item.quote}
                    </p>
                  </div>
                </div>
                <div className="mt-4 border-t border-black/10 pt-3 text-sm font-extrabold text-ink">
                  {item.name}
                </div>
              </div>
            ))}
          </div>

          {/* Pricing, Discounts & Support */}
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="rounded-[18px] border-2 border-line bg-cream p-5 shadow-[4px_4px_0_#16130f]">
              <Award className="mb-2 h-5 w-5 text-[#FF4422]" />
              <h3 className="text-base font-extrabold text-ink">
                Discounts &amp; Scholarships
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Competitive pricing tailored by course level and duration, plus
                discount and scholarship programs for eligible music learners.
              </p>
            </div>
            <div className="rounded-[18px] border-2 border-line bg-[#BAE6FD]/45 p-5 shadow-[4px_4px_0_#16130f]">
              <CreditCard className="mb-2 h-5 w-5 text-ink" />
              <h3 className="text-base font-extrabold text-ink">
                Secure Payment Methods
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Accepting major credit/debit cards and online payment platforms
                through protected, straightforward online enrollment.
              </p>
            </div>
            <div className="rounded-[18px] border-2 border-line bg-[#FFF4CC] p-5 shadow-[4px_4px_0_#16130f]">
              <Headphones className="mb-2 h-5 w-5 text-ink" />
              <h3 className="text-base font-extrabold text-ink">
                Support (Mon–Fri, 9 AM – 5 PM)
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Live chat, email, and phone help with typical response times
                within 24 hours.{" "}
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
              Violin Course{" "}
              <span className="font-serif italic font-normal">FAQs</span>
            </h2>
          </div>

          <div className="mt-9 space-y-3">
            {VIOLIN_FAQS.map((faq, index) => {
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

      {/* Closing Trial & Enrollment CTA */}
      <section className="bg-graph-paper-blue py-16">
        <div className="mx-auto w-full max-w-[840px] px-5 text-center">
          <div className="rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
              <MessageCircle className="h-3.5 w-3.5 text-[#FF4422]" />
              Download Syllabus · Free Trial · Enroll
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Start Your{" "}
              <span className="font-serif italic font-normal text-blue">
                Violin Journey
              </span>{" "}
              Today
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-[15px] text-muted">
              Sign up for a free trial class to meet our professional violinists
              live, review your course syllabus, and enroll online at your own
              pace.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3.5">
              <a
                href="https://tuition-ed.com/book-a-free-trial/?category_name=Musical+Instruments&course_name=Violin"
                target="_blank"
                rel="noopener noreferrer"
                className={btnCoral}
              >
                <span>Sign Up for a Trial Class</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <Link href="/learn-guitar" className={btnLav}>
                Explore Guitar Course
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
                Live 1-on-1 online Violin tutoring from foundational bowing and
                simple tunes to ensemble playing, improvisation, and recital
                performance.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Music &amp; Creative</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/learn-violin"
                    className="underline hover:text-white"
                  >
                    Violin Course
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
                    href="/learn-keyboard"
                    className="underline hover:text-white"
                  >
                    Keyboard Course
                  </Link>
                </li>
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
                    href="/art-and-craft-courses"
                    className="underline hover:text-white"
                  >
                    Art &amp; Crafts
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
