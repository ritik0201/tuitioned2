"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  CreditCard,
  FileText,
  Globe,
  GraduationCap,
  Headphones,
  MessageCircle,
  MousePointer2,
  Music,
  Piano,
  Sparkles,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "kbd-gold",
    gridBg: "#FEF08A",
    pillText: "Classical · Jazz · Pop",
    subText: "Virtual Keyboard, Real-Time Feedback & Personalized Plans",
    cursorText: "Free Keyboard Trial",
    cursorBg: "#FF4422",
  },
  {
    id: "kbd-blue",
    gridBg: "#BAE6FD",
    pillText: "Kids · Teens · Adults",
    subText: "Technique, Music Theory, Sight-Reading & Repertoire Mastery",
    cursorText: "Week-by-Week Syllabus",
    cursorBg: "#1f4fff",
  },
  {
    id: "kbd-lime",
    gridBg: "#A3FF66",
    pillText: "Monthly · Quarterly · Yearly",
    subText: "Flexible packages + multi-course discounts & scholarships",
    cursorText: "24h Support Response",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "MASTERING THE KEYBOARD WITH TUITIONED",
  "TECHNIQUE · MUSIC THEORY · SIGHT-READING · REPERTOIRE",
  "CLASSICAL (BACH, MOZART, BEETHOVEN, CHOPIN) · JAZZ · POP",
  "AGE-SPECIFIC TRACKS: KIDS · TEENS · ADULTS",
  "VIRTUAL KEYBOARD & REAL-TIME LIVE FEEDBACK",
  "CLAIM YOUR FREE KEYBOARD TRIAL CLASS",
];

