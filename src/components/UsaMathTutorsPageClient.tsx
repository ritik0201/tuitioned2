"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  MousePointer2,
  ShieldCheck,
  Clock,
  Calculator,
  BookOpen,
  DollarSign,
  Video,
  Award,
  Star,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "usa-lime",
    gridBg: "#A3FF66",
    pillText: "Starting from $8/hour",
    subText: "Qualified STEM Institute Tutors",
    cursorText: "US Time Zones · EST/PST",
    cursorBg: "#FF4422",
  },
  {
    id: "usa-pink",
    gridBg: "#FBCFE8",
    pillText: "Zoom & Digital Whiteboard",
    subText: "Real-time problem solving & visuals",
    cursorText: "1-on-1 Live Math Class",
    cursorBg: "#1f4fff",
  },
  {
    id: "usa-sky",
    gridBg: "#BAE6FD",
    pillText: "Free Math Trial Class",
    subText: "On-demand doubt sessions included",
    cursorText: "4.9★ Trustindex Rated",
    cursorBg: "#7c3aed",
  },
] as const;

const MARQUEE_ITEMS = [
  "STARTING FROM $8/HOUR",
  "QUALIFIED STEM INSTITUTE TUTORS",
  "ZOOM & GOOGLE MEET LIVE CLASSES",
  "INTERACTIVE DIGITAL WHITEBOARDS",
  "ALGEBRA 1 & 2 · GEOMETRY",
  "PRE-CALCULUS & CALCULUS",
  "ON-DEMAND DOUBT SESSIONS",
  "FLEXIBLE US TIME-ZONE SCHEDULING",
  "4.9★ VERIFIED BY TRUSTINDEX",
];

const EXPERT_TUTORS = [
  {
    name: "Amrit",
    image: "/tutors/amrit-tutor.webp",
    expertise: "High School Math, Chemistry",
    qualifications: "B.Tech, Delhi Technological University (DTU)",
    highlight:
      "Scored 99.7 percentile in JEE Main (Top 3,000 out of 1 million candidates nationwide).",
    style:
      "Specializes in breaking down complex multi-step concepts across STEM subjects, making the toughest advanced math topics accessible to high schoolers.",
    bg: "bg-[#BAE6FD]/45",
    pill: "#BAE6FD",
  },
  {
    name: "Rakshit",
    image: "/tutors/Rakshit-tutor.webp",
    expertise: "Advanced Mathematics",
    qualifications: "B.Tech, Delhi Technological University (DTU)",
    highlight: "Engineering graduate with a strong analytical focus.",
    style:
      "Relies heavily on visual spatial modeling to explain advanced math. Breaks tough topics into simple, logical steps to build student confidence.",
    bg: "bg-[#A3FF66]/40",
    pill: "#A3FF66",
  },
  {
    name: "Alka Mishra",
    image: "/tutors/Dr-ALka-mishra.webp",
    expertise: "Elementary and Middle School Math",
    qualifications: "M.Sc. (Mathematics), B.Ed.",
    highlight: "Over 6 years of certified teaching experience.",
    style:
      "Uses a highly empathetic approach to reduce math anxiety. Translates core syllabus requirements into simple, stress-free learning modules.",
    bg: "bg-[#FBCFE8]/50",
    pill: "#FBCFE8",
  },
] as const;

const TOPIC_TABS = [
  { id: "all", label: "All 8 Topics" },
  { id: "foundations", label: "Foundations" },
  { id: "algebra-geometry", label: "Algebra & Geometry" },
  { id: "advanced", label: "Trig, Calculus & Practice" },
] as const;

type TopicItem = {
  id: string;
  category: "foundations" | "algebra-geometry" | "advanced";
  title: string;
  bg: string;
  pill: string;
  bullets: Array<{ label: string; href?: string }>;
};

