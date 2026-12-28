"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  Briefcase,
  Calendar,
  Compass,
  CreditCard,
  FileText,
  Globe,
  GraduationCap,
  Headphones,
  HeartHandshake,
  Laptop,
  LineChart,
  MessageCircle,
  MousePointer2,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "es-gold",
    gridBg: "#FEF08A",
    pillText: "CEFR Beginner to Advanced",
    subText: "DELE · SIELE · CELU Certification Preparation",
    cursorText: "Official in 21 Countries",
    cursorBg: "#FF4422",
  },
  {
    id: "es-lav",
    gridBg: "#d9c9ff",
    pillText: "100+ Hrs Experienced Tutors",
    subText: "Native & fluent degree-qualified Spanish educators",
    cursorText: "Featured Tutor: Aatika Khan",
    cursorBg: "#1f4fff",
  },
  {
    id: "es-lime",
    gridBg: "#A3FF66",
    pillText: "Interactive Whiteboards",
    subText: "Recorded sessions, progress tracking & 24/7 support",
    cursorText: "Free Spanish Trial",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "MASTER SPANISH WITH TUITIONED",
  "CEFR ALIGNED: BEGINNER · INTERMEDIATE · ADVANCED",
  "DELE · SIELE · CELU EXAM PREPARATION",
  "PRIVATE 1-ON-1 ONLINE SPANISH SESSIONS",
  "QUALIFIED TUTORS WITH 100+ HOURS EXPERIENCE",
  "CLAIM YOUR FREE SPANISH TRIAL TODAY",
];

