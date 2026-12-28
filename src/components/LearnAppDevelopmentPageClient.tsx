"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Gamepad2,
  GraduationCap,
  Laptop,
  MessageCircle,
  MousePointer2,
  Rocket,
  Smartphone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "app-lime",
    gridBg: "#A3FF66",
    pillText: "Web & Mobile App Dev",
    subText: "iOS · Android · Cross-Platform · Full-Stack Web Apps",
    cursorText: "Free App Dev Trial",
    cursorBg: "#FF4422",
  },
  {
    id: "app-blue",
    gridBg: "#BAE6FD",
    pillText: "5 High-Demand Career Roles",
    subText: "Front-End · Back-End · Web Apps · Mobile Apps · UI Design",
    cursorText: "1-on-1 Live Mentors",
    cursorBg: "#1f4fff",
  },
  {
    id: "app-gold",
    gridBg: "#FEF08A",
    pillText: "Freelance, Startups & Games",
    subText: "Build products, launch mobile games or freelance globally",
    cursorText: "Portfolio Projects",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "LEARN APP DEVELOPMENT WITH TUITIONED",
  "MOBILE APPS · WEB APPS · UI DESIGN · GAME DEV",
  "IOS & ANDROID CROSS-PLATFORM DEVELOPMENT",
  "ENTREPRENEURSHIP & FREELANCING FLEXIBILITY",
  "LIVE 1-ON-1 MENTORSHIP FOR BEGINNERS & BUILDERS",
  "CLAIM YOUR FREE APP DEVELOPMENT TRIAL",
];

