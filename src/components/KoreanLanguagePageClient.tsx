"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  Compass,
  CreditCard,
  FileText,
  Globe,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Laptop,
  MessageCircle,
  MousePointer2,
  Plane,
  Sparkles,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "kr-lime",
    gridBg: "#A3FF66",
    pillText: "Hangul to Advanced Korean",
    subText: "TOPIK · KLPT · KSLAT · KAT Exam Preparation",
    cursorText: "Free Korean Trial",
    cursorBg: "#FF4422",
  },
  {
    id: "kr-gold",
    gridBg: "#FEF08A",
    pillText: "Beginner to Top Proficiency",
    subText: "Reading, Writing, Listening & Live Conversational Speaking",
    cursorText: "NIIED TOPIK Aligned",
    cursorBg: "#1f4fff",
  },
  {
    id: "kr-lav",
    gridBg: "#d9c9ff",
    pillText: "Interactive 1-on-1 Coaching",
    subText: "Culture, K-Media immersion & university readiness",
    cursorText: "Scholarships Available",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "LEARN KOREAN WITH TUITIONED",
  "HANGUL BASICS TO ADVANCED FLUENCY",
  "TOPIK · KLPT · KSLAT · KAT EXAM PREP",
  "NATIVE & FLUENT DEGREE-QUALIFIED TUTORS",
  "PERSONALIZED 1-ON-1 KOREAN LESSONS",
  "CLAIM YOUR FREE KOREAN TRIAL CLASS",
];

const ABOUT_PILLARS = [
  {
    title: "Our Story",
    desc: "Born out of a passion for languages and commitment to education, Tuitioned connects dedicated Korean tutors with eager students globally, transcending geographical boundaries.",
    bg: "bg-white",
    pill: "bg-[#A3FF66]",
  },
  {
    title: "Our Mission",
    desc: "Empower learners to achieve Korean fluency for personal enrichment, career advancement, or academic goals through personalized, interactive, and enjoyable instruction.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    title: "Our Vision",
    desc: "A world where language barriers dissolve and everyone has the chance to explore Korean culture, new perspectives, and international opportunities.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    title: "Success Stories",
    desc: "From mastering Hangul from day one to acing Korean proficiency exams, our students’ milestones reflect our interactive pedagogy and tutor dedication.",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#BAE6FD]",
  },
] as const;

const WHY_CHOOSE_KOREAN = [
  {
    title: "Quality Instruction",
    desc: "Experienced, passionate Korean educators employing proven teaching strategies so you grasp subtle nuances clearly.",
    icon: GraduationCap,
  },
  {
    title: "Personalized Learning",
    desc: "Flexible curriculum tailored around your pace, goals, and preferred learning style with continuous feedback.",
    icon: Compass,
  },
  {
    title: "Interactive Platform",
    desc: "Live video lessons, interactive drills, and real-time guidance make mastering Hangul and conversation engaging.",
    icon: Laptop,
  },
  {
    title: "Community Engagement",
    desc: "Become part of a global community of Korean learners with interactive activities and collaborative peer practice.",
    icon: Users,
  },
  {
    title: "Affordable Pricing",
    desc: "Competitive, transparent pricing with zero hidden fees — plus scholarship options available for deserving students.",
    icon: CreditCard,
  },
  {
    title: "Proven Success",
    desc: "Students consistently hit milestones from clearing proficiency exams and landing roles to holding fluent conversations.",
    icon: Award,
  },
] as const;

const KOREAN_CERTIFICATIONS = [
  {
    code: "TOPIK (NIIED)",
    title: "Test of Proficiency in Korean (TOPIK)",
    desc: "Administered by NIIED under the South Korean Ministry of Education across Beginner, Intermediate, and Advanced tiers — assessing reading, writing, and listening for Korean careers, residency visas, and study.",
    bg: "bg-white",
    pill: "bg-[#A3FF66]",
  },
  {
    code: "KLPT",
    title: "Korean Language Proficiency Test (KLPT)",
    desc: "Alternative certification in CBT and PBT formats focusing on reading, writing, and listening, with speaking assessed in Level 4.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    code: "KSLAT",
    title: "Korean as a Second Language Ability Test",
    desc: "Tailored specifically for international students applying to Korean universities, evaluating reading, writing, and listening readiness.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    code: "KAT & Vocational",
    title: "Korean Advanced Test (KAT) & University Exams",
    desc: "Tests all four skills at highly advanced proficiency for academic research and teaching, alongside university-specific and vocational Korean certifications.",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#BAE6FD]",
  },
] as const;

