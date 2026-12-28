"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Calendar,
  CheckCircle2,
  Code2,
  Compass,
  Crown,
  FlaskConical,
  Globe,
  Laptop,
  Languages,
  MousePointer2,
  Palette,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  Users,
  Video,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "camp-gold",
    gridBg: "#FEF08A",
    pillText: "Summer 2026 · Ages 5–15",
    subText: "Coding, Math, STEM, Chess, Art & Languages",
    cursorText: "Save Up to 30% Early-Bird",
    cursorBg: "#FF4422",
  },
  {
    id: "camp-lime",
    gridBg: "#A3FF66",
    pillText: "Small Batches (8–12 Kids)",
    subText: "100% live & interactive on Zoom / Meet",
    cursorText: "Official Certificates",
    cursorBg: "#1f4fff",
  },
  {
    id: "camp-lav",
    gridBg: "#d9c9ff",
    pillText: "10+ Countries · All Time Zones",
    subText: "US, UK, Europe, Asia, Australia & Middle East",
    cursorText: "Free Trial Session",
    cursorBg: "#7c3aed",
  },
] as const;

const MARQUEE_ITEMS = [
  "ONLINE SUMMER CAMPS 2026",
  "AGES 3–18 · LIVE SMALL BATCHES (8–12 STUDENTS)",
  "MATH & READING · CODING · STEM · CHESS · ART · LANGUAGES",
  "OFFICIAL CERTIFICATES & PORTFOLIO",
  "EARLY-BIRD DISCOUNTS UP TO 30%",
  "US · UK · EUROPE · ASIA · AUSTRALIA · MIDDLE EAST TIME ZONES",
];

const WHY_CHOOSE_ITEMS = [
  {
    title: "Learn from Anywhere",
    desc: "No travel needed. Just a laptop/tablet and internet.",
    icon: Laptop,
    bg: "bg-white",
    badge: "bg-[#BAE6FD]",
  },
  {
    title: "Live Interactive Sessions",
    desc: "Your child can ask questions, collaborate, and get instant feedback.",
    icon: Video,
    bg: "bg-[#ECFCCB]",
    badge: "bg-[#A3FF66]",
  },
  {
    title: "Small Batch Size",
    desc: "Only 8–12 students per class for personalized attention.",
    icon: Users,
    bg: "bg-lav2",
    badge: "bg-lav",
  },
  {
    title: "Skill-Focused Curriculum",
    desc: "Designed by education experts for global standards.",
    icon: Compass,
    bg: "bg-[#FFF4CC]",
    badge: "bg-gold",
  },
  {
    title: "Certificates & Portfolio",
    desc: "Every child receives a recognized certificate.",
    icon: Award,
    bg: "bg-[#FBCFE8]/45",
    badge: "bg-[#FBCFE8]",
  },
  {
    title: "Flexible Global Timings",
    desc: "Batches available in US, UK, Europe, Asia, Australia & Middle East time zones.",
    icon: Globe,
    bg: "bg-white",
    badge: "bg-[#BAE6FD]",
  },
  {
    title: "Parent Dashboard",
    desc: "Track attendance, reports, curriculum and progress anytime.",
    icon: BarChart3,
    bg: "bg-lav2",
    badge: "bg-lav",
  },
  {
    title: "Early-Bird Discounts",
    desc: "Save up to 30% when you book early.",
    icon: Tag,
    bg: "bg-[#FEF08A]/75",
    badge: "bg-gold",
  },
] as const;

const PROGRAM_FILTER_TABS = [
  { id: "all", label: "All 6 Camp Programs" },
  { id: "stem", label: "Math, Coding & STEM" },
  { id: "creative", label: "Chess, Art & Languages" },
] as const;