const MATH_TOPICS: TopicItem[] = [
  {
    id: "arithmetic",
    category: "foundations",
    title: "Core Arithmetic",
    bg: "bg-[#FEF08A]/65",
    pill: "#FEF08A",
    bullets: [
      { label: "Number sense" },
      { label: "Addition and subtraction" },
      { label: "Multiplication and division" },
      { label: "Fractions and decimals" },
      { label: "Percentages" },
      { label: "Integers" },
    ],
  },
  {
    id: "pre-algebra",
    category: "foundations",
    title: "Pre-Algebra & Ratios",
    bg: "bg-[#A3FF66]/40",
    pill: "#A3FF66",
    bullets: [
      {
        label: "Pre-algebra",
        href: "https://tuition-ed.com/k-12-tutoring/math/algebra/",
      },
      { label: "Ratios and proportions" },
    ],
  },
  {
    id: "algebra",
    category: "algebra-geometry",
    title: "Algebra",
    bg: "bg-[#BAE6FD]/45",
    pill: "#BAE6FD",
    bullets: [
      {
        label: "Algebra 1",
        href: "https://tuition-ed.com/k-12-tutoring/math/algebra-1/",
      },
      {
        label: "Algebra 2",
        href: "https://tuition-ed.com/k-12-tutoring/math/algebra-2/",
      },
      { label: "Expressions and equations" },
      { label: "Functions" },
      { label: "Equations and graphing" },
      { label: "Graph interpretation" },
    ],
  },
  {
    id: "geometry",
    category: "algebra-geometry",
    title: "Geometry",
    bg: "bg-[#FBCFE8]/50",
    pill: "#FBCFE8",
    bullets: [
      { label: "Shapes, angles, lines" },
      { label: "Area, perimeter, volume" },
      { label: "Coordinate geometry basics" },
    ],
  },
  {
    id: "trigonometry",
    category: "advanced",
    title: "Trigonometry",
    bg: "bg-[#a7f3d0]/45",
    pill: "#a7f3d0",
    bullets: [
      { label: "Sine, cosine, tangent" },
      { label: "Right triangles" },
      { label: "Unit circle basics" },
    ],
  },
  {
    id: "advanced-math",
    category: "advanced",
    title: "Advanced Math",
    bg: "bg-lav2",
    pill: "#d9c9ff",
    bullets: [{ label: "Pre-calculus" }, { label: "Calculus support" }],
  },
  {
    id: "data-probability",
    category: "advanced",
    title: "Data & Probability",
    bg: "bg-[#BAE6FD]/45",
    pill: "#BAE6FD",
    bullets: [{ label: "Statistics and probability" }],
  },
  {
    id: "application-practice",
    category: "advanced",
    title: "Application & Practice",
    bg: "bg-[#FEF08A]/65",
    pill: "#FEF08A",
    bullets: [{ label: "Word problems" }, { label: "Exam practice sessions" }],
  },
];

const HOW_STEPS = [
  {
    num: "01",
    title: "Tell us about the student",
    desc: "Share your child’s grade, the curriculum they follow, and where they need help.",
    bg: "bg-[#A3FF66]/35",
  },
  {
    num: "02",
    title: "Get matched with the right Indian math tutor",
    desc: "We match your child with an Indian math teacher whose subject expertise and teaching style match the child’s requirements.",
    bg: "bg-[#FBCFE8]/45",
  },
  {
    num: "03",
    title: "Attend a free trial class",
    desc: "Before any commitment, attend a live trial session with the matched tutor. Experience the teaching style in action, ask questions, and decide if the fit feels right.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    num: "04",
    title: "Start regular 1-on-1 lessons",
    desc: "Once you’re happy with the tutor, lessons begin on a schedule that works for your time zone.",
    bg: "bg-[#FEF08A]/55",
  },
  {
    num: "05",
    title: "Progress Monitoring",
    desc: "Regular feedback and performance tracking to measure improvement.",
    bg: "bg-lav2",
  },
] as const;