const WHY_LEARN_KOREAN = [
  {
    title: "Cultural Enrichment",
    desc: "Immerse yourself in Korea’s vibrant history, traditions, K-dramas, K-pop, literature, and arts without relying solely on translations.",
    icon: Sparkles,
    bg: "bg-white",
    badge: "bg-[#FBCFE8]",
  },
  {
    title: "Career Opportunities",
    desc: "Stand out to global South Korean leaders across technology, automotive, semiconductors, and international entertainment.",
    icon: Briefcase,
    bg: "bg-lav2",
    badge: "bg-lav",
  },
  {
    title: "Academic Pursuits",
    desc: "Prepare for top-ranked South Korean universities, STEM research institutes, and study-abroad fellowships.",
    icon: Landmark,
    bg: "bg-[#FFF4CC]",
    badge: "bg-gold",
  },
  {
    title: "Travel & Connections",
    desc: "Navigate South Korea’s cities, landmarks, and culinary culture effortlessly while building genuine local friendships.",
    icon: Plane,
    bg: "bg-[#ECFCCB]",
    badge: "bg-[#A3FF66]",
  },
  {
    title: "Personal Achievement",
    desc: "Sharpen cognitive focus, memory, and cross-linguistic awareness through learning Hangul and Korean grammar patterns.",
    icon: Globe,
    bg: "bg-[#BAE6FD]/45",
    badge: "bg-[#BAE6FD]",
  },
] as const;

const PRICING_OPTIONS = [
  {
    title: "Individual Courses",
    desc: "Enroll individually in Beginner, Intermediate, or Advanced courses — including access to all learning materials, live classes, and assessments.",
  },
  {
    title: "Course Bundles",
    desc: "Bundle two or more proficiency levels together at a discounted rate when committing to long-term Korean mastery.",
  },
  {
    title: "Trial Lessons",
    desc: "Try a trial class to experience our teaching methodology and Hangul/speaking content before committing to a full track.",
  },
  {
    title: "Discount Packages",
    desc: "Special discount packages available for students, seniors over 60, and group cohorts learning Korean together.",
  },
  {
    title: "Payment Methods",
    desc: "Secure checkout accepting credit/debit cards, bank transfers, and digital wallets across global currencies.",
  },
] as const;

