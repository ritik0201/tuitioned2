"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Compass,
  CreditCard,
  FileMusic,
  Globe,
  GraduationCap,
  Guitar,
  Headphones,
  Laptop,
  MessageCircle,
  MousePointer2,
  Music,
  Sparkles,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "gtr-gold",
    gridBg: "#FEF08A",
    pillText: "Beginner to Genre Mastery",
    subText: "Chords, Strumming, Fingerpicking, Tabs, Blues, Jazz & Rock",
    cursorText: "Free Guitar Trial",
    cursorBg: "#FF4422",
  },
  {
    id: "gtr-blue",
    gridBg: "#BAE6FD",
    pillText: "Online Jam Sessions",
    subText: "Self-paced video lessons, tabs & live 1-on-1 guitar coaching",
    cursorText: "Sheet Music & Tabs",
    cursorBg: "#1f4fff",
  },
  {
    id: "gtr-lime",
    gridBg: "#A3FF66",
    pillText: "No Obligation Trial",
    subText: "Flexible weekday & weekend timings tuned to your schedule",
    cursorText: "Package Discounts",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "STRUM YOUR WAY TO SUCCESS WITH TUITIONED",
  "BEGINNER CHORDS · FINGERPICKING · GUITAR TABS · THEORY",
  "BLUES GUITAR · JAZZ GUITAR · ROCK GUITAR · IMPROV",
  "LIVE 1-ON-1 PROFESSIONAL GUITAR TUTORS",
  "ONLINE JAM SESSIONS & CUSTOM PACING",
  "CLAIM YOUR FREE GUITAR TRIAL CLASS TODAY",
];

const WHY_CHOOSE_GUITAR = [
  {
    title: "Personalized Learning",
    desc: "Tailored 1-on-1 lessons aligned to your pace, finger strength, and favorite musical styles.",
    icon: Compass,
  },
  {
    title: "Expert Tutors",
    desc: "Experienced performing guitarists dedicated to helping every student develop clean technique.",
    icon: GraduationCap,
  },
  {
    title: "Flexible Schedule",
    desc: "Study from home whenever it fits your week — zero rigid commute or crowded group classes.",
    icon: Calendar,
  },
  {
    title: "Interactive Lessons",
    desc: "Online jam sessions, guided chord drills, and live feedback make every practice session rewarding.",
    icon: Laptop,
  },
  {
    title: "Affordable Pricing",
    desc: "Accessible tuition backed by multi-course package discounts and obligation-free trial lessons.",
    icon: CreditCard,
  },
] as const;