const RIGHT_FIT_PILLARS = [
  {
    title: "Affordable Private Math Tutors in India",
    desc: "Our math tutors are available from $8/hour, making online tuition more affordable.",
    bg: "bg-[#FEF08A]/65",
  },
  {
    title: "International Scheduling",
    desc: "Slots tailored to EST, CST, MST, PST, and global time zones — weekday evenings and weekends.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    title: "Curriculum-Aligned Math Tuition From India",
    desc: "Aligned with US Common Core, AP, SAT, IB, IGCSE, CBSE, and ICSE syllabi.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    title: "Interactive 1:1 Live Classes",
    desc: "Real-time Zoom/Google Meet classes with shared digital whiteboards and instant feedback.",
    bg: "bg-[#FBCFE8]/50",
  },
  {
    title: "Qualified Tutors with Strong STEM Backgrounds",
    desc: "Educators from top Indian STEM institutes trained to simplify multi-step problems.",
    bg: "bg-lav2",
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

const USA_FAQS = [
  {
    q: "Do Indian math tutors offer one-to-one or group classes?",
    a: "Our Indian math tutors offer both, one-to-one and small group classes. Each student gets personalised attention and lessons tailored to their level and learning needs.",
  },
  {
    q: "Can I book an online math tutor from India at Tuitioned?",
    a: "Yes. Simply click Claim Your Free Math Trial, share your child’s grade, curriculum, and topics, and we match you with a qualified Indian STEM math tutor for a live trial session.",
  },
  {
    q: "How much does online math tutor from India cost?",
    a: "Our affordable online math tutoring from India starts from $8/hour with transparent pricing, flexible lesson durations, and no hidden charges.",
  },
  {
    q: "Do you help with homework?",
    a: "Yes. Tutors assist with daily math homework, school assignments, problem sets, test revision, and real-time doubt resolution.",
  },
  {
    q: "Which curricula do your tutors support?",
    a: "Our tutors align instruction with US Common Core, Pre-Algebra, Algebra 1 & 2, Geometry, Trigonometry, Pre-Calculus, Calculus, AP & SAT math, as well as IB, IGCSE, CBSE, and ICSE.",
  },
  {
    q: "Are the classes live?",
    a: "Yes. Every lesson is conducted live via Zoom or Google Meet with interactive digital whiteboards, real-time problem-solving tools, and visual explanations.",
  },
  {
    q: "What devices does my child need to take online classes?",
    a: "A laptop, desktop computer, or tablet with a stable internet connection, webcam, and microphone to join Zoom or Google Meet sessions.",
  },
  {
    q: "Do you offer a free trial class?",
    a: "Yes. Before making any commitment, your child attends a free live trial class with your matched Indian math tutor so you can evaluate the teaching style first-hand.",
  },
  {
    q: "Can I change the tutor if needed?",
    a: "Yes. If you ever feel a different teaching style would suit your child better, our academic support team happily arranges a smooth tutor rematch.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function UsaMathTutorsPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeTopicTab, setActiveTopicTab] = useState<string>("all");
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
  const visibleTopics =
    activeTopicTab === "all"
      ? MATH_TOPICS
      : MATH_TOPICS.filter((t) => t.category === activeTopicTab);
  const visibleReviews = showAllReviews ? REVIEWS : REVIEWS.slice(0, 6);

  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
      {/* Shared Sticky Navbar */}
      <Navbar />

      {/* Dark Editorial Hero with Auto-Cycling Pixel-Grid Showcase */}
      <header className="relative overflow-hidden rounded-b-[40px] bg-dark pt-10 pb-16 text-white md:pt-14 md:pb-20">
        <div className="hero-dot-glow pointer-events-none absolute inset-0" />

        <div className="relative z-10 mx-auto w-full max-w-[1120px] px-5">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-medium text-[#aeb8b1]"
          >
            <a
              href="https://tuition-ed.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white"
            >
              Home
            </a>
            <span>»</span>
            <span className="text-lav">Math Tutors From India to USA</span>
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
                  USA · FROM $8/HR
                </span>
                <span>1-on-1 Live Math Classes from STEM Tutors</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="mt-4 mb-5 text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[52px]"
              >
                Expert Online Math Tutors from India to USA for{" "}
                <span className="font-serif italic font-normal text-lav">
                  1-on-1 Live Classes
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="mb-5 max-w-[650px] text-[15.5px] leading-relaxed text-[#c9d1cb]"
              >
                Tuitioned connects students in USA with online math tutors from
                India for personalized one-on-one lessons. Our Indian tutors
                support global curricula, build strong mathematical foundations,
                and help students improve accuracy, confidence, and academic
                performance.
              </motion.p>

              <motion.ul
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16 }}
                className="mb-7 grid grid-cols-1 gap-2.5 text-sm font-medium text-[#e4eae5] sm:grid-cols-2"
              >
                <li className="flex items-center gap-2">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-line bg-[#A3FF66] text-[11px] font-extrabold text-ink">
                    ✓
                  </span>
                  <span>Qualified Indian tutors From STEM Institutes</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-line bg-[#BAE6FD] text-[11px] font-extrabold text-ink">
                    ✓
                  </span>
                  <span>On demand doubt sessions (on selected plans)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-line bg-[#FBCFE8] text-[11px] font-extrabold text-ink">
                    ✓
                  </span>
                  <span>International curriculum-aligned lessons</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-line bg-[#FEF08A] text-[11px] font-extrabold text-ink">
                    ✓
                  </span>
                  <span>Flexible scheduling · From $8/hour</span>
                </li>
              </motion.ul>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.22 }}
                className="flex flex-wrap gap-3.5"
              >
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Claim Your Free Math Trial</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a className={btnLav} href="#topics-usa">
                  Explore Math Topics
                </a>
              </motion.div>
            </div>

            {/* Right Cycling Pixel-Grid Math Showcase */}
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
                <div className="relative flex h-44 items-center justify-center border-b-2 border-line bg-white p-4">
                  <img
                    src="/illustrations/mathematics-animate.svg"
                    alt="Online Class With Indian Math Tutor at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Online Class With Indian Math Tutor
                  </div>
                  <h2 className="mb-4 text-xl font-bold leading-snug tracking-tight">
                    DTU &amp; M.Sc. Certified STEM Mentors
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
                      4.9/5 Parent Rating · Trustindex Verified
                    </span>
                  </div>
                  <div className="rounded-xl border-[1.5px] border-line bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink">
                    {scene.subText} · <b>From $8/hour</b>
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
          Trusted by US Families Across EST, CST, MST &amp; PST Time Zones
        </div>
        <div className="relative flex overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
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

      {/* Learn Maths + Why Choose Online Math Tutors from India (Graph-Paper Canvas) */}
      <section className="py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-center gap-10 px-5 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-6"
          >
            <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Live Interactive Digital Classrooms
            </div>
            <h2 className="mb-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              Learn Maths with Professional{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Online Math Tutors in India
              </span>
            </h2>

            <div className="space-y-4 text-[15.5px] leading-relaxed text-muted">
              <p>
                Tuitioned&apos;s highly skilled{" "}
                <a
                  href="https://en.wikipedia.org/wiki/India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue underline underline-offset-2"
                >
                  Indian
                </a>{" "}
                math teachers deliver structured, live online lessons tailored
                to US student&apos;s grade level, school curriculum, and
                academic goals.
              </p>
              <p>
                Whether a student needs help with elementary math,{" "}
                <a
                  href="https://tuition-ed.com/k-12-tutoring/math/algebra/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue underline underline-offset-2"
                >
                  algebra
                </a>
                , geometry, or advanced calculus, our private online math tutors
                provide clear explanations and step-by-step guidance to improve
                problem solving and performance.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border-2 border-line bg-white p-5 shadow-[4px_4px_0_#16130f]">
              <div className="mb-3 flex items-center gap-2 text-sm font-bold text-ink">
                <Video className="h-4 w-4 text-[#FF4422]" />
                <span>Our live classes are conducted using:</span>
              </div>
              <ul className="grid grid-cols-1 gap-2 text-sm font-medium text-ink sm:grid-cols-2">
                <li className="rounded-lg bg-[#BAE6FD]/45 px-3 py-2">
                  ✓ Zoom and Google Meet
                </li>
                <li className="rounded-lg bg-[#A3FF66]/40 px-3 py-2">
                  ✓ Interactive digital whiteboards
                </li>
                <li className="rounded-lg bg-[#FEF08A]/60 px-3 py-2">
                  ✓ Real-time problem solving tools
                </li>
                <li className="rounded-lg bg-[#FBCFE8]/50 px-3 py-2">
                  ✓ Visual explanations for better clarity
                </li>
              </ul>
            </div>

            <div className="mt-7">
              <a
                className={btnCoral}
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Claim Your Free Math Trial</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>

          {/* Right Graph-Paper Multiplayer Canvas */}
          <div className="lg:col-span-6">
            <div className="bg-graph-paper relative overflow-hidden rounded-[24px] border-2 border-line p-6 shadow-[7px_7px_0_#16130f] sm:p-8">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="relative z-10 rounded-2xl border-2 border-line bg-[#FEF08A] p-5 shadow-[4px_4px_0_#16130f]"
              >
                <h3 className="mb-2 text-xl font-bold">
                  Why Choose Online Math Tutors from India
                </h3>
                <p className="mb-3 text-[14.5px] leading-relaxed text-ink/90">
                  US Parents and students choose Indian math tutors because of
                  their strong academic background, structured teaching methods,
                  and cost-effective tuition options.
                </p>
                <p className="text-[14.5px] leading-relaxed text-ink/85">
                  At Tuitioned, we enhance these strengths through a carefully
                  managed tutoring model that ensures consistency, quality, and
                  measurable learning progress.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: 0.1 }}
                className="relative z-20 mt-6 rounded-2xl border-2 border-line bg-white p-5 shadow-[4px_4px_0_#16130f]"
              >
                <div className="mb-3 text-xs font-extrabold uppercase tracking-wider text-muted">
                  Our Indian math tutors help students:
                </div>
                <ul className="space-y-2 text-sm font-semibold text-ink">
                  <li className="rounded-lg bg-[#A3FF66]/40 px-3 py-1.5">
                    ✓ Strengthen weak math concepts
                  </li>
                  <li className="rounded-lg bg-[#BAE6FD]/45 px-3 py-1.5">
                    ✓ Improve calculation accuracy
                  </li>
                  <li className="rounded-lg bg-[#FBCFE8]/50 px-3 py-1.5">
                    ✓ Build logical problem solving skills
                  </li>
                  <li className="rounded-lg bg-[#FEF08A]/65 px-3 py-1.5">
                    ✓ Prepare for school exams and competitive tests
                  </li>
                  <li className="rounded-lg bg-lav2 px-3 py-1.5">
                    ✓ Develop long term confidence in mathematics
                  </li>
                </ul>
              </motion.div>

              <motion.div
                animate={{ x: [0, 18, 4, 0], y: [0, -10, 8, 0] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                aria-hidden="true"
                className="pointer-events-none mt-5 flex items-center gap-1.5"
              >
                <MousePointer2 className="h-5 w-5 fill-[#FF4422] text-line" />
                <span className="rounded-full border-2 border-line bg-[#FF4422] px-3 py-1 text-xs font-bold text-white shadow-[2px_2px_0_#16130f]">
                  Online Class With Indian Math Tutor
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Expert Indian Math Tutors */}
      <section className="border-y-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                DTU Engineers &amp; Certified Educators
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
                Meet Our Expert{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Indian Math Tutors
                </span>
              </h2>
            </div>
            <a
              className={btnCoral}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Claim Your Free Math Trial</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {EXPERT_TUTORS.map((tutor, idx) => (
              <motion.div
                key={tutor.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className={`flex flex-col rounded-[22px] border-2 border-line p-6 shadow-[5px_5px_0_#16130f] transition-shadow hover:shadow-[8px_8px_0_#16130f] ${tutor.bg}`}
              >
                <div className="mb-4 flex items-center gap-4">
                  <img
                    src={tutor.image}
                    alt={`${tutor.name} - Online Math Tutor`}
                    className="h-16 w-16 rounded-2xl border-2 border-line object-cover shadow-[3px_3px_0_#16130f]"
                  />
                  <div>
                    <h3 className="text-2xl font-bold">{tutor.name}</h3>
                    <span
                      className="mt-1 inline-block rounded-full border border-line px-2.5 py-0.5 text-[11px] font-extrabold text-ink"
                      style={{ backgroundColor: tutor.pill }}
                    >
                      {tutor.expertise}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5 text-[14px] leading-relaxed text-ink/90">
                  <p>
                    <b className="text-ink">Qualifications:</b>{" "}
                    {tutor.qualifications}
                  </p>
                  <p>
                    <b className="text-ink">Academic Highlight:</b>{" "}
                    {tutor.highlight}
                  </p>
                  <p className="text-muted">
                    <b className="text-ink">Teaching Style:</b> {tutor.style}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Subjects and Math Topics Covered by Our Indian Tutors */}
      <section id="topics-usa" className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[620px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Foundational to Advanced Math
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
                Subjects and Math Topics Covered by Our{" "}
                <span className="font-serif italic font-normal">
                  Indian Tutors
                </span>
              </h2>
              <p className="text-[16.5px] leading-relaxed text-muted">
                Our tutors cover foundational to advanced math topics to ensure
                complete academic support.
              </p>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full border-2 border-line bg-white p-1.5 shadow-[4px_4px_0_#16130f]"
              role="tablist"
              aria-label="Math Topics"
            >
              {TOPIC_TABS.map((tab) => {
                const isActive = activeTopicTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTopicTab(tab.id)}
                    className={`relative cursor-pointer rounded-full px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="usaTopicPill"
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
              key={activeTopicTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {visibleTopics.map((topic, idx) => (
                <motion.div
                  key={topic.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: (idx % 4) * 0.04 }}
                  whileHover={{ y: -4 }}
                  className={`flex flex-col rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] transition-shadow hover:shadow-[7px_7px_0_#16130f] ${topic.bg}`}
                >
                  <span
                    className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full border-[1.5px] border-line px-2.5 py-0.5 text-[11px] font-extrabold text-ink"
                    style={{ backgroundColor: topic.pill }}
                  >
                    <Calculator className="h-3 w-3" />
                    Topic Track
                  </span>
                  <h3 className="mb-3 text-lg font-bold">{topic.title}</h3>
                  <ul className="space-y-1.5 text-sm font-medium text-ink/85">
                    {topic.bullets.map((b) => (
                      <li key={b.label} className="flex items-start gap-2">
                        <span className="text-[#FF4422]">•</span>
                        {b.href ? (
                          <a
                            href={b.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-blue underline underline-offset-2"
                          >
                            {b.label}
                          </a>
                        ) : (
                          <span>{b.label}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-9 flex flex-col items-start justify-between gap-4 rounded-2xl border-2 border-line bg-white p-6 shadow-[4px_4px_0_#16130f] sm:flex-row sm:items-center">
            <p className="text-[15.5px] font-semibold text-ink">
              Our Indian tutors help students improve understanding, speed,
              accuracy, and confidence in math.
            </p>
            <a
              className={`${btnCoral} shrink-0`}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Claim Your Free Math Trial</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* How Our Online Math Tutoring From India to USA Works */}
      <section className="border-y-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="max-w-[780px]">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              5-Step Matching &amp; Learning Process
            </div>
            <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              How Our Online Math Tutoring From India{" "}
              <span className="font-serif italic font-normal">
                to USA Works
              </span>
            </h2>
            <p className="text-[16.5px] leading-relaxed text-muted">
              We follow a step-by-step matching and learning process designed to
              deliver measurable results.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {HOW_STEPS.map((item, idx) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className={`group flex flex-col rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] transition-shadow hover:shadow-[7px_7px_0_#16130f] ${item.bg}`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-line bg-white text-xs font-extrabold shadow-[2px_2px_0_#16130f]">
                    {item.num}
                  </span>
                  <span className="rounded-full border-[1.5px] border-line bg-white px-2 py-0.5 text-[10px] font-bold uppercase">
                    Step {item.num}
                  </span>
                </div>
                <h3 className="mb-2 text-[16px] font-bold leading-snug">
                  {item.title}
                </h3>
                <p className="mb-4 text-[13.5px] leading-relaxed text-muted">
                  {item.desc}
                </p>
                <div className="mt-auto flex justify-end">
                  <ArrowRight className="h-4 w-4 text-ink transition-transform duration-200 group-hover:translate-x-1.5" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Our Indian Math Teacher the Right Fit */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Built for US Families
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                What Makes Our Indian Math Teacher the{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Right Fit
                </span>
              </h2>
            </div>
            <a
              className={btnCoral}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Claim Your Free Math Trial</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {RIGHT_FIT_PILLARS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${item.bg}`}
              >
                <BookOpen className="mb-3 h-5 w-5 text-[#FF4422]" />
                <h3 className="mb-2 text-base font-bold leading-snug">
                  {item.title}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-muted">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Tuitioned Different (Mint-Green Pixel Grid) + Affordable Pricing ($8/hr) */}
      <section className="border-y-2 border-line bg-lav2 py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-stretch gap-8 px-5 lg:grid-cols-12">
          {/* Layered Mint-Green Pixel-Grid Frame */}
          <div className="relative flex px-2 py-4 sm:px-5 sm:py-5 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              <div
                className="absolute inset-x-2 inset-y-1 rounded-3xl border-2 border-line/20"
                style={{
                  backgroundColor: "#d1fae5",
                  backgroundImage:
                    "linear-gradient(to right, rgba(16,185,129,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.22) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              />
              <div className="absolute -top-1 left-10 h-6 w-14 border border-line/20 bg-[#A3FF66]" />
              <div className="absolute -bottom-1 right-10 h-6 w-16 border border-line/20 bg-[#A3FF66]" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="relative z-10 flex w-full flex-col justify-between rounded-[22px] border-2 border-line bg-white p-7 shadow-[6px_6px_0_#16130f]"
            >
              <div>
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink">
                  <ShieldCheck className="h-4 w-4" />
                  Long-Term Academic Development
                </span>
                <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                  What Makes Tuitioned Different
                </h2>
                <p className="mb-5 text-[15px] leading-relaxed text-muted">
                  At Tuitioned, we focus on long-term academic development
                  rather than short-term problem solving. This ensures
                  consistent improvement and measurable results.
                </p>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {[
                    "Qualified STEM math tutors",
                    "Curriculum-aligned instruction",
                    "Interactive one-on-one live classes",
                    "Personalized learning plans",
                    "Regular progress reports",
                    "Parent communication support",
                    "Real-time doubt resolution",
                    "Structured revision methods",
                  ].map((adv) => (
                    <div
                      key={adv}
                      className="rounded-xl border border-line bg-cream px-3 py-2 text-xs font-bold text-ink"
                    >
                      ✔ {adv}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Pricing Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.08 }}
            className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-[#FEF08A] p-7 shadow-[6px_6px_0_#16130f] lg:col-span-5"
          >
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold">
                <DollarSign className="h-3.5 w-3.5 text-[#FF4422]" />
                Affordable Pricing
              </span>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight">
                Affordable Pricing with{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Flexible Scheduling
                </span>
              </h2>
              <p className="mb-4 text-[15px] leading-relaxed text-ink/85">
                Our tutoring model supports students with different budgets and
                time zone requirements, making quality math tutoring accessible
                worldwide.
              </p>

              <ul className="mb-6 space-y-2 text-sm font-semibold text-ink">
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0 text-[#FF4422]" />
                  <span>Flexible scheduling across global time zones</span>
                </li>
                <li className="flex items-center gap-2">
                  <Award className="h-4 w-4 shrink-0 text-[#FF4422]" />
                  <span>Weekend and weekday availability</span>
                </li>
                <li className="flex items-center gap-2">
                  <Award className="h-4 w-4 shrink-0 text-[#FF4422]" />
                  <span>Customized lesson durations</span>
                </li>
                <li className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 shrink-0 text-[#FF4422]" />
                  <span>Affordable tutoring starting from $8/hour</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#FF4422]" />
                  <span>Transparent pricing with no hidden charges</span>
                </li>
              </ul>
            </div>

            <a
              className={`${btnCoral} w-full`}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Claim Your Free Math Trial</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Our Reviews | 4.9 Ratings (Verified by Trustindex) */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border-2 border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold">
                <Star className="h-3.5 w-3.5 fill-ink text-ink" />
                <span>Verified by Trustindex · 4.9 Ratings</span>
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
                Our Reviews{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  4.9 / 5.0
                </span>
              </h2>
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
              <motion.div
                key={`${review.name}-${review.date}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                className={`flex flex-col justify-between rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${review.bg}`}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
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
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blue Graph-Paper Collaborative Document Closing CTA */}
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
                USA Free Math Trial
              </div>
              <span className="hidden rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[10px] font-extrabold sm:inline-block">
                From $8/hour
              </span>
            </div>

            <div className="relative px-6 py-10 text-center sm:px-12 sm:py-12">
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
                Step-by-Step Instruction &amp; Guidance
              </span>

              <h2 className="mx-auto max-w-[700px] text-2xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl">
                Connect with a Top Online Math Tutor{" "}
                <span className="inline-block bg-[#FF4422] px-2.5 py-0.5 text-white">
                  from India
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-[600px] text-[15.5px] leading-relaxed text-muted">
                With online math tutors at Tuitioned, students get the
                opportunity to learn using step-by-step instruction and
                guidance. From foundational math to advanced problem solving,
                our tutors help students achieve their academic goals.
              </p>

              <div className="mx-auto mt-5 grid max-w-[540px] grid-cols-1 gap-2.5 text-left text-xs font-bold text-ink sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-cream px-3 py-2">
                  ✓ Students receive personalized lessons
                </div>
                <div className="rounded-xl border border-line bg-cream px-3 py-2">
                  ✓ Tutors explain complex topics step-by-step
                </div>
                <div className="rounded-xl border border-line bg-cream px-3 py-2">
                  ✓ Progress is monitored regularly
                </div>
                <div className="rounded-xl border border-line bg-cream px-3 py-2">
                  ✓ Confidence improves over time
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Book Your Free Trial Today</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link className={btnLav} href="/">
                  Back to Home
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="border-t-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="text-center">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Common Questions
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              Frequently Asked{" "}
              <span className="font-serif italic font-normal">Questions</span>
            </h2>
          </div>

          <div className="mx-auto mt-9 max-w-[780px] space-y-3">
            {USA_FAQS.map((faq, index) => {
              const isOpen = openFaqs.includes(index);
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-[14px] border-2 border-line bg-cream shadow-[3px_3px_0_#16130f]"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    type="button"
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-ink"
                  >
                    <span>{faq.q}</span>
                    <i
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-line text-base not-italic leading-none transition-all ${
                        isOpen ? "rotate-45 bg-[#A3FF66]" : "bg-white"
                      }`}
                    >
                      +
                    </i>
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
                        <div className="px-5 pb-4 text-[15px] leading-relaxed text-muted">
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
                offer private tuitions in USA, UK, Canada, Australia, and UAE.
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
                    India: Sec-5, Dwarka, New Delhi 110045 · US: 1178 Broadway,
                    3rd Floor #3154, New York, NY 10001
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="mb-3 font-bold text-white">
                Online Math Subjects
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a
                    href="https://tuition-ed.com/k-12-tutoring/math/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline"
                  >
                    Online Math Tutors
                  </a>
                </li>
                <li>
                  <a
                    href="https://tuition-ed.com/k-12-tutoring/math/algebra/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline"
                  >
                    Online Algebra Tutors
                  </a>
                </li>
                <li>
                  <a
                    href="https://tuition-ed.com/k-12-tutoring/math/algebra-1/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline"
                  >
                    Online Algebra 1 Tutors
                  </a>
                </li>
                <li>
                  <a
                    href="https://tuition-ed.com/k-12-tutoring/math/algebra-2/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline"
                  >
                    Online Algebra 2 Tutors
                  </a>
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
              <h4 className="mb-3 font-bold text-white">Quick Links</h4>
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
