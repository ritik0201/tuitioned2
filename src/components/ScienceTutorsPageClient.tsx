"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  MousePointer2,
  Atom,
  FlaskConical,
  Dna,
  Microscope,
  GraduationCap,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "sci-lime",
    gridBg: "#A3FF66",
    pillText: "1-on-1 K-12 Science",
    subText: "Physics · Chemistry · Biology",
    cursorText: "Elite STEM Educators",
    cursorBg: "#FF4422",
  },
  {
    id: "sci-pink",
    gridBg: "#FBCFE8",
    pillText: "Middle & High School",
    subText: "From Earth Science to High School Chemistry",
    cursorText: "US Students · Live 1:1",
    cursorBg: "#1f4fff",
  },
  {
    id: "sci-sky",
    gridBg: "#BAE6FD",
    pillText: "Free Demo Class",
    subText: "Affordable online science tutoring",
    cursorText: "Custom Subject Requests",
    cursorBg: "#7c3aed",
  },
] as const;

const MARQUEE_ITEMS = [
  "ONLINE SCIENCE TUTORING",
  "1-ON-1 K-12 SUPPORT",
  "PHYSICS",
  "CHEMISTRY",
  "BIOLOGY",
  "MIDDLE SCHOOL EARTH SCIENCE",
  "HIGH SCHOOL CHEMISTRY",
  "AFFORDABLE FOR US STUDENTS",
  "FREE DEMO CLASS",
];

const SUBJECT_TABS = [
  { id: "all", label: "All Science Subjects" },
  { id: "physics", label: "Physics" },
  { id: "chemistry", label: "Chemistry" },
  { id: "biology", label: "Biology" },
] as const;

type SubjectTab = (typeof SUBJECT_TABS)[number]["id"];