const GUITAR_COURSES = [
  {
    id: "beginner",
    title: "Beginner Guitar Course",
    badge: "Anatomy · Chords · Simple Songs",
    desc: "Covers guitar anatomy, proper holding posture, open foundational chords, strumming rhythms, and playing complete beginner songs.",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
  {
    id: "intermediate",
    title: "Intermediate Guitar Course",
    badge: "Fingerpicking · Tabs · Theory",
    desc: "Progresses into barre chords, intricate strumming patterns, fingerpicking techniques, music theory, and reading guitar tabs.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    id: "advanced",
    title: "Advanced Guitar Course",
    badge: "Improv · Composition · Style",
    desc: "Explores solo improvisation, multi-genre composition, phrasing depth, and crafting your signature personal guitar sound.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    id: "genres",
    title: "Genre-Specific Courses",
    badge: "Blues · Jazz · Rock Guitar",
    desc: "Focused specialty tracks in Blues Guitar, Jazz Guitar, Rock Guitar, and more — diving into distinctive riffs, scales, and nuances.",
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
] as const;

const GUITAR_FAQS = [
  {
    q: "Q1: What equipment do I need for the lessons?",
    a: "You need your acoustic or electric guitar along with a stable internet connection and a computer or tablet equipped with a webcam and microphone.",
  },
  {
    q: "Q2: How long does each lesson last?",
    a: "Lesson length is tailored around student age, skill level, and package selection — confirmed clearly on your chosen course plan and during your trial.",
  },
  {
    q: "Q3: What if I miss a lesson?",
    a: "Coordinate rescheduling cleanly with your tutor in advance, and use self-paced video tutorials and practice tabs anytime between sessions.",
  },
  {
    q: "Q4: How do I pay for the lessons?",
    a: "Tuitioned accepts convenient digital payment options including credit/debit cards and online transfers with affordable single or discounted multi-course packages.",
  },
  {
    q: "Q5: Can I change my tutor?",
    a: "Yes — our customer support team is happy to adjust your tutor match anytime so you always learn with a mentor whose style fits best.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function LearnGuitarPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeTrack, setActiveTrack] = useState<string>("beginner");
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
            <span className="text-[#FEF08A]">Guitar</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>Enjoy a free trial on an exclusive guitar course</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[48px]">
                Strum Your Way to Success: Online{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Guitar Tutoring
                </span>
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Your online gateway to mastering acoustic or electric guitar —
                combining personalized 1-on-1 feedback, flexible home scheduling,
                online jam sessions, guitar tabs, and courses spanning Beginner
                strumming to Blues, Jazz, and Rock.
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
                <a href="#guitar-courses" className={btnLav}>
                  Explore Guitar Courses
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
                    src="/illustrations/learn-guitar.svg"
                    alt="Online Guitar Tutoring at Tuitioned"
                    className="block h-full w-full object-cover"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Learn Guitar With Tuitioned
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <p className="text-xs leading-relaxed text-muted">
                    Let’s make music together with risk-free trial lessons and a
                    vibrant community.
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

      {/* Why Learn Online, Community, About Us & Why Choose Tuitioned */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                <Guitar className="h-3.5 w-3.5 text-[#FF4422]" />
                Why Learn Guitar Online?
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Flexibility, Home Comfort &amp; Jam Sessions
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Learn at your own speed from home on a schedule that fits you —
                plus join the Tuitioned community for online jam sessions and
                collaborative feedback.
              </p>
            </div>
            <div className="rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#A3FF66] px-3 py-0.5 text-xs font-extrabold text-ink">
                About Us · Mission, Vision &amp; Team
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Accessible Music Coaching Worldwide
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Professional guitarists with years of experience share music’s
                transformative joy with learners everywhere — starting with
                obligation-free trial classes.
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

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_CHOOSE_GUITAR.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border-2 border-line bg-cream p-4 shadow-[4px_4px_0_#16130f]"
                >
                  <div className="mb-2.5 grid h-9 w-9 place-items-center rounded-lg border border-line bg-white">
                    <Icon className="h-4 w-4 text-ink" />
                  </div>
                  <h3 className="text-sm font-extrabold text-ink">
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

      {/* Our Guitar Courses & Structure */}
      <section
        id="guitar-courses"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[700px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Tailored Skill Levels &amp; Genres
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                Our Online{" "}
                <span className="font-serif italic font-normal text-blue">
                  Guitar Courses
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {GUITAR_COURSES.map((course) => (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => setActiveTrack(course.id)}
                  className={`cursor-pointer rounded-full border-2 border-line px-3.5 py-1.5 text-xs font-extrabold transition ${
                    activeTrack === course.id
                      ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                      : "bg-white text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                  }`}
                >
                  {course.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {GUITAR_COURSES.map((course) => {
              const isSelected = activeTrack === course.id;
              return (
                <div
                  key={course.id}
                  onClick={() => setActiveTrack(course.id)}
                  className={`cursor-pointer rounded-[20px] border-2 border-line ${course.bg} p-5 transition ${
                    isSelected
                      ? "-translate-y-0.5 shadow-[7px_7px_0_#16130f]"
                      : "opacity-90 shadow-[4px_4px_0_#16130f]"
                  }`}
                >
                  <span
                    className={`inline-block rounded-full border border-line ${course.pill} px-2.5 py-0.5 text-[11px] font-extrabold text-ink`}
                  >
                    {course.badge}
                  </span>
                  <h3 className="mt-3 text-lg font-extrabold text-ink">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink/85">
                    {course.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Structure, Pricing & Lesson Format Row */}
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]">
              <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue">
                <FileMusic className="h-4 w-4" />
                <span>What to Expect in Every Lesson</span>
              </div>
              <h3 className="text-xl font-extrabold text-ink">
                Video Tutorials, Exercises, Tabs &amp; Live 1-on-1 Sessions
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Progress comfortably with self-paced video walkthroughs, guided
                practice routines, downloadable sheet music &amp; guitar tabs,
                plus interactive sessions with experienced tutors.
              </p>
              <Link href="/tutors" className={`${btnLav} mt-4 text-xs`}>
                Meet Our Music Tutors →
              </Link>
            </div>

            <div className="rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f]">
              <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FF4422]">
                <CreditCard className="h-4 w-4" />
                <span>Course Duration &amp; Affordable Pricing</span>
              </div>
              <h3 className="text-xl font-extrabold text-ink">
                Package Enrollment Discounts &amp; Free Trials
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Duration adapts cleanly to each level’s musical depth, with
                competitive tuition, multi-session package discounts, and no-cost
                beginner or advanced trial classes.
              </p>
              <a
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnCoral} mt-4 text-xs`}
              >
                <span>Claim Your Free Trial</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works + Free Trial Details + Contact */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-9 max-w-[720px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Easy 3-Step Start
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              How It{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Works
              </span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                step: "Step 1",
                title: "Sign Up",
                desc: "Create your account with your name, email, and current guitar skill level.",
                bg: "bg-cream",
              },
              {
                step: "Step 2",
                title: "Choose Your Course",
                desc: "Browse Beginner, Intermediate, Advanced, or Blues/Jazz/Rock tracks — our team helps pick the right fit.",
                bg: "bg-lav2",
              },
              {
                step: "Step 3",
                title: "Enroll & Start Strumming",
                desc: "Review duration & transparent pricing cleanly and begin your live sessions from home.",
                bg: "bg-[#ECFCCB]",
              },
            ].map((item) => (
              <div
                key={item.step}
                className={`rounded-[18px] border-2 border-line ${item.bg} p-5 shadow-[5px_5px_0_#16130f]`}
              >
                <span className="inline-block rounded-full border border-line bg-white px-2.5 py-0.5 text-xs font-extrabold text-ink">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-extrabold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Tech Setup, Trial Preview & Customer Support */}
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="rounded-[18px] border-2 border-line bg-[#BAE6FD]/45 p-5 shadow-[4px_4px_0_#16130f]">
              <Music className="mb-2 h-5 w-5 text-ink" />
              <h3 className="text-base font-extrabold text-ink">
                What to Expect in Your Free Trial
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Meet a pro tutor for a mini lesson matched to your level — from
                first open chords to advanced phrasing techniques.
              </p>
            </div>
            <div className="rounded-[18px] border-2 border-line bg-cream p-5 shadow-[4px_4px_0_#16130f]">
              <Headphones className="mb-2 h-5 w-5 text-ink" />
              <h3 className="text-base font-extrabold text-ink">
                Technical Requirements
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Requires only your guitar, a stable internet connection, and a
                webcam &amp; microphone-enabled device.
              </p>
            </div>
            <div className="rounded-[18px] border-2 border-line bg-[#FFF4CC] p-5 shadow-[4px_4px_0_#16130f]">
              <Users className="mb-2 h-5 w-5 text-ink" />
              <h3 className="text-base font-extrabold text-ink">
                Support, Feedback &amp; Socials
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Mon–Fri 9 AM–5 PM email &amp; phone support (24h response), plus
                Facebook, Instagram, and YouTube tips.{" "}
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
              Quick Answers for Guitar Students
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Guitar Tutoring{" "}
              <span className="font-serif italic font-normal">FAQs</span>
            </h2>
          </div>

          <div className="mt-9 space-y-3">
            {GUITAR_FAQS.map((faq, index) => {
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
              Let’s Make Music Together
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Start Your{" "}
              <span className="font-serif italic font-normal text-blue">
                Musical Guitar Journey
              </span>{" "}
              Today
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-[15px] text-muted">
              Sign up for an obligation-free live guitar trial session and play
              your first chords or favorite riffs alongside a pro coach.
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
                Live 1-on-1 online Guitar tutoring from first open chords to
                fingerstyle, guitar tabs, Blues, Jazz, and Rock mastery.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Music &amp; Creative</h4>
              <ul className="space-y-2 text-xs">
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
                    href="/learn-drawing"
                    className="underline hover:text-white"
                  >
                    Drawing Course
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
