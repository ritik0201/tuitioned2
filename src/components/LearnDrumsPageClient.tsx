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
  Disc3,
  FileText,
  Globe,
  GraduationCap,
  Headphones,
  Laptop,
  MessageCircle,
  MousePointer2,
  Music,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "drum-gold",
    gridBg: "#FEF08A",
    pillText: "Beginner to Performance Pro",
    subText: "Drum Set Basics, Beats, Fills, Flams, Rolls & Live Grooves",
    cursorText: "Free Drum Trial",
    cursorBg: "#FF4422",
  },
  {
    id: "drum-blue",
    gridBg: "#BAE6FD",
    pillText: "Interactive 1-on-1 Coaching",
    subText: "Live demonstrations, guided rhythm drills & instant feedback",
    cursorText: "Recorded Recaps",
    cursorBg: "#1f4fff",
  },
  {
    id: "drum-lime",
    gridBg: "#A3FF66",
    pillText: "Flexible Global Timings",
    subText: "Learn from home with a drum kit & stable internet",
    cursorText: "Scholarships Offered",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "MASTER THE DRUMS ONLINE WITH TUITIONED",
  "BEGINNER BEATS & FILLS · FLAMS · ROLLS · STAGE TECHNIQUE",
  "PROFESSIONAL DRUMMERS & PASSIONATE EDUCATORS",
  "FLEXIBLE SCHEDULING · RECORDED SESSIONS · SCHOLARSHIPS",
  "LEARN AT YOUR OWN PACE FROM COMFORT OF HOME",
  "SIGN UP FOR YOUR FREE DRUM TRIAL CLASS",
];

const WHY_CHOOSE_DRUMS = [
  {
    title: "Personalized Learning",
    desc: "Tutors focus closely on your individual learning style, rhythm accuracy, and musical goals.",
    icon: Compass,
  },
  {
    title: "Flexible Scheduling",
    desc: "Book 1-on-1 lessons at timings that fit smoothly around school, work, and daily life.",
    icon: Calendar,
  },
  {
    title: "Professional Tutors",
    desc: "Learn directly from experienced drummers passionate about both performing and mentoring.",
    icon: GraduationCap,
  },
  {
    title: "Interactive Lessons",
    desc: "Live camera demonstrations, real-time rhythm drills, and immediate posture/sticking feedback.",
    icon: Laptop,
  },
  {
    title: "Drummer Community",
    desc: "Connect inside an encouraging global community of fellow rhythm enthusiasts.",
    icon: Users,
  },
] as const;