const AGE_GROUPS = [
  {
    title: "Kids",
    desc: "Fun, engaging sessions built around curiosity, coordination, and nurturing an early love for music.",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
  {
    title: "Teens",
    desc: "Balances structured technical skill development with creative exploration, composition, and modern styles.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    title: "Adults",
    desc: "Never too late to start! Supports adult beginners as well as returning players sharpening fluency.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
] as const;

const GENRE_COURSES = [
  {
    id: "classical",
    title: "Classical Keyboard Course",
    badge: "Baroque · Classical · Romantic",
    desc: "Explore works across eras by Bach, Mozart, Beethoven, and Chopin — mastering keyboard technique alongside the theory and history shaping each piece.",
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
  {
    id: "jazz",
    title: "Jazz Keyboard Course",
    badge: "Swing · Blues Scale · Improv",
    desc: "Dive into swing rhythm, blues scales, harmonic chord progressions, jazz standards, and crafting expressive solo improvisations.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    id: "pop",
    title: "Pop Keyboard Course",
    badge: "Chords · Songs · Play by Ear",
    desc: "Play contemporary favorites cleanly by mastering pop chord progressions, melodic accompaniment, modern rhythms, and playing by ear.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
] as const;

const PACKAGES_PRICING = [
  {
    title: "Monthly Package",
    desc: "Ideal if you want to explore structured keyboard lessons without a long-term commitment.",
  },
  {
    title: "Quarterly Package",
    desc: "Cost-effective multi-month plan suited for steady sight-reading, chord, and song mastery.",
  },
  {
    title: "Yearly Package",
    desc: "Our best-value package for learners ready to immerse deeply across repertoire and styles.",
  },
] as const;

const KEYBOARD_FAQS = [
  {
    q: "Q1: What are the technical requirements for online lessons?",
    a: "You’ll need your keyboard or digital piano, a computer or tablet with webcam & microphone, and a reliable internet connection to interact on our virtual keyboard and multimedia classroom.",
  },
  {
    q: "Q2: How can I track my progress?",
    a: "Tutors conduct regular assessments against your personalized learning plan — adjusting pace, repertoire, and technique targets while sharing steady progress updates.",
  },
  {
    q: "Q3: What if I have more questions?",
    a: "Reach our support team via email, working-hours phone line, or social media anytime — we typically respond within 24 hours.",
  },
  {
    q: "Q4: Can I switch between courses?",
    a: "Yes. Whether transitioning from Beginner into Classical, Jazz, or Pop Keyboard tracks, our tutors adapt your personalized roadmap smoothly.",
  },
  {
    q: "Q5: How do I schedule my lessons?",
    a: "Select lesson slots synced comfortably with your school, work, and home timezone during enrollment or directly alongside your matched tutor.",
  },
  {
    q: "Q6: What if I miss a lesson?",
    a: "Coordinate rescheduling calmly in advance and continue practicing cleanly using your week-by-week syllabus resources and multimedia drills.",
  },
  {
    q: "Q7: Do you provide certificates upon course completion?",
    a: "Yes — students receive completion recognition reflecting their keyboard milestones alongside portfolio repertoire readiness.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function LearnKeyboardPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeGenre, setActiveGenre] = useState<string>("classical");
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
            <span className="text-[#FEF08A]">Keyboard</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>Enjoy a free trial on an exclusive keyboard course</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[48px]">
                Mastering the{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Keyboard
                </span>{" "}
                With Tuitioned
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Comprehensive 1-on-1 online keyboard lessons for Kids, Teens,
                and Adults — featuring interactive virtual keyboard tools,
                scales &amp; theory, Classical, Jazz, and Pop courses, and a
                week-by-week personalized syllabus.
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
                <a href="#keyboard-courses" className={btnLav}>
                  Explore Courses &amp; Genres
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
                    src="/illustrations/learn-keyboard.svg"
                    alt="Online Keyboard Tutoring at Tuitioned"
                    className="block h-full w-full object-cover"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Revolutionizing Online Music Education
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <p className="text-xs leading-relaxed text-muted">
                    Personalized 1-on-1 instruction with free trial classes and
                    transparent plans.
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

      {/* Power of Keyboard, About Us & Unique Approach */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                <Piano className="h-3.5 w-3.5 text-[#FF4422]" />
                Why Keyboard Tutoring?
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Foundation of Scales, Chords, Intervals &amp; Focus
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                The keyboard lays clear visual foundations for music theory —
                developing hand-eye coordination, memory, concentration, solo
                performance, and accompaniment mastery for learners everywhere.
              </p>
            </div>
            <div className="rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#A3FF66] px-3 py-0.5 text-xs font-extrabold text-ink">
                Our Team &amp; Unique Tech Approach
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Virtual Keyboard, Live Feedback &amp; Assessments
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Experienced keyboard tutors adapt to each student’s style using
                our interactive virtual keyboard, multimedia resources, and
                personalized learning roadmaps with regular assessments.
              </p>
              <Link href="/tutors" className={`${btnLav} mt-5 text-xs`}>
                Meet Our Music Tutors →
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Technique",
                desc: "Hand posture, finger independence, scales, and fluent articulation.",
                icon: Music,
              },
              {
                title: "Music Theory",
                desc: "Chords, intervals, harmonic progressions, and musical form.",
                icon: BookOpen,
              },
              {
                title: "Sight-Reading",
                desc: "Read treble and bass clefs smoothly with rhythmic accuracy.",
                icon: Compass,
              },
              {
                title: "Repertoire & Originality",
                desc: "Perform school showcase pieces or compose your own melodies.",
                icon: Award,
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

      {/* Age-Specific & Genre-Specific Keyboard Courses */}
      <section
        id="keyboard-courses"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 max-w-[720px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Structured Progression for Every Age &amp; Taste
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
              Age-Specific &amp;{" "}
              <span className="font-serif italic font-normal text-blue">
                Genre Keyboard Courses
              </span>
            </h2>
          </div>

          {/* Age Groups */}
          <div className="mb-10 grid gap-5 md:grid-cols-3">
            {AGE_GROUPS.map((grp) => (
              <div
                key={grp.title}
                className={`rounded-[18px] border-2 border-line ${grp.bg} p-5 shadow-[4px_4px_0_#16130f]`}
              >
                <span
                  className={`inline-block rounded-full border border-line ${grp.pill} px-3 py-0.5 text-xs font-extrabold text-ink`}
                >
                  {grp.title} Track
                </span>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/85">
                  {grp.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Genre-Specific Selector */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-2xl font-extrabold text-ink">
              Genre-Specific Specializations
            </h3>
            <div className="flex flex-wrap gap-2">
              {GENRE_COURSES.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setActiveGenre(g.id)}
                  className={`cursor-pointer rounded-full border-2 border-line px-4 py-1.5 text-xs font-extrabold transition ${
                    activeGenre === g.id
                      ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                      : "bg-white text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                  }`}
                >
                  {g.title.replace(" Keyboard Course", "")}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {GENRE_COURSES.map((g) => {
              const isSelected = activeGenre === g.id;
              return (
                <div
                  key={g.id}
                  onClick={() => setActiveGenre(g.id)}
                  className={`cursor-pointer rounded-[20px] border-2 border-line ${g.bg} p-6 transition ${
                    isSelected
                      ? "-translate-y-0.5 shadow-[7px_7px_0_#16130f]"
                      : "opacity-90 shadow-[4px_4px_0_#16130f]"
                  }`}
                >
                  <span
                    className={`inline-block rounded-full border border-line ${g.pill} px-3 py-0.5 text-[11px] font-extrabold text-ink`}
                  >
                    {g.badge}
                  </span>
                  <h4 className="mt-3 text-xl font-extrabold text-ink">
                    {g.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {g.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Syllabus Banner */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[20px] border-2 border-line bg-dark p-6 text-white shadow-[6px_6px_0_#16130f] sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FEF08A]">
                <FileText className="h-4 w-4" />
                <span>Download Our Week-by-Week Syllabus</span>
              </div>
              <p className="mt-1 text-sm text-[#cfd7d1]">
                Get a clear roadmap breaking down weekly topics across Kids,
                Teens, Adults, Classical, Jazz, and Pop courses.
              </p>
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
        </div>
      </section>

      {/* Pricing, Packages & Contact Info */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 max-w-[740px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Transparent Fees, Bundles &amp; Scholarships
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Pricing &amp;{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Available Packages
              </span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {PACKAGES_PRICING.map((pkg) => (
              <div
                key={pkg.title}
                className="rounded-[18px] border-2 border-line bg-cream p-6 shadow-[4px_4px_0_#16130f]"
              >
                <CreditCard className="mb-2.5 h-5 w-5 text-blue" />
                <h3 className="text-lg font-extrabold text-ink">{pkg.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {pkg.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="rounded-[18px] border-2 border-line bg-[#ECFCCB] p-5 shadow-[4px_4px_0_#16130f]">
              <GraduationCap className="mb-2 h-5 w-5 text-[#059669]" />
              <h3 className="text-base font-extrabold text-ink">
                Discounts &amp; Scholarships
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink/85">
                Multi-course enrollment discounts plus a scholarship program for
                students showing exceptional musical promise and dedication.
              </p>
            </div>
            <div className="rounded-[18px] border-2 border-line bg-lav2 p-5 shadow-[4px_4px_0_#16130f]">
              <Headphones className="mb-2 h-5 w-5 text-blue" />
              <h3 className="text-base font-extrabold text-ink">
                Channels to Reach Us (24h Response)
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Reach out via email, working-hours phone line, or social media —
                all queries receive replies within 24 hours.{" "}
                <Link
                  href="/contact-us"
                  className="font-bold text-blue underline"
                >
                  Contact Us →
                </Link>
              </p>
            </div>
            <div className="rounded-[18px] border-2 border-line bg-[#FFF4CC] p-5 shadow-[4px_4px_0_#16130f]">
              <Users className="mb-2 h-5 w-5 text-[#FF4422]" />
              <h3 className="text-base font-extrabold text-ink">
                Enroll With Zero Obligation
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Meet a pro keyboard tutor in a free trial class to test our
                virtual keyboard setup before committing.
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
              Answers for Keyboard Students
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Keyboard Tutoring{" "}
              <span className="font-serif italic font-normal">FAQs</span>
            </h2>
          </div>

          <div className="mt-9 space-y-3">
            {KEYBOARD_FAQS.map((faq, index) => {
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
              Experience Tuitioned Firsthand
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Take the First Step Toward{" "}
              <span className="font-serif italic font-normal text-blue">
                Mastering the Keyboard
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-[15px] text-muted">
              Enroll in a complimentary trial class today to test our virtual
              keyboard platform, pick Classical, Jazz, or Pop styles, and meet
              your tutor.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3.5">
              <a
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
                className={btnCoral}
              >
                <span>Enroll Now — Free Trial</span>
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
                Online 1-on-1 Keyboard classes for Kids, Teens, and Adults
                across Classical, Jazz, and Pop music styles.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Music &amp; Creative</h4>
              <ul className="space-y-2 text-xs">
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
                    href="/learn-guitar"
                    className="underline hover:text-white"
                  >
                    Guitar Course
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
                    href="/learn-drawing"
                    className="underline hover:text-white"
                  >
                    Drawing Course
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