const KOREAN_FAQS = [
  {
    q: "Q1: What is the duration of each level in the Korean language program at Tuitioned?",
    a: "Level duration varies based on your weekly frequency and pace, though learners typically complete a structured level within roughly 3 months of steady lessons.",
  },
  {
    q: "Q2: Can I switch levels in the middle of the course at Tuitioned?",
    a: "Yes. If you already know Hangul or need more practice at another tier, you can switch levels smoothly after consulting with your tutor.",
  },
  {
    q: "Q3: What if I miss a class at Tuitioned?",
    a: "Classes offer flexible rescheduling plus downloadable learning resources and past lesson notes so you stay caught up effortlessly.",
  },
  {
    q: "Q4: How often are the classes held at Tuitioned?",
    a: "You choose your weekly cadence — daily intensive study, alternate weekdays, or weekend sessions matched to your timezone.",
  },
  {
    q: "Q5: What if I have doubts or questions outside of class hours at Tuitioned?",
    a: "Our dedicated student support team and Korean tutors remain available to answer Hangul, grammar, TOPIK, or scheduling questions between sessions.",
  },
  {
    q: "Q6: What if I’m not satisfied with the Korean course at Tuitioned?",
    a: "We offer trial lessons beforehand and dedicated customer support so you can switch tutors or resolve concerns promptly.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function KoreanLanguagePageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [trackTab, setTrackTab] = useState<"beginner" | "advanced">("beginner");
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
            <span className="text-[#FEF08A]">Korean</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>Enjoy a free trial on an exclusive Korean course</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[48px]">
                Welcome to Tuitioned: Online{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Korean Language
                </span>{" "}
                Mastery
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Embark on a journey of discovery and fluency in Korean. From
                learning the Hangul alphabet as a complete beginner to preparing
                for TOPIK, KLPT, KSLAT, and KAT certifications — master Korean
                with live, interactive 1-on-1 instruction tailored to your pace.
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
                <a href="#korean-tracks" className={btnLav}>
                  Explore Korean Tracks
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
                    src="/illustrations/korean-language.svg"
                    alt="Online Korean Language Tutoring at Tuitioned"
                    className="block h-full w-full object-cover"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Learn Korean With Tuitioned
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <p className="text-xs leading-relaxed text-muted">
                    Rigorous yet flexible 1-on-1 instruction for personal
                    growth, university study, and global careers.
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

      {/* About Us Pillars */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                About Us
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                Discover the{" "}
                <span className="font-serif italic font-normal text-blue">
                  Tuitioned Difference
                </span>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-muted lg:col-span-5">
              A trusted platform for Korean language mastery — connecting
              dedicated tutors with curious learners worldwide.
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

      {/* Why Choose Tuitioned */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-[700px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Experience the Difference
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                Why Choose Tuitioned for{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Korean?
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

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_KOREAN.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[18px] border-2 border-line bg-white p-5 shadow-[5px_5px_0_#16130f]"
                >
                  <div className="mb-3 flex items-center gap-2.5">
                    <div className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-[#ECFCCB]">
                      <Icon className="h-4 w-4 text-ink" />
                    </div>
                    <h3 className="text-base font-extrabold text-ink">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-muted">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Program, Certifications & Course Tracks */}
      <section
        id="korean-tracks"
        className="border-b-2 border-line bg-lav2/65 py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[780px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Certifications &amp; Exams
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Our Korean Program &amp;{" "}
              <span className="font-serif italic font-normal text-blue">
                Official Exams
              </span>
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
              From Hangul foundations to advanced grammar and cultural reading —
              aligned with major proficiency exams worldwide:
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {KOREAN_CERTIFICATIONS.map((cert) => (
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
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {cert.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Beginner vs Intermediate/Advanced Course Tracks */}
          <div className="mt-10 rounded-[22px] border-2 border-line bg-white p-6 shadow-[6px_6px_0_#16130f] sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-widest text-muted">
                  Structured Course Progression
                </div>
                <h3 className="text-2xl font-extrabold text-ink">
                  Curriculum by Learner Level
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setTrackTab("beginner")}
                  className={`cursor-pointer rounded-full border-2 border-line px-4 py-1.5 text-xs font-extrabold transition ${
                    trackTab === "beginner"
                      ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                      : "bg-cream text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                  }`}
                >
                  Beginners
                </button>
                <button
                  type="button"
                  onClick={() => setTrackTab("advanced")}
                  className={`cursor-pointer rounded-full border-2 border-line px-4 py-1.5 text-xs font-extrabold transition ${
                    trackTab === "advanced"
                      ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                      : "bg-cream text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                  }`}
                >
                  Intermediate &amp; Advanced
                </button>
              </div>
            </div>

            {trackTab === "beginner" ? (
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border-2 border-line bg-[#ECFCCB] p-4">
                  <div className="text-sm font-extrabold text-ink">
                    Reading (Hangul)
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/85">
                    Learn the Korean Hangul alphabet and start reading and
                    understanding everyday Korean sentences.
                  </p>
                </div>
                <div className="rounded-2xl border-2 border-line bg-[#ECFCCB] p-4">
                  <div className="text-sm font-extrabold text-ink">
                    Listening
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/85">
                    Strengthen ear training with structured audio lessons and
                    real-life beginner comprehension exercises.
                  </p>
                </div>
                <div className="rounded-2xl border-2 border-line bg-[#ECFCCB] p-4">
                  <div className="text-sm font-extrabold text-ink">
                    Speaking
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/85">
                    Develop natural conversational greetings and practical phrases
                    for everyday social and travel situations.
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border-2 border-line bg-lav2 p-4">
                  <div className="text-sm font-extrabold text-ink">
                    Complex Reading
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/85">
                    Enhance comprehension of nuanced essays, articles, and
                    advanced Korean reading texts.
                  </p>
                </div>
                <div className="rounded-2xl border-2 border-line bg-lav2 p-4">
                  <div className="text-sm font-extrabold text-ink">
                    Advanced Listening
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/85">
                    Sharpen comprehension across natural-speed dialogues, media,
                    and TOPIK audio passages.
                  </p>
                </div>
                <div className="rounded-2xl border-2 border-line bg-lav2 p-4">
                  <div className="text-sm font-extrabold text-ink">
                    Academic Writing
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/85">
                    Practice writing structured Korean essays and detailed
                    comprehension responses with tutor feedback.
                  </p>
                </div>
                <div className="rounded-2xl border-2 border-line bg-lav2 p-4">
                  <div className="text-sm font-extrabold text-ink">
                    Fluent Speaking
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/85">
                    Build fluency, natural honorific usage, and confidence in
                    extended conversations and presentations.
                  </p>
                </div>
              </div>
            )}

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-line bg-cream p-4">
                <div className="flex items-center gap-2 text-xs font-extrabold text-ink">
                  <BookOpen className="h-4 w-4 text-blue" />
                  Learning Resources
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Access study materials, practice drills, supplementary reading,
                  and full progress tracking anytime, anywhere.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-cream p-4">
                <div className="flex items-center gap-2 text-xs font-extrabold text-ink">
                  <HeartHandshake className="h-4 w-4 text-[#FF4422]" />
                  Dedicated Student Support
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Tutors stay available to answer questions, deliver feedback,
                  and guide you smoothly past tricky grammar milestones.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Learn Korean */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[740px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Unleash a World of Opportunities
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Why Learn{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Korean?
              </span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_LEARN_KOREAN.map((item) => {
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

      {/* Our Tutors + Pricing + Start Steps */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-12 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[22px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[6px_6px_0_#16130f] lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-blue" />
                Our Korean Tutors
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Native &amp; Fluent Language Educators
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Holding degrees in Korean language, literature, or education, our
                tutors use a student-centered approach blending interactive
                activities and real-life conversation scenarios.
              </p>
              <Link href="/tutors" className={`${btnLav} mt-5 text-sm`}>
                <span>Browse Tutor Directory</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {PRICING_OPTIONS.slice(0, 4).map((pkg) => (
                <div
                  key={pkg.title}
                  className="rounded-[18px] border-2 border-line bg-white p-5 shadow-[4px_4px_0_#16130f]"
                >
                  <CreditCard className="mb-2 h-5 w-5 text-blue" />
                  <h3 className="text-base font-extrabold text-ink">
                    {pkg.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {pkg.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-10 rounded-[18px] border-2 border-line bg-white p-4 text-xs font-semibold text-muted shadow-[4px_4px_0_#16130f]">
            <strong className="font-extrabold text-ink">
              Payment Methods:
            </strong>{" "}
            {PRICING_OPTIONS[4].desc} Prices vary based on level and duration —
            reach out anytime for a tailored quote.
          </div>

          {/* 3 Steps */}
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                step: "Step 01",
                title: "Download the Syllabus",
                desc: "Get a comprehensive overview of Hangul, conversational tracks, and TOPIK prep.",
                icon: FileText,
                bg: "bg-white",
              },
              {
                step: "Step 02",
                title: "Book a Free Trial",
                desc: "Interact with our Korean tutors live and explore our interactive digital tools.",
                icon: Calendar,
                bg: "bg-lav2",
              },
              {
                step: "Step 03",
                title: "Join Us Now",
                desc: "Begin your personalized Korean journey — whether beginner, high school, or university track.",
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
              Simplifying Your Korean Learning Journey
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              FAQs at{" "}
              <span className="font-serif italic font-normal">Tuitioned</span>
            </h2>
          </div>

          <div className="mt-9 space-y-3">
            {KOREAN_FAQS.map((faq, index) => {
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
              Beginners · High School · College · Career Learners
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Transform How You{" "}
              <span className="font-serif italic font-normal text-blue">
                Learn Korean
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-[15px] text-muted">
              Whether you’re mastering Hangul for the first time, preparing for
              TOPIK or university admission, or exploring Korean culture — book
              your free live trial today.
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
                Live 1-on-1 Korean tutoring from Hangul basics to TOPIK, KLPT,
                KSLAT, and KAT proficiency.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Languages</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/online-language-tutors/korean"
                    className="underline hover:text-white"
                  >
                    Learn Korean
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-language-tutors/japanese"
                    className="underline hover:text-white"
                  >
                    Learn Japanese
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-language-tutors/ielts-toefl"
                    className="underline hover:text-white"
                  >
                    English (IELTS &amp; TOEFL)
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