const STUDENT_TESTIMONIALS = [
  {
    name: "John D.",
    location: "New York, USA",
    badge: "Beginner Drummer",
    quote:
      "As a beginner, I wanted a platform that made learning drums easy and fun. Tuitioned exceeded my expectations — the tutors are professional, patient, and make each lesson enjoyable.",
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
  {
    name: "Maria S.",
    location: "Sydney, Australia",
    badge: "Intermediate Track",
    quote:
      "I’ve been taking intermediate drum lessons with Tuitioned for a few months now. The progress I’ve made is incredible — the tutors tailor each lesson directly to my needs.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    name: "Akshay P.",
    location: "Mumbai, India",
    badge: "Working Professional",
    quote:
      "Flexible scheduling lets me balance work and drumming effortlessly. The lessons are comprehensive and I’ve improved dramatically since I started.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
] as const;

const DRUM_COURSES = [
  {
    id: "beginner",
    title: "Beginner’s Course",
    pkg: "Beginner Package",
    badge: "Drum Kit & Core Rhythms",
    desc: "Perfect for complete beginners — covering the drum set layout, foundational stick grip, simple rhythms, and playing your first solid drum beats and fills.",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
  {
    id: "intermediate",
    title: "Intermediate Course",
    pkg: "Intermediate Package",
    badge: "Styles, Flams & Rolls",
    desc: "Designed for players who know core beats and want deeper control — diving into complex time signatures, varied musical styles, and techniques like flams and rolls.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    id: "advanced",
    title: "Advanced Course",
    pkg: "Advanced Package",
    badge: "Complex Rhythms & Stage Prep",
    desc: "Built for seasoned drummers sharpening speed, independence, intricate rhythmic patterns, advanced rudiments, and live stage performance confidence.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
] as const;

const DRUM_FAQS = [
  {
    q: "a) How do I sign up for a course?",
    a: "Visit our trial/enrollment flow, select the Drums level matching your experience, and complete quick registration to schedule your first session.",
  },
  {
    q: "b) What equipment do I need for the online drum lessons?",
    a: "You need a drum set (or practice kit) and a device with a stable internet connection. A webcam and microphone are also recommended for clear interactive feedback.",
  },
  {
    q: "c) How are the lessons conducted?",
    a: "Lessons take place live online via video conferencing — you receive your classroom session link directly via email after booking.",
  },
  {
    q: "d) Can I reschedule a lesson?",
    a: "Yes. Lessons can be rescheduled flexibly by contacting your tutor at least 24 hours before the scheduled class time.",
  },
  {
    q: "e) What if I miss a lesson?",
    a: "You can catch up anytime by watching the recorded lesson video, though attending live offers the fullest interactive feedback.",
  },
  {
    q: "f) How can I apply for a scholarship?",
    a: "We offer discounts on multiple course enrollments plus a scholarship program for deserving students showing strong passion and promise — contact our support team for scholarship application details.",
  },
  {
    q: "g) Who can I contact if I have more questions?",
    a: "Reach our support team anytime via our Contact Us page, email, or phone (Mon–Fri, 9 AM to 5 PM, typical response within 24 hours).",
  },
] as const;

const TRIAL_LINK =
  "https://tuition-ed.com/book-a-free-trial/?category_name=Musical+Instruments&course_name=Drums";

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function LearnDrumsPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeCourse, setActiveCourse] = useState<string>("beginner");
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
              Musical Instrument Courses
            </Link>
            <span>»</span>
            <span className="text-[#FEF08A]">Drums</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>Enjoy a free trial on exclusive Drums course</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[50px]">
                Tuitioned: Your Gateway to Mastering the{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Drums
                </span>{" "}
                Online
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Learn drums from home at your own pace with experienced
                performing drummers — covering drum kit setup, clean rhythm,
                flams, rolls, varied genres, and tournament/band performance
                preparation.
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
                <a href="#drum-courses" className={btnLav}>
                  Explore Drum Courses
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
                    src="/illustrations/learn-drums.svg"
                    alt="Online Drum Tutoring at Tuitioned"
                    className="block h-full w-full object-cover"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Make Music With Tuitioned
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <p className="text-xs leading-relaxed text-muted">
                    Interactive 1-on-1 demonstrations, video lessons, and free
                    trial classes for every age.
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

      {/* Introduction, About Us & Why Choose Tuitioned */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                <Disc3 className="h-3.5 w-3.5 text-[#FF4422]" />
                About Tuitioned’s Rhythm Program
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Founded by Drummers Who Love Teaching
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Born from experienced drummers wanting high-quality music
                lessons accessible from anywhere globally — all you need is your
                drum kit, internet access, and passion for rhythm!
              </p>
            </div>
            <div className="rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#A3FF66] px-3 py-0.5 text-xs font-extrabold text-ink">
                Online Drum Tutoring &amp; Free Trials
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Save Travel Time &amp; Learn at Your Own Pace
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Schedule 1-on-1 live classes cleanly around school or work — and
                start with a free trial class tailored directly to your rhythm
                level.
              </p>
              <a
                href={TRIAL_LINK}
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
            {WHY_CHOOSE_DRUMS.map((item) => {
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

      {/* Our Courses + Download Syllabus */}
      <section
        id="drum-courses"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[700px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Beginner, Intermediate &amp; Advanced Tracks
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                Our Online{" "}
                <span className="font-serif italic font-normal text-blue">
                  Drum Courses
                </span>{" "}
                &amp; Packages
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {DRUM_COURSES.map((course) => (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => setActiveCourse(course.id)}
                  className={`cursor-pointer rounded-full border-2 border-line px-4 py-1.5 text-xs font-extrabold transition ${
                    activeCourse === course.id
                      ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                      : "bg-white text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                  }`}
                >
                  {course.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {DRUM_COURSES.map((course) => {
              const isSelected = activeCourse === course.id;
              return (
                <div
                  key={course.id}
                  onClick={() => setActiveCourse(course.id)}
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
                  <p className="mt-2 text-sm leading-relaxed text-ink/85">
                    {course.desc}
                  </p>
                  <div className="mt-4 rounded-xl border border-line bg-white px-3.5 py-2 text-xs font-extrabold text-blue">
                    {course.pkg} · Video Lessons + 1-on-1 Coaching
                  </div>
                </div>
              );
            })}
          </div>

          {/* Syllabus, Pricing & Scholarships Banner */}
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]">
              <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue">
                <FileText className="h-4 w-4" />
                <span>Download Course Syllabus</span>
              </div>
              <h3 className="text-xl font-extrabold text-ink">
                Full Curriculum Objectives &amp; Video Exercises
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Every tier includes video lessons, guided rudiment exercises,
                and live 1-on-1 feedback — grab the detailed syllabus or test a
                free trial class first.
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

            <div className="rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f]">
              <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FF4422]">
                <CreditCard className="h-4 w-4" />
                <span>Affordable Pricing, Combos &amp; Scholarships</span>
              </div>
              <h3 className="text-xl font-extrabold text-ink">
                Single, Multi-Course Combo &amp; Long-Term Packages
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Transparent pricing scaled by level — plus multi-course
                discounts and scholarships for deserving students showing strong
                musical passion and promise.
              </p>
              <Link href="/contact-us" className={`${btnLav} mt-4 text-xs`}>
                Inquire About Scholarships →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials, Success Stories & Contact Info */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[740px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Global Drummer Reviews
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Student{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Testimonials &amp; Success Stories
              </span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {STUDENT_TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className={`rounded-[20px] border-2 border-line ${t.bg} p-6 shadow-[5px_5px_0_#16130f]`}
              >
                <span
                  className={`inline-block rounded-full border border-line ${t.pill} px-3 py-0.5 text-[11px] font-extrabold text-ink`}
                >
                  {t.badge}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-ink/90">
                  “{t.quote}”
                </p>
                <div className="mt-4 border-t border-black/10 pt-3 text-xs font-extrabold text-ink">
                  {t.name}{" "}
                  <span className="font-semibold text-muted">
                    — {t.location}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Featured Success Stories */}
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-[20px] border-2 border-line bg-[#ECFCCB] p-6 shadow-[5px_5px_0_#16130f]">
              <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#059669]">
                <Music className="h-4 w-4" />
                <span>Success Story · Live Band Performer</span>
              </div>
              <h3 className="text-lg font-extrabold text-ink">
                Emma L. — London, UK
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/85">
                Joined Tuitioned as a complete beginner and mastered foundational
                beats within months — now drumming in a local band at live gigs.
              </p>
            </div>
            <div className="rounded-[20px] border-2 border-line bg-lav2 p-6 shadow-[5px_5px_0_#16130f]">
              <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue">
                <Trophy className="h-4 w-4" />
                <span>Success Story · Competition Winner</span>
              </div>
              <h3 className="text-lg font-extrabold text-ink">
                Carlos M. — Madrid, Spain
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/85">
                Enrolled in our advanced course to sharpen speed and technique —
                went on to win a national drumming competition with personalized
                tutor coaching.
              </p>
            </div>
          </div>

          {/* Tutors & Customer Service Hours Row */}
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-[18px] border-2 border-line bg-cream p-5 shadow-[4px_4px_0_#16130f]">
              <Award className="mb-2 h-5 w-5 text-blue" />
              <h3 className="text-base font-extrabold text-ink">
                Meet Our Music Tutors
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Diverse professional musicians and patient educators ready to
                guide your musical style.{" "}
                <Link href="/tutors" className="font-bold text-blue underline">
                  Browse Tutors →
                </Link>
              </p>
            </div>
            <div className="rounded-[18px] border-2 border-line bg-[#BAE6FD]/45 p-5 shadow-[4px_4px_0_#16130f]">
              <Headphones className="mb-2 h-5 w-5 text-ink" />
              <h3 className="text-base font-extrabold text-ink">
                Contact Us (Mon–Fri, 9 AM–5 PM)
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Reach us via email or phone — customer service replies within 24
                hours alongside social channels on Facebook, Instagram, and X.{" "}
                <Link
                  href="/contact-us"
                  className="font-bold text-blue underline"
                >
                  Contact Form →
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
              Answers for Aspiring Drummers
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Frequently Asked{" "}
              <span className="font-serif italic font-normal">Questions</span>
            </h2>
          </div>

          <div className="mt-9 space-y-3">
            {DRUM_FAQS.map((faq, index) => {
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

      {/* Enroll Today Closing CTA */}
      <section className="bg-graph-paper-blue py-16">
        <div className="mx-auto w-full max-w-[840px] px-5 text-center">
          <div className="rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
              <MessageCircle className="h-3.5 w-3.5 text-[#FF4422]" />
              Enroll Today · Start Your Free Trial
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Discover the{" "}
              <span className="font-serif italic font-normal text-blue">
                Rhythm Within You
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-[15px] text-muted">
              Sign up for a complimentary live Drums trial session with Tuitioned
              and experience tailored coaching from professional drummers.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3.5">
              <a
                href={TRIAL_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={btnCoral}
              >
                <span>Start Your Free Trial</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <Link href="/learn-drawing" className={btnLav}>
                Explore Drawing Course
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
                Live 1-on-1 online Drum tutoring covering beats, fills,
                flams/rolls, and stage readiness worldwide.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Music &amp; Creative</h4>
              <ul className="space-y-2 text-xs">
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
                    href="/learn-flute"
                    className="underline hover:text-white"
                  >
                    Flute Course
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