const SCIENCE_SUBJECTS = [
  {
    id: "physics",
    title: "Physics",
    desc: "Unlock the mysteries of the universe with our engaging Physics course.",
    ctaLabel: "Explore Physics Program",
    href: "/k-12-tutoring/science/physics",
    icon: Atom,
    badge: "Mechanics · Optics · Energy",
    bg: "bg-[#BAE6FD]/50",
    pill: "#BAE6FD",
  },
  {
    id: "chemistry",
    title: "Chemistry",
    desc: "Dive into the fascinating world of atoms and molecules with Chemistry.",
    ctaLabel: "Explore Chemistry Program",
    href: "/k-12-tutoring/science/chemistry",
    icon: FlaskConical,
    badge: "Atoms · Molecules · Reactions",
    bg: "bg-[#A3FF66]/45",
    pill: "#A3FF66",
  },
  {
    id: "biology",
    title: "Biology",
    desc: "Explore the wonders of life with our captivating Biology course.",
    ctaLabel: "Explore Biology Program",
    href: "/k-12-tutoring/science/biology",
    icon: Dna,
    badge: "Cells · Genetics · Ecology",
    bg: "bg-[#FBCFE8]/55",
    pill: "#FBCFE8",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function ScienceTutorsPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<SubjectTab>("all");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  const scene = HERO_SCENES[sceneIdx];
  const visibleSubjects =
    activeTab === "all"
      ? SCIENCE_SUBJECTS
      : SCIENCE_SUBJECTS.filter((s) => s.id === activeTab);

  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
      {/* Shared Sticky Navbar */}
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
            <a
              href="https://tuition-ed.com/k-12-tutoring/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white"
            >
              K-12 Tutoring
            </a>
            <span>»</span>
            <span className="text-lav">Online Science Tutoring</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="inline-flex items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]"
              >
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  ONLINE SCIENCE TUTORING
                </span>
                <span>1-on-1 Support for US K-12 Students</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="mt-4 mb-5 text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[52px]"
              >
                Expert Online Science Tutors for{" "}
                <span className="font-serif italic font-normal text-lav">
                  K-12 Students
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="mb-7 max-w-[640px] text-[16px] leading-relaxed text-[#c9d1cb]"
              >
                Tuitioned provides affordable online science tutoring for US
                students. Whether your child needs help with middle school earth
                science or high school chemistry, our elite educators offer
                1-on-1 support.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18 }}
                className="flex flex-wrap gap-3.5"
              >
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Book Your Demo Class</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a className={btnLav} href="#science-subjects">
                  Explore Science Subjects
                </a>
              </motion.div>
            </div>

            {/* Right Cycling Pixel-Grid Science Showcase */}
            <aside className="relative lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={scene.id}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 -z-0 rounded-3xl border-2 border-white/20"
                  style={{
                    backgroundColor: scene.gridBg,
                    backgroundImage:
                      "linear-gradient(to right, rgba(22,19,15,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,19,15,0.14) 1px, transparent 1px)",
                    backgroundSize: "18px 18px",
                  }}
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
                <div className="relative flex h-48 items-center justify-center border-b-2 border-line bg-white p-4">
                  <img
                    src="/illustrations/chemistry-lab-animate.svg"
                    alt="Online Science Tutoring Lab at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Online Science Tutoring
                  </div>
                  <h2 className="mb-4 text-xl font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <div className="mb-4 flex items-center gap-2">
                    <div className="flex -space-x-2">
                      <img
                        src="/tutors/amrit-tutor.webp"
                        alt="Amrit"
                        className="h-9 w-9 rounded-full border-2 border-line object-cover"
                      />
                      <img
                        src="/tutors/Rakshit-tutor.webp"
                        alt="Rakshit"
                        className="h-9 w-9 rounded-full border-2 border-line object-cover"
                      />
                      <img
                        src="/tutors/Dr-ALka-mishra.webp"
                        alt="Alka Mishra"
                        className="h-9 w-9 rounded-full border-2 border-line object-cover"
                      />
                    </div>
                    <span className="text-xs font-bold text-muted">
                      Elite STEM Educators · 1-on-1 Live
                    </span>
                  </div>
                  <div className="rounded-xl border-[1.5px] border-line bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink">
                    Middle School Earth Science to High School ·{" "}
                    <b>US Curriculum</b>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </header>

      {/* Infinite Marquee */}
      <div className="overflow-hidden border-y-2 border-line bg-white py-5">
        <div className="mx-auto mb-3 max-w-[1120px] px-5 text-center text-xs font-extrabold uppercase tracking-widest text-muted">
          Affordable Online Science Tutoring for US K-12 Students
        </div>
        <div className="relative flex overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
            className="flex w-max shrink-0 items-center gap-8 pr-8"
          >
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex shrink-0 items-center gap-2.5 text-sm font-bold tracking-tight text-ink/75"
              >
                <span className="h-2 w-2 rounded-full bg-[#FF4422]" />
                <span>{item}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Science Subjects */}
      <section id="science-subjects" className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Online Science Tutoring
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
                Science{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Subjects
                </span>
              </h2>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full border-2 border-line bg-white p-1.5 shadow-[4px_4px_0_#16130f]"
              role="tablist"
              aria-label="Science Subjects"
            >
              {SUBJECT_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition sm:text-sm ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="scienceSubjectPill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full border-[1.5px] border-line bg-[#A3FF66]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className={`grid grid-cols-1 gap-6 ${
                visibleSubjects.length === 1
                  ? "max-w-[520px]"
                  : "md:grid-cols-3"
              }`}
            >
              {visibleSubjects.map((subject, idx) => {
                const Icon = subject.icon;
                return (
                  <motion.div
                    key={subject.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    whileHover={{ y: -4 }}
                    className={`flex flex-col justify-between rounded-[22px] border-2 border-line p-6 shadow-[6px_6px_0_#16130f] transition-shadow hover:shadow-[9px_9px_0_#16130f] ${subject.bg}`}
                  >
                    <div>
                      <div className="mb-4 flex items-center justify-between gap-2">
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line px-3 py-1 text-xs font-extrabold text-ink"
                          style={{ backgroundColor: subject.pill }}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {subject.badge}
                        </span>
                      </div>

                      <h3 className="mb-3 text-2xl font-bold">
                        {subject.href.startsWith("/") ? (
                          <Link
                            href={subject.href}
                            className="underline decoration-2 underline-offset-4 hover:text-blue"
                          >
                            {subject.title}
                          </Link>
                        ) : (
                          <a
                            href={subject.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-2 underline-offset-4 hover:text-blue"
                          >
                            {subject.title}
                          </a>
                        )}
                      </h3>

                      <p className="mb-6 text-[15.5px] leading-relaxed text-ink/90">
                        {subject.desc}
                      </p>
                    </div>

                    {subject.href.startsWith("/") ? (
                      <Link
                        href={subject.href}
                        className={`${btnLav} w-full bg-white`}
                      >
                        <span>{subject.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    ) : (
                      <a
                        href={subject.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${btnLav} w-full bg-white`}
                      >
                        <span>{subject.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f] sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-line bg-[#FEF08A]">
                <Microscope className="h-5 w-5 text-ink" />
              </div>
              <p className="text-[15.5px] font-semibold text-ink">
                Need personalized 1-on-1 support in Physics, Chemistry, Biology,
                or middle school earth science?
              </p>
            </div>
            <a
              className={`${btnCoral} shrink-0`}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Book Your Demo Class</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* Blue Graph-Paper Request a Course / Custom Science Subject CTA */}
      <section
        id="demo"
        className="bg-graph-paper-blue relative overflow-hidden border-t-2 border-line py-20 sm:py-24"
      >
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, 4, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-10 hidden h-48 w-48 rounded-full border-2 border-line bg-[#FF4422] opacity-90 shadow-[6px_6px_0_#16130f] md:block"
        />
        <motion.div
          animate={{ y: [0, 10, 0], rotate: [0, -4, 0] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -bottom-10 hidden h-48 w-56 rounded-2xl border-2 border-line bg-[#A3FF66] opacity-95 shadow-[6px_6px_0_#16130f] md:block"
        />

        <div className="relative z-10 mx-auto w-full max-w-[860px] px-5">
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-[22px] border-2 border-line bg-white shadow-[10px_10px_0_#16130f]"
          >
            <div className="flex items-center justify-between border-b-2 border-line bg-cream px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full border border-line bg-[#FF4422]" />
                <span className="h-3 w-3 rounded-full border border-line bg-[#FEF08A]" />
                <span className="h-3 w-3 rounded-full border border-line bg-[#A3FF66]" />
              </div>
              <div className="rounded-md border border-line bg-white px-3 py-0.5 text-[11px] font-bold text-ink">
                Request Your Science Subject
              </div>
              <span className="hidden rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[10px] font-extrabold sm:inline-block">
                1-on-1 Live
              </span>
            </div>

            <div className="relative px-6 py-10 text-center sm:px-12 sm:py-12">
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-[#FF4422]" />
                <a
                  href="https://new.tuition-ed.com/get-a-free-trial?category_name=science"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2"
                >
                  Let us know your subject
                </a>
              </span>

              <h2 className="mx-auto max-w-[700px] text-2xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl">
                Want a Tutor for{" "}
                <span className="inline-block bg-[#FF4422] px-2.5 py-0.5 text-white">
                  Other Subjects
                </span>{" "}
                Not Mentioned Here
              </h2>

              <p className="mx-auto mt-4 max-w-[600px] text-[16px] font-medium leading-relaxed text-muted">
                Expand your knowledge. Request your subject tutor and start
                learning!
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial?category_name=science"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Request a Course</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  className={btnLav}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book Your Demo Class
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Dark #111111 Footer */}
      <footer className="bg-[#111111] pb-10 text-sm text-[#aeb8b1]">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="grid grid-cols-1 gap-8 border-t border-[#2a332e] py-10 sm:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <h4 className="mb-3 font-bold text-white">Tuitioned</h4>
              <p className="mb-4 leading-relaxed">
                We provide one of the best one-to-one online tuition services
                from India for maths, english, science, including all K-12
                subjects with coding, and foreign languages. Our Indian tutors
                offer private tuitions in, USA, UK, Canada, Australia, and UAE.
              </p>
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-lav" />
                  <span>+91 9211493190 · +91 8882760684</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-lav" />
                  <a
                    href="mailto:contact@tuition-ed.com"
                    className="underline hover:text-white"
                  >
                    contact@tuition-ed.com
                  </a>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lav" />
                  <span>
                    India office: Sec-5, Dwarka, New Delhi, 110045 · US office:
                    1178 Broadway, 3rd Floor #3154 New York, NY, United States,
                    10001
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="mb-3 font-bold text-white">
                Online Tutoring Subjects
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/math" className="underline hover:text-white">
                    Online Math Tutors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/math/algebra"
                    className="underline hover:text-white"
                  >
                    Online Algebra Tutors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/math/algebra-1"
                    className="underline hover:text-white"
                  >
                    Online Algebra 1 Tutors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/math/algebra-2"
                    className="underline hover:text-white"
                  >
                    Online Algebra 2 Tutors
                  </Link>
                </li>
                <li>
                  <Link href="/science" className="underline hover:text-white">
                    Online Science Tutors
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 font-bold text-white">
                International Tutors
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/online-tutors-from-india-to-usa"
                    className="underline hover:text-white"
                  >
                    Tutors From India To USA
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-tutors-from-india-to-uk"
                    className="underline hover:text-white"
                  >
                    Tutors From India To UK
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-math-tutors-from-india-to-uae"
                    className="underline hover:text-white"
                  >
                    Indian Math Tutors UAE
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-tutors-from-india-to-australia"
                    className="underline hover:text-white"
                  >
                    Indian Tutors in Australia
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 font-bold text-white">Useful &amp; Legal</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a
                    href="https://tuition-ed.com/tutors/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline"
                  >
                    Our Tutors
                  </a>
                </li>
                <li>
                  <a
                    href="https://tuition-ed.com/us-curriculum/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline"
                  >
                    US Curriculum
                  </a>
                </li>
                <li>
                  <a
                    href="https://tuition-ed.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="https://tuition-ed.com/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline"
                  >
                    Terms Of Service
                  </a>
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
            <div className="text-xs text-[#8f9a93]">
              Copyright © 2026 Tuitioned. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