const DEVELOPER_ROLES = [
  {
    title: "Front-End Developers",
    desc: "Focus on user interface and experience, ensuring apps and websites stay visually polished and intuitive to navigate.",
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
  {
    title: "Back-End Developers",
    desc: "Manage server-side operations, APIs, and databases to keep app logic running smoothly behind the scenes.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    title: "Web Application Developers",
    desc: "Specialize in engineering rich browser-based web applications used cleanly across desktop and mobile devices.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    title: "Mobile App Developers",
    desc: "Build native or cross-platform applications targeting iOS, Android, and modern mobile operating systems.",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
  {
    title: "UI Designers",
    desc: "Craft screen layouts, typography, visual hierarchy, and interaction flows that elevate user engagement.",
    bg: "bg-[#FBCFE8]/45",
    pill: "bg-[#FBCFE8]",
  },
] as const;

const ADVANTAGE_CARDS = [
  {
    num: "02",
    title: "Entrepreneurial Potential",
    desc: "Turn creative startup ideas into working software products. Whether launching your own mobile app or joining as a technical co-founder, app building empowers both creative and financial freedom.",
    highlight: "Launch Products or Co-Found Tech Startups",
    icon: Rocket,
    bg: "bg-white",
    badge: "bg-[#FEF08A]",
  },
  {
    num: "03",
    title: "Game Development",
    desc: "Tap into booming mobile gaming alongside titles topping 500M+ global downloads (Subway Surfers, Candy Crush, Dr. Driving) — combining coding with art, storytelling, and interactive mechanics.",
    highlight: "India: ₹2L–₹19L/yr · US: Up to $85,000/yr + Royalties",
    icon: Gamepad2,
    bg: "bg-lav2",
    badge: "bg-lav",
  },
  {
    num: "04",
    title: "Increased Demand for Mobile App Dev",
    desc: "Across banking, e-commerce, entertainment, and education, businesses continuously ship mobile experiences — fueling rapid growth and high demand for skilled app engineers.",
    highlight: "India avg: ₹4.87L · US: $47,000–$106,980/yr",
    icon: TrendingUp,
    bg: "bg-[#FFF4CC]",
    badge: "bg-gold",
  },
  {
    num: "05",
    title: "Teaching and Sharing Knowledge",
    desc: "Experienced app builders also earn additional income mentoring learners part-time or hosting weekend workshops, sharing practical software engineering know-how with new coders.",
    highlight: "Part-time workshops: ₹2,000/hr to several lakhs/yr",
    icon: GraduationCap,
    bg: "bg-[#ECFCCB]",
    badge: "bg-[#A3FF66]",
  },
  {
    num: "06",
    title: "Freelancing Flexibility",
    desc: "Control your own workload, schedule, and client mix anywhere with an internet connection — taking hourly freelance engagements or higher-value fixed-price custom builds.",
    highlight: "Freelance rates: $10–$50/hr or fixed-price contracts",
    icon: Laptop,
    bg: "bg-white",
    badge: "bg-[#BAE6FD]",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function LearnAppDevelopmentPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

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
              href="/online-coding-tutors"
              className="underline hover:text-white"
            >
              Coding Courses
            </Link>
            <span>»</span>
            <span className="text-[#FEF08A]">App Development</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>
                  Enjoy a free trial on an exclusive App Development course
                </span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[48px]">
                Explore the Advantages of an{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  App Development
                </span>{" "}
                Course
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Whether you’re passionate about technology, building startup
                ideas, switching careers, or freelancing remotely — learning web
                and mobile app development opens high-growth roles across major
                tech companies, gaming studios, and digital businesses.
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
                <a href="#top-benefits" className={btnLav}>
                  Explore Career Benefits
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
                    src="/enrichment/coding.svg"
                    alt="Online App Development Course at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Learn App Development With Tuitioned
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <div className="flex flex-wrap gap-2 text-xs font-bold">
                    <Link
                      href="/online-coding-tutors/web-development"
                      className="rounded-full border border-line bg-lav2 px-3 py-1 text-ink hover:bg-lav"
                    >
                      Web Dev Track →
                    </Link>
                    <Link
                      href="/online-coding-tutors/javascript"
                      className="rounded-full border border-line bg-white px-3 py-1 text-ink hover:bg-cream"
                    >
                      JavaScript →
                    </Link>
                  </div>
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

      {/* 1. Diverse Job Opportunities + Developer Roles */}
      <section
        id="top-benefits"
        className="border-b-2 border-line bg-white py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-[740px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Top Career &amp; Creative Benefits
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[42px]">
                1. Diverse{" "}
                <span className="font-serif italic font-normal text-blue">
                  Job Opportunities
                </span>
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
                With booming demand for web and mobile products, completing an
                app building course prepares you across five high-impact roles —
                with web developers in India earning ₹3.8 lakh to ₹16 lakh/yr
                and US mobile app developers averaging $88,488/yr.
              </p>
            </div>
            <a
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
              className={btnCoral}
            >
              <span>Claim Your Free Trial</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {DEVELOPER_ROLES.map((role) => (
              <div
                key={role.title}
                className={`rounded-[18px] border-2 border-line ${role.bg} p-5 shadow-[4px_4px_0_#16130f]`}
              >
                <span
                  className={`inline-block rounded-full border border-line ${role.pill} px-2.5 py-0.5 text-[11px] font-extrabold text-ink`}
                >
                  Career Role
                </span>
                <h3 className="mt-3 text-base font-extrabold text-ink">
                  {role.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {role.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits 2 to 6 */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[740px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              More Reasons to Start Building Apps
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Entrepreneurship, Games, Demand &amp;{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Freelancing Freedom
              </span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {ADVANTAGE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.num}
                  className={`flex flex-col justify-between rounded-[20px] border-2 border-line ${card.bg} p-6 shadow-[5px_5px_0_#16130f]`}
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full border border-line ${card.badge} px-3 py-0.5 text-xs font-extrabold text-ink`}
                      >
                        Advantage {card.num}
                      </span>
                      <div className="grid h-10 w-10 place-items-center rounded-xl border-2 border-line bg-white shadow-[2px_2px_0_#16130f]">
                        <Icon className="h-5 w-5 text-ink" />
                      </div>
                    </div>
                    <h3 className="text-xl font-extrabold text-ink">
                      {card.num.replace(/^0/, "")}. {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {card.desc}
                    </p>
                  </div>

                  <div className="mt-5 rounded-xl border border-line bg-white/90 px-3.5 py-2 text-xs font-extrabold text-ink">
                    <Briefcase className="mr-1.5 inline h-3.5 w-3.5 text-blue" />
                    {card.highlight}
                  </div>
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
              Web Apps · Mobile Apps · Game Dev · UI Design
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Bring Your{" "}
              <span className="font-serif italic font-normal text-blue">
                App Ideas
              </span>{" "}
              to Life
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-[15px] text-muted">
              Claim your free 1-on-1 trial session with Tuitioned’s coding
              mentors and start building your first real application today.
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
              <Link href="/online-coding-tutors" className={btnLav}>
                All Coding Courses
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
                Live 1-on-1 web and mobile app development mentoring for future
                engineers, founders, and freelancers.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Coding Tracks</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/learn-app-development"
                    className="underline hover:text-white"
                  >
                    App Development
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-coding-tutors/web-development"
                    className="underline hover:text-white"
                  >
                    Web Development
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-coding-tutors/javascript"
                    className="underline hover:text-white"
                  >
                    JavaScript Course
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-coding-tutors/python-basic"
                    className="underline hover:text-white"
                  >
                    Python Basics
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-coding-tutors/html"
                    className="underline hover:text-white"
                  >
                    HTML 5 &amp; CSS
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Explore</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/online-coding-tutors"
                    className="underline hover:text-white"
                  >
                    All Coding Courses
                  </Link>
                </li>
                <li>
                  <Link href="/tutors" className="underline hover:text-white">
                    Our Tutors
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
              <Smartphone className="h-3.5 w-3.5" />
              <span>© 2026 Tuitioned. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