const SUMMER_PROGRAMS = [
  {
    id: "math-reading",
    group: "stem",
    title: "Math and Reading Summer Camp",
    age: "5–14 years",
    highlights: "Basic Math, Advanced Math, Phonics, Reading Comprehension",
    icon: BookOpen,
    img: null,
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
  {
    id: "coding",
    group: "stem",
    title: "Coding Summer Camp",
    age: "6–15 years",
    highlights: "Scratch, Python, Web Development",
    icon: Code2,
    img: "/enrichment/coding.svg",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    id: "stem",
    group: "stem",
    title: "STEM Summer Camp",
    age: "8–15 years",
    highlights: "Science Experiments, Engineering, AI Basics",
    icon: FlaskConical,
    img: null,
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
  {
    id: "chess",
    group: "creative",
    title: "Chess Summer Camp",
    age: "6–14 years",
    highlights: "Tactics, Strategy, Puzzle Solving",
    icon: Crown,
    img: "/enrichment/chess.svg",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    id: "art",
    group: "creative",
    title: "Art & Creative Summer Camp",
    age: "5–12 years",
    highlights: "Drawing, Painting, Digital Art",
    icon: Palette,
    img: "/enrichment/art.svg",
    bg: "bg-[#FBCFE8]/45",
    pill: "bg-[#FBCFE8]",
  },
  {
    id: "language",
    group: "creative",
    title: "Language Summer Camps",
    age: "7–15 years",
    highlights:
      "English, French, Spanish, German, Hindi, Korean, Japanese",
    icon: Languages,
    img: "/enrichment/learning-languages.svg",
    bg: "bg-white",
    pill: "bg-[#FEF08A]",
  },
] as const;

const AGE_GROUPS = [
  {
    title: "Preschool and Kindergarten",
    age: "3–6 years",
    desc: "Play-based activities focused on early literacy, numbers, creativity, and social skills.",
    bg: "bg-[#FEF08A]/70",
    pill: "bg-white",
  },
  {
    title: "Elementary",
    age: "7–10 years",
    desc: "Hands-on programs that build strong foundations in coding, math, science, and arts.",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
  {
    title: "Middle School",
    age: "11–13 years",
    desc: "Advanced summer camps for middle school students with focus on coding, STEM, chess, and academic excellence.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    title: "High School and Teens",
    age: "14–18 years",
    desc: "College-prep focused online summer camps for high school students including advanced programming, leadership, and competitive skills.",
    bg: "bg-[#BAE6FD]/45",
    pill: "bg-[#BAE6FD]",
  },
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Choose Your Program",
    desc: "Browse and select the perfect summer camp for your child.",
  },
  {
    step: "02",
    title: "Pick a Batch",
    desc: "Multiple timings available across global time zones.",
  },
  {
    step: "03",
    title: "Join Live Classes",
    desc: "Via Zoom/Google Meet with expert teachers.",
  },
  {
    step: "04",
    title: "Learn and Create",
    desc: "Interactive lessons, projects, and assignments.",
  },
  {
    step: "05",
    title: "Track Progress",
    desc: "Weekly reports delivered to parents.",
  },
  {
    step: "06",
    title: "Celebrate Success",
    desc: "Receive certificate + portfolio at the end.",
  },
] as const;

const PARENT_STORIES = [
  {
    name: "Ahmed Al-Mansour",
    location: "Dubai, UAE",
    camp: "Chess Summer Camp",
    quote:
      "Our 13-year-old joined the chess summer camp from Dubai and improved his rating significantly. Highly professional and engaging.",
    bg: "bg-[#FFF4CC]",
  },
  {
    name: "Emma Thompson",
    location: "London, UK",
    camp: "Coding Summer Camp",
    quote:
      "My daughter absolutely loved the online coding summer camp! She built her first app and gained so much confidence. The teachers were fantastic.",
    bg: "bg-lav2",
  },
  {
    name: "Michael Chen",
    location: "New York, USA",
    camp: "Math & Reading Camp",
    quote:
      "Math and reading program was a game changer for our son. He improved dramatically and actually enjoyed learning over the summer.",
    bg: "bg-[#ECFCCB]",
  },
  {
    name: "Sarah Patel",
    location: "Sydney, Australia",
    camp: "STEM Summer Camp",
    quote:
      "Best virtual camp we’ve tried! My daughter in Sydney loved the STEM camp. The international timing worked perfectly for us.",
    bg: "bg-white",
  },
] as const;

const REVIEWS = [
  {
    name: "Madhusudan Yadav",
    date: "2026-02-18",
    text: "This user only left a rating.",
    isRatingOnly: true,
    bg: "bg-white",
  },
  {
    name: "Deepak",
    date: "2025-12-23",
    text: "Excellent",
    isRatingOnly: false,
    bg: "bg-[#A3FF66]/30",
  },
  {
    name: "Abhishek Kesarwani",
    date: "2025-12-23",
    text: "Outstanding platform...Very innovative...Full marks to the team Tuitioned 😀",
    isRatingOnly: false,
    bg: "bg-[#BAE6FD]/35",
  },
  {
    name: "Sam Ninan",
    date: "2025-12-22",
    text: "Great place to learn with an experienced, committed and dedicated tutor.",
    isRatingOnly: false,
    bg: "bg-[#FEF08A]/45",
  },
  {
    name: "Aryan Sharan",
    date: "2025-12-22",
    text: "This user only left a rating.",
    isRatingOnly: true,
    bg: "bg-white",
  },
  {
    name: "Amar Chaudhary",
    date: "2025-11-25",
    text: "Experience teachers, amazing experience.",
    isRatingOnly: false,
    bg: "bg-[#FBCFE8]/40",
  },
  {
    name: "Himanshu Vashistha",
    date: "2025-11-24",
    text: "Superb place led by superb people.. It's fun to see how consistently they deliver strong results for their students.. Enrolling your child at TuitionEd will definitely be a cool decision you make today..",
    isRatingOnly: false,
    bg: "bg-[#a7f3d0]/40",
  },
  {
    name: "Abhishek Kumar",
    date: "2025-10-02",
    text: "Awesome team. Really loved their services and professionalism.",
    isRatingOnly: false,
    bg: "bg-lav2",
  },
  {
    name: "Harsh Prakash",
    date: "2025-05-01",
    text: "Highly recommended",
    isRatingOnly: false,
    bg: "bg-[#FEF08A]/45",
  },
] as const;

const SUMMER_FAQS = [
  {
    q: "What is an online summer camp?",
    a: "A virtual program where kids attend live classes from home and develop new skills in a fun, structured way during their summer school breaks.",
  },
  {
    q: "Are the classes live or recorded?",
    a: "All classes are 100% live and interactive via Zoom or Google Meet with real-time feedback, group activities, and project guidance — never pre-recorded videos.",
  },
  {
    q: "Do you offer programs for international students?",
    a: "Yes. Families across 10+ countries join our camps every summer, with flexible batch timings scheduled across US, UK, Europe, Asia, Australia, and Middle East time zones.",
  },
  {
    q: "What age groups do you serve?",
    a: "Our summer camp pathways serve students ages 3–18 across four tailored stages: Preschool & Kindergarten (3–6), Elementary (7–10), Middle School (11–13), and High School & Teens (14–18).",
  },
  {
    q: "Is there a free trial class?",
    a: "Yes! You can book a free trial session before enrolling in any 2026 summer camp batch so your child can meet the instructor and experience a live session firsthand.",
  },
  {
    q: "What devices are needed?",
    a: "All your child needs is a laptop or tablet with a webcam, microphone, and stable internet connection.",
  },
  {
    q: "Do you provide certificates?",
    a: "Yes! Every student receives an official completion certificate and a project portfolio celebrating what they learned and built during the camp.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function OnlineSummerCampPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeProgramTab, setActiveProgramTab] = useState<string>("all");
  const [showAllReviews, setShowAllReviews] = useState(false);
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
  const visiblePrograms =
    activeProgramTab === "all"
      ? SUMMER_PROGRAMS
      : SUMMER_PROGRAMS.filter((p) => p.group === activeProgramTab);
  const visibleReviews = showAllReviews ? REVIEWS : REVIEWS.slice(0, 6);

  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
      <Navbar />

      {/* Dark Hero Section */}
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
            <span className="text-[#FEF08A]">Online Summer Camps</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#FEF08A] px-1.5 py-0.5 text-[10px] font-extrabold">
                  SUMMER 2026
                </span>
                <span>Live Virtual Summer Camps for Kids (Ages 3–18)</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[52px]">
                Online{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Summer Camps
                </span>{" "}
                2026
              </h1>

              <p className="mt-3 text-lg font-bold text-[#A3FF66]">
                Give your child an unforgettable summer filled with learning,
                fun, and real skill-building from anywhere in the world.
              </p>

              <p className="mt-3.5 max-w-[620px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Tuitioned’s online summer camps bring expert-led classes
                directly to your child’s screen. With small batches, real-time
                interaction, and programs in coding, math, reading, STEM,
                chess, art, music and more — kids stay engaged while parents
                enjoy complete peace of mind. Whether your child is 5 or 15, we
                have the right summer camp program for them in 2026.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnCoral}
                >
                  <span>Book a Free Trial Session</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#camp-programs" className={btnLav}>
                  Explore Camp Programs
                </a>
              </div>

              {/* 4 Key Stats */}
              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border-2 border-[#2a332e] bg-[#161e1a] p-3">
                  <div className="text-lg font-extrabold text-[#FEF08A]">
                    4.9/5
                  </div>
                  <div className="text-[11px] font-medium text-[#aeb8b1]">
                    Parent Rating
                  </div>
                </div>
                <div className="rounded-xl border-2 border-[#2a332e] bg-[#161e1a] p-3">
                  <div className="text-lg font-extrabold text-[#A3FF66]">
                    315+
                  </div>
                  <div className="text-[11px] font-medium text-[#aeb8b1]">
                    Verified Tutors
                  </div>
                </div>
                <div className="rounded-xl border-2 border-[#2a332e] bg-[#161e1a] p-3">
                  <div className="text-lg font-extrabold text-[#BAE6FD]">8+</div>
                  <div className="text-[11px] font-medium text-[#aeb8b1]">
                    Summer Programs
                  </div>
                </div>
                <div className="rounded-xl border-2 border-[#2a332e] bg-[#161e1a] p-3">
                  <div className="text-lg font-extrabold text-[#FBCFE8]">
                    10+
                  </div>
                  <div className="text-[11px] font-medium text-[#aeb8b1]">
                    Countries
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Showcase Card */}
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
                    src="/illustrations/online-summer-camp.jpg"
                    alt="Tuitioned Online Summer Camps 2026"
                    className="block h-full w-full object-cover"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Why Parents Worldwide Trust Us Every Summer
                  </div>
                  <ul className="mt-2.5 space-y-2 text-xs font-bold text-ink">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]" />
                      <span>100% live &amp; interactive classes (not pre-recorded)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]" />
                      <span>Flexible timings across all major time zones</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]" />
                      <span>Progress reports + official certificates</span>
                    </li>
                  </ul>
                  <a
                    href="https://new.tuition-ed.com/get-a-free-trial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${btnCoral} mt-4 w-full text-sm`}
                  >
                    <span>Enroll Now for Summer 2026</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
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

      {/* Why Choose Our Online Summer Camps in 2026? */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[740px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Summer 2026 Highlights
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
              Why Choose Our{" "}
              <span className="font-serif italic font-normal text-blue">
                Online Summer Camps
              </span>{" "}
              in 2026?
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
              Online summer camps have become the #1 choice for parents around
              the world. Here’s why parents love our virtual programs:
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`rounded-[18px] border-2 border-line ${item.bg} p-5 shadow-[5px_5px_0_#16130f]`}
                >
                  <div
                    className={`mb-3.5 grid h-11 w-11 place-items-center rounded-xl border-2 border-line ${item.badge} shadow-[2px_2px_0_#16130f]`}
                  >
                    <Icon className="h-5 w-5 text-ink" />
                  </div>
                  <h3 className="text-base font-extrabold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Online Summer Camp Programs */}
      <section
        id="camp-programs"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[660px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Curriculum &amp; Enrichment
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                Popular{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Online Summer Camp
                </span>{" "}
                Programs We Offer
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
                Explore our most loved online summer camp programs designed for
                children worldwide.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {PROGRAM_FILTER_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveProgramTab(tab.id)}
                  className={`cursor-pointer rounded-full border-2 border-line px-3.5 py-1.5 text-xs font-extrabold transition ${
                    activeProgramTab === tab.id
                      ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                      : "bg-white text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePrograms.map((prog) => {
              const Icon = prog.icon;
              return (
                <div
                  key={prog.id}
                  className={`flex flex-col justify-between rounded-[20px] border-2 border-line ${prog.bg} p-6 shadow-[5px_5px_0_#16130f] transition hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#16130f]`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full border border-line ${prog.pill} px-3 py-0.5 text-xs font-extrabold text-ink`}
                      >
                        Ages {prog.age}
                      </span>
                      {prog.img ? (
                        <img
                          src={prog.img}
                          alt={prog.title}
                          className="h-10 w-10 rounded-lg border border-line bg-white p-1"
                        />
                      ) : (
                        <div className="grid h-10 w-10 place-items-center rounded-xl border-2 border-line bg-white shadow-[2px_2px_0_#16130f]">
                          <Icon className="h-5 w-5 text-ink" />
                        </div>
                      )}
                    </div>

                    <h3 className="mt-4 text-xl font-extrabold tracking-tight text-ink">
                      {prog.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-muted">
                      {prog.highlights}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-black/10 pt-4">
                    <a
                      href="https://new.tuition-ed.com/get-a-free-trial"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-blue underline underline-offset-2"
                    >
                      <span>Enroll in Summer Camp</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Online Summer Camps by Age Group */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Tailored By Stage
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                Online Summer Camps by{" "}
                <span className="font-serif italic font-normal text-blue">
                  Age Group
                </span>
              </h2>
            </div>
            <p className="max-w-[420px] text-[15px] text-muted">
              We offer tailored virtual summer camp classes for every stage of
              your child’s development:
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AGE_GROUPS.map((group) => (
              <div
                key={group.title}
                className={`rounded-[18px] border-2 border-line ${group.bg} p-5 shadow-[5px_5px_0_#16130f]`}
              >
                <span
                  className={`inline-block rounded-full border border-line ${group.pill} px-3 py-0.5 text-xs font-extrabold text-ink`}
                >
                  {group.age}
                </span>
                <h3 className="mt-3 text-lg font-extrabold text-ink">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {group.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
              className={btnCoral}
            >
              <span>Claim Your Free Trial</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* How Our Online Summer Camp Works (Step-by-Step) */}
      <section className="border-b-2 border-line bg-lav2/60 py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[700px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              6 Simple Steps
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              How Our{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Online Summer Camp
              </span>{" "}
              Works
            </h2>
            <p className="mt-2 text-[15px] text-muted">
              From picking a batch to celebrating with an official certificate
              and project portfolio, every step is effortless for families.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-[18px] border-2 border-line bg-white p-5 shadow-[5px_5px_0_#16130f]"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#FEF08A] px-2.5 py-0.5 text-xs font-extrabold text-ink">
                  <Calendar className="h-3 w-3" />
                  Step {item.step}
                </span>
                <h3 className="mt-3 text-lg font-extrabold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Parents and Kids Are Saying + Trustindex Reviews */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[680px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Global Camp Stories
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              What Parents and Kids Are{" "}
              <span className="font-serif italic font-normal text-blue">
                Saying
              </span>
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PARENT_STORIES.map((story) => (
              <div
                key={story.name}
                className={`flex flex-col justify-between rounded-[18px] border-2 border-line ${story.bg} p-5 shadow-[5px_5px_0_#16130f]`}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-full border border-line bg-white px-2.5 py-0.5 text-[10.5px] font-extrabold text-ink">
                      {story.camp}
                    </span>
                    <Quote className="h-4 w-4 text-muted" />
                  </div>
                  <p className="text-sm leading-relaxed text-ink">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-4 border-t border-black/10 pt-3">
                  <div className="text-sm font-extrabold text-ink">
                    {story.name}
                  </div>
                  <div className="text-xs font-semibold text-muted">
                    {story.location}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Verified Reviews */}
          <div className="mt-16">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full border-2 border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold">
                  <Star className="h-3.5 w-3.5 fill-ink text-ink" />
                  <span>Verified by Trustindex · 4.9 Ratings</span>
                </div>
                <h3 className="text-3xl font-bold tracking-tight text-ink">
                  Our Reviews{" "}
                  <span className="font-serif italic font-normal text-[#FF4422]">
                    4.9 / 5.0
                  </span>
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setShowAllReviews((prev) => !prev)}
                className={btnLav}
              >
                {showAllReviews ? "Show fewer reviews" : "Load more"}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleReviews.map((review) => (
                <div
                  key={`${review.name}-${review.date}`}
                  className={`flex flex-col justify-between rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${review.bg}`}
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[#FF4422]">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className="h-4 w-4 fill-[#FF4422] text-[#FF4422]"
                          />
                        ))}
                      </div>
                      <span className="text-xs font-semibold text-muted">
                        {review.date}
                      </span>
                    </div>
                    <p
                      className={`mb-4 text-[14.5px] leading-relaxed ${
                        review.isRatingOnly
                          ? "italic text-muted"
                          : "font-medium text-ink"
                      }`}
                    >
                      {review.text}
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-black/10 pt-3">
                    <span className="text-sm font-bold text-ink">
                      {review.name}
                    </span>
                    <span className="text-[11px] font-bold text-muted">
                      Verified ✓
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[820px] px-5">
          <div className="text-center">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Summer Camp Answers
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Frequently Asked{" "}
              <span className="font-serif italic font-normal">Questions</span>
            </h2>
          </div>

          <div className="mt-9 space-y-3">
            {SUMMER_FAQS.map((faq, index) => {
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
        <div className="mx-auto w-full max-w-[820px] px-5 text-center">
          <div className="rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
              <ShieldCheck className="h-3.5 w-3.5 text-[#FF4422]" />
              Save Up to 30% Early-Bird · Summer 2026
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Reserve Your Child&apos;s{" "}
              <span className="font-serif italic font-normal text-blue">
                Summer Camp Spot
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-[540px] text-[15px] text-muted">
              Book a free trial session today to test the live platform, meet
              our faculty, and choose the right batch for your timezone.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3.5">
              <a
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
                className={btnCoral}
              >
                <span>Enroll Now for Summer 2026</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <Link href="/contact-us" className={btnLav}>
                Talk to Camp Advisor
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
                Live virtual summer camps and 1-on-1 online tutoring for kids
                across 10+ countries.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Summer Camps</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/online-summer-camp"
                    className="underline hover:text-white"
                  >
                    Online Summer Camps 2026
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
                  <Link
                    href="/igcse-tutors"
                    className="underline hover:text-white"
                  >
                    IGCSE Tutors
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Subjects</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/math" className="underline hover:text-white">
                    Math Tutoring
                  </Link>
                </li>
                <li>
                  <Link href="/science" className="underline hover:text-white">
                    Science (Physics, Chem, Bio)
                  </Link>
                </li>
                <li>
                  <Link href="/english" className="underline hover:text-white">
                    English Tutoring
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Trust &amp; Support</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/review-board"
                    className="underline hover:text-white"
                  >
                    Academic Review Board
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact-us"
                    className="underline hover:text-white"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/complaint-redressal"
                    className="underline hover:text-white"
                  >
                    Complaint Redressal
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