const ABOUT_PILLARS = [
  {
    title: "Our Journey",
    desc: "Tuitioned was born from a passion for languages and a vision to make language learning accessible to everyone — today proud to have helped thousands master Spanish worldwide.",
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
  {
    title: "Our Mission",
    desc: "Provide high-quality, engaging, and effective lessons that empower students with fluency and confidence — kept fun, interactive, and aligned to real personal goals.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    title: "Our Vision",
    desc: "A world where language barriers dissolve and students connect authentically with people and cultures across all 21 Spanish-speaking countries.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    title: "Our Success Stories",
    desc: "From acing Spanish proficiency exams to navigating international travel and closing business deals in Spanish — join Tuitioned and start your own success story!",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
] as const;

const WHY_LEARN_SPANISH = [
  {
    title: "Global Language",
    desc: "Spanish is the second most spoken language worldwide by native speakers and an official language across 21 countries — unlocking travel, business, and academic opportunities.",
    icon: Globe,
    bg: "bg-white",
    badge: "bg-[#BAE6FD]",
  },
  {
    title: "Career Opportunities",
    desc: "Bilingual proficiency across business, education, healthcare, and diplomacy delivers an unmistakable global career edge.",
    icon: Briefcase,
    bg: "bg-lav2",
    badge: "bg-lav",
  },
  {
    title: "Cultural Experience",
    desc: "Experience vibrant Spanish-speaking literature, cinema, music, and cuisine authentically across Latin America and Spain.",
    icon: BookOpen,
    bg: "bg-[#FFF4CC]",
    badge: "bg-gold",
  },
  {
    title: "Brain Health",
    desc: "Learning Spanish boosts memory, strengthens multitasking ability, and supports long-term cognitive resilience.",
    icon: Brain,
    bg: "bg-[#ECFCCB]",
    badge: "bg-[#A3FF66]",
  },
  {
    title: "Join the Community",
    desc: "Connect with a global network of Spanish speakers, forge lasting friendships, and see the world from fresh perspectives.",
    icon: Users,
    bg: "bg-[#FFEDD5]/60",
    badge: "bg-[#FEF08A]",
  },
] as const;

const CERTIFICATIONS = [
  {
    code: "DELE",
    name: "Diplomas of Spanish as a Foreign Language (DELE)",
    desc: "Official qualification certifying Spanish competence and mastery, granted by the Cervantes Institute on behalf of Spain’s Ministry of Education and Vocational Training.",
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
  {
    code: "SIELE",
    name: "International Service of Spanish Language Assessment (SIELE)",
    desc: "Certifies Spanish proficiency across four comprehensive tests: reading comprehension, listening comprehension, written expression & interaction, and spoken expression & interaction.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    code: "CELU",
    name: "Certificate of Spanish: Language and Use (CELU)",
    desc: "Certifies proficiency in Spanish as a second language, officially acknowledged by Argentina’s Ministry of Education and Ministry of Foreign Affairs.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
] as const;

const COURSE_LEVELS = [
  {
    id: "beginner",
    title: "Beginner Level",
    badge: "CEFR A1–A2 · Core Foundations",
    desc: "Designed for learners new to Spanish — covering the alphabet, essential vocabulary, common phrases, and simple grammar so you can introduce yourself, ask questions, and hold everyday conversations.",
    bg: "bg-[#ECFCCB]",
  },
  {
    id: "intermediate",
    title: "Intermediate Level",
    badge: "CEFR B1–B2 · Fluency Growth",
    desc: "For learners expanding their foundation — tackling richer grammar rules, broader vocabulary, listening comprehension, conversation on varied topics, reading texts, and short essays.",
    bg: "bg-lav2",
  },
  {
    id: "advanced",
    title: "Advanced Level",
    badge: "CEFR C1–C2 · Full Mastery",
    desc: "For proficient learners aiming for effortless fluency — mastering complex grammar, idiomatic expressions, cinema, literature, and current affairs to communicate confidently anywhere.",
    bg: "bg-[#FFF4CC]",
  },
] as const;

const WHY_CHOOSE_SPANISH = [
  {
    title: "Innovative Teaching Methodology",
    desc: "Interactive and immersive methods using diverse tools and curated activities to make Spanish enjoyable and effective.",
    icon: Sparkles,
  },
  {
    title: "Personalized Learning",
    desc: "Flexible lessons tailored to your individual pace, target CEFR level, travel plans, or workplace requirements.",
    icon: Compass,
  },
  {
    title: "Proven Success Rate",
    desc: "A strong track record of students achieving conversational ease, exam readiness, and business Spanish confidence.",
    icon: Award,
  },
  {
    title: "24/7 Support",
    desc: "Round-the-clock support team ready to assist with scheduling, study resources, or course queries anytime.",
    icon: Headphones,
  },
  {
    title: "Customized Spanish Learning Plan",
    desc: "A dedicated plan built to address individual challenges while inspiring lasting curiosity for Hispanic culture.",
    icon: FileText,
  },
  {
    title: "Qualified Spanish Tutors (100+ Hrs)",
    desc: "Academically qualified tutors with advanced degrees and over 100+ hours of Spanish tutoring experience.",
    icon: GraduationCap,
  },
  {
    title: "Private Online Spanish Sessions",
    desc: "Distraction-free 1-on-1 settings where you ask questions freely and receive immediate pronunciation feedback.",
    icon: ShieldCheck,
  },
  {
    title: "Advanced Interactive Tools",
    desc: "Digital whiteboards, screen sharing, and live chat turn complex grammar conjugations into hands-on practice.",
    icon: Laptop,
  },
  {
    title: "Comprehensive Progress Tracking",
    desc: "Regular progress updates highlighting strengths and growth milestones, with optional parent involvement.",
    icon: LineChart,
  },
  {
    title: "Inclusive & Nurturing Community",
    desc: "Learn inside a welcoming global environment where diversity is celebrated and every student feels supported.",
    icon: UserCheck,
  },
] as const;

const PRICING_OPTIONS = [
  {
    title: "Individual Courses",
    desc: "Enroll in Beginner, Intermediate, or Advanced courses individually — inclusive of all learning materials, live classes, and assessments.",
  },
  {
    title: "Course Bundles",
    desc: "Committed to full fluency? Bundle two or more CEFR levels together at a discounted package rate.",
  },
  {
    title: "Trial Lessons",
    desc: "Experience our teaching methodology and curriculum firsthand before committing — contact us for budget-friendly pricing.",
  },
  {
    title: "Discount Packages",
    desc: "Attractive discounts available for students, seniors over 60, and groups learning Spanish with friends or colleagues.",
  },
  {
    title: "Payment Methods",
    desc: "Secure, hassle-free payments accepting credit/debit cards, bank transfers, and digital wallets.",
  },
] as const;

const SPANISH_FAQS = [
  {
    q: "Q1: What is the duration of each level in the Spanish language program at Tuitioned?",
    a: "The duration of each level can vary depending on the learner’s pace. However, on average, each level takes about 3 months to complete.",
  },
  {
    q: "Q2: Can I switch levels in the middle of the course at Tuitioned?",
    a: "Yes, you can switch levels in the middle of the course. However, we recommend completing a level before moving on to the next for a comprehensive learning experience.",
  },
  {
    q: "Q3: What if I miss a class at Tuitioned?",
    a: "All our classes are recorded and can be accessed at any time for your convenience.",
  },
  {
    q: "Q4: How often are the classes held at Tuitioned?",
    a: "The frequency of the classes can be customized according to your convenience. You can choose to have classes every day, every alternate day, or even just on weekends.",
  },
  {
    q: "Q5: What if I have doubts or questions outside of class hours at Tuitioned?",
    a: "Our tutors and support team are available round the clock to assist you with any doubts or questions you may have.",
  },
  {
    q: "Q6: What if I’m not satisfied with the Spanish course at Tuitioned?",
    a: "We strive to provide the best learning experience. However, if you’re not satisfied, we offer a money-back guarantee within the first week of the course.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function SpanishLanguagePageClient() {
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
              href="/online-language-tutors"
              className="underline hover:text-white"
            >
              Language Courses
            </Link>
            <span>»</span>
            <span className="text-[#FEF08A]">Spanish</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>Enjoy a free trial on an exclusive Spanish course</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[50px]">
                Master{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Spanish
                </span>{" "}
                with Tuitioned: Your Passport to Global Opportunities!
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Welcome to Tuitioned, your premier destination for mastering the
                Spanish language online! Achieve conversational fluency, explore
                Hispanic culture across 21 countries, and prepare for DELE,
                SIELE, and CELU certifications.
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
                <a href="#spanish-levels" className={btnLav}>
                  Explore CEFR Levels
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
                    src="/illustrations/spanish-language.svg"
                    alt="Online Spanish Language Tutoring at Tuitioned"
                    className="block h-full w-full object-cover"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Learn Spanish With Tuitioned
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <p className="text-xs leading-relaxed text-muted">
                    Your journey to Spanish fluency starts here — personalized
                    1-on-1 instruction for every goal!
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

      {/* About Tuitioned */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                About Tuitioned
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                Who We Are &amp; Our{" "}
                <span className="font-serif italic font-normal text-blue">
                  Spanish Program
                </span>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-muted lg:col-span-5">
              A leading online tutoring platform dedicated to bridging language
              barriers and opening global opportunities through live 1-on-1
              Spanish instruction.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_PILLARS.map((item) => (
              <div
                key={item.title}
                className={`rounded-[18px] border-2 border-line ${item.bg} p-5 shadow-[5px_5px_0_#16130f]`}
              >
                <span
                  className={`inline-block rounded-full border border-line ${item.pill} px-2.5 py-0.5 text-xs font-extrabold text-ink`}
                >
                  {item.title}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-ink/85">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Learn Spanish */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[740px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Benefits Beyond Fluency
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Why Learn Spanish from{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Tuitioned?
              </span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_LEARN_SPANISH.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`rounded-[18px] border-2 border-line ${item.bg} p-5 shadow-[4px_4px_0_#16130f]`}
                >
                  <div
                    className={`mb-3 grid h-10 w-10 place-items-center rounded-xl border border-line ${item.badge}`}
                  >
                    <Icon className="h-5 w-5 text-ink" />
                  </div>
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

      {/* Program Overview & CEFR Levels */}
      <section
        id="spanish-levels"
        className="border-b-2 border-line bg-white py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-[720px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                CEFR-Aligned Curriculum
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                Our Spanish Program &amp;{" "}
                <span className="font-serif italic font-normal text-blue">
                  Course Levels
                </span>
              </h2>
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

          {/* 3 Interactive Levels */}
          <div className="mb-6 flex flex-wrap gap-2">
            {COURSE_LEVELS.map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                onClick={() => setActiveLevel(lvl.id)}
                className={`cursor-pointer rounded-full border-2 border-line px-4 py-1.5 text-xs font-extrabold transition ${
                  activeLevel === lvl.id
                    ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                    : "bg-cream text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                }`}
              >
                {lvl.title}
              </button>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {COURSE_LEVELS.map((lvl) => {
              const isSelected = activeLevel === lvl.id;
              return (
                <div
                  key={lvl.id}
                  onClick={() => setActiveLevel(lvl.id)}
                  className={`cursor-pointer rounded-[20px] border-2 border-line ${lvl.bg} p-6 transition ${
                    isSelected
                      ? "-translate-y-0.5 shadow-[7px_7px_0_#16130f]"
                      : "opacity-85 shadow-[4px_4px_0_#16130f]"
                  }`}
                >
                  <span className="inline-block rounded-full border border-line bg-white px-3 py-0.5 text-[11px] font-extrabold text-ink">
                    {lvl.badge}
                  </span>
                  <h3 className="mt-3 text-xl font-extrabold text-ink">
                    {lvl.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/85">
                    {lvl.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border-2 border-line bg-cream p-4">
              <div className="text-sm font-extrabold text-ink">
                Teaching Methodology
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Student-centered, interactive lessons blending direct
                instruction, collaboration, and immersive communication.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-line bg-cream p-4">
              <div className="text-sm font-extrabold text-ink">
                Learning Materials
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Carefully selected, regularly updated textbooks, audiovisual
                guides, and online exercises.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-line bg-cream p-4">
              <div className="text-sm font-extrabold text-ink">
                Assessment &amp; Feedback
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Regular assessments with constructive tutor feedback and
                personalized strategies for faster fluency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Exams (DELE, SIELE, CELU) */}
      <section className="border-b-2 border-line bg-lav2/65 py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[740px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Government-Accredited Certifications
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Certifications and{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Exams
              </span>
            </h2>
            <p className="mt-2.5 text-[15px] text-muted">
              Aligned with globally recognized Spanish certification syllabi
              complete with mock drills and exam coaching:
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.code}
                className={`rounded-[18px] border-2 border-line ${cert.bg} p-6 shadow-[5px_5px_0_#16130f]`}
              >
                <span
                  className={`inline-block rounded-full border border-line ${cert.pill} px-3 py-0.5 text-xs font-extrabold text-ink`}
                >
                  {cert.code}
                </span>
                <h3 className="mt-3 text-lg font-extrabold text-ink">
                  {cert.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {cert.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tutors, Testimonials, Success Stories & 10 Why Choose Us */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-12 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[22px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[6px_6px_0_#16130f] lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-blue" />
                Our Spanish Team
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Qualified &amp; Native-Fluent Spanish Tutors
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Degree-qualified educators in Spanish language &amp; literature
                combining student-centered activities, real-world scenarios, and
                tailored feedback.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  href="/tutors/aatika-khan"
                  className="inline-flex items-center gap-1.5 rounded-[10px] border-2 border-line bg-white px-3.5 py-2 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f] hover:bg-cream"
                >
                  <span>Profile: Aatika Khan (C1)</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link href="/tutors" className={`${btnLav} text-xs`}>
                  All Tutors
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-[20px] border-2 border-line bg-cream p-5 shadow-[5px_5px_0_#16130f]">
                <span className="inline-block rounded-full border border-line bg-[#BAE6FD] px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
                  Student · Maria
                </span>
                <p className="mt-3 text-sm leading-relaxed text-ink/90">
                  “The tutors are patient, knowledgeable, and make learning fun.
                  The lessons are well-structured and the learning materials are
                  very helpful.”
                </p>
                <div className="mt-3 text-xs font-extrabold text-ink">
                  Success Story · Laura: Built travel fluency ahead of her trip
                  around Spain.
                </div>
              </div>
              <div className="rounded-[20px] border-2 border-line bg-lav2 p-5 shadow-[5px_5px_0_#16130f]">
                <span className="inline-block rounded-full border border-line bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
                  Business · John
                </span>
                <p className="mt-3 text-sm leading-relaxed text-ink/90">
                  “My Spanish has improved significantly, and I feel far more
                  confident interacting with my Spanish-speaking clients.”
                </p>
                <div className="mt-3 text-xs font-extrabold text-ink">
                  Success Story · David: Mastered business vocabulary to seal
                  client deals.
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8 max-w-[780px]">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Why Choose Tuitioned?{" "}
              <span className="font-serif italic font-normal text-blue">
                Experience the Art of Learning Spanish!
              </span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_CHOOSE_SPANISH.map((item) => {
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

      {/* Pricing & Start Steps */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[720px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Flexible Plans &amp; Packages
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Pricing and{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Packages
              </span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PRICING_OPTIONS.map((pkg) => (
              <div
                key={pkg.title}
                className="rounded-[18px] border-2 border-line bg-white p-5 shadow-[4px_4px_0_#16130f]"
              >
                <CreditCard className="mb-2.5 h-5 w-5 text-blue" />
                <h3 className="text-base font-extrabold text-ink">
                  {pkg.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {pkg.desc}
                </p>
              </div>
            ))}
          </div>

          {/* 3 Steps */}
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                step: "Step 01",
                title: "Download the Syllabus",
                desc: "Review our structured CEFR curriculum across reading, writing, listening, and speaking.",
                icon: FileText,
                bg: "bg-white",
              },
              {
                step: "Step 02",
                title: "Book a Free Trial",
                desc: "Meet a Spanish tutor live and explore our interactive whiteboard classroom firsthand.",
                icon: Calendar,
                bg: "bg-lav2",
              },
              {
                step: "Step 03",
                title: "Join Us Now",
                desc: "Start learning Spanish for school, college, travel, or business at your ideal weekly schedule.",
                icon: HeartHandshake,
                bg: "bg-[#FFF4CC]",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className={`rounded-[18px] border-2 border-line ${item.bg} p-5 shadow-[5px_5px_0_#16130f]`}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="rounded-full border border-line bg-white px-2.5 py-0.5 text-xs font-extrabold text-ink">
                      {item.step}
                    </span>
                    <Icon className="h-4 w-4 text-ink" />
                  </div>
                  <h3 className="text-lg font-extrabold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[820px] px-5">
          <div className="text-center">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Simplifying Your Spanish Learning Journey
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              FAQs at{" "}
              <span className="font-serif italic font-normal">Tuitioned</span>
            </h2>
          </div>

          <div className="mt-9 space-y-3">
            {SPANISH_FAQS.map((faq, index) => {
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
              Money-Back Guarantee First Week
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Start Your{" "}
              <span className="font-serif italic font-normal text-blue">
                Spanish Fluency
              </span>{" "}
              Journey Today
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-[15px] text-muted">
              Whether you’re a beginner learning the basics, preparing for DELE,
              SIELE, or CELU, or speaking Spanish with international clients —
              book your free trial today.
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
              <Link href="/contact-us" className={btnLav}>
                Contact Support Team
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
                CEFR-aligned online Spanish tutoring and DELE, SIELE, &amp; CELU
                exam readiness across 10+ countries.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Languages</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/online-language-tutors/spanish"
                    className="underline hover:text-white"
                  >
                    Learn Spanish
                  </Link>
                </li>
                <li>
                  <Link
                    href="/tutors/aatika-khan"
                    className="underline hover:text-white"
                  >
                    Aatika Khan (Spanish C1)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-language-tutors/french"
                    className="underline hover:text-white"
                  >
                    Learn French
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-language-tutors/german"
                    className="underline hover:text-white"
                  >
                    Learn German
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-language-tutors"
                    className="underline hover:text-white"
                  >
                    All Language Courses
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
            <div className="text-xs text-[#8f9a93]">
              © 2026 Tuitioned. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
