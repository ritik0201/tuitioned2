"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  MousePointer2,
  Calculator,
  Award,
  CheckCircle2,
  GraduationCap,
  Users,
  UserCheck,
  TrendingUp,
  Star,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "alg2-lime",
    gridBg: "#A3FF66",
    pillText: "95% Parents Satisfaction",
    subText: "1:1 Private & Small Group Algebra 2 Classes",
    cursorText: "4.9 Average Rating",
    cursorBg: "#FF4422",
  },
  {
    id: "alg2-pink",
    gridBg: "#FBCFE8",
    pillText: "87% STEM Tutors",
    subText: "Standard, Honors, Common Core & Advanced",
    cursorText: "Algebra 2 & Trig",
    cursorBg: "#1f4fff",
  },
  {
    id: "alg2-sky",
    gridBg: "#BAE6FD",
    pillText: "Free Algebra 2 Demo",
    subText: "Homework help, test prep & weekly guidance",
    cursorText: "USA High School Math",
    cursorBg: "#7c3aed",
  },
] as const;

const MARQUEE_ITEMS = [
  "95% PARENTS SATISFACTION",
  "4.9 AVERAGE RATING",
  "87% TUTORS FROM STEM BACKGROUNDS",
  "1:1 & SMALL GROUP ALGEBRA 2",
  "HONORS & COMMON CORE PATHWAYS",
  "QUADRATICS · POLYNOMIALS · LOGS",
  "SEQUENCES · MATRICES · COMPLEX NUMBERS",
  "ALGEBRA 2 & TRIGONOMETRY",
  "FREE TRIAL BEFORE COMMITTING",
];

const WHY_CHOOSE_ITEMS = [
  { text: "Online Algebra 2 tutoring across the USA", bg: "bg-[#A3FF66]/40" },
  {
    text: "1 to 1 private tutoring and small group classes",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    text: "STEM tutors with bachelor’s and postgraduate qualifications",
    bg: "bg-[#FEF08A]/65",
  },
  {
    text: "Help with homework, quizzes, tests, and long-term understanding",
    bg: "bg-[#FBCFE8]/50",
  },
  {
    text: "Support for standard, honors, Common Core, and advanced Algebra 2",
    bg: "bg-lav2",
  },
  {
    text: "A free trial before committing to regular classes",
    bg: "bg-[#a7f3d0]/45",
  },
] as const;

const ONE_ON_ONE_LIST = [
  "personalized pacing",
  "targeted help with weak areas",
  "more time to ask questions",
  "direct support with assignments and exam prep",
  "a lesson plan built around their course and goals",
] as const;

const SMALL_GROUP_LIST = [
  "guided instruction in a structured setting",
  "learning alongside peers",
  "regular support with core Algebra 2 topics",
  "an engaging online classroom experience",
] as const;

const HELP_WITH_LIST = [
  { label: "Regular algebra 2 curriculum teaching", bg: "bg-[#A3FF66]/40" },
  { label: "Algebra 2 homework help", bg: "bg-[#BAE6FD]/45" },
  { label: "Test and quiz preparation", bg: "bg-[#FEF08A]/65" },
  { label: "Weekly lesson support", bg: "bg-[#FBCFE8]/50" },
  { label: "Step-by-step problem solving", bg: "bg-lav2" },
  { label: "Review of class material", bg: "bg-[#a7f3d0]/45" },
  { label: "Honors and advanced coursework", bg: "bg-[#A3FF66]/40" },
  { label: "Common Core Algebra 2 support", bg: "bg-[#BAE6FD]/45" },
  { label: "Algebra 2 and trigonometry topics", bg: "bg-[#FEF08A]/65" },
] as const;

const TOPIC_TABS = [
  { id: "all", label: "All 8 Units" },
  { id: "functions-eq", label: "Functions & Equations" },
  { id: "poly-rat", label: "Polynomials & Rationals" },
  { id: "exp-trig", label: "Logs, Series & Trig" },
] as const;

type TopicTab = (typeof TOPIC_TABS)[number]["id"];

type Algebra2Topic = {
  id: string;
  filterKey: Exclude<TopicTab, "all">;
  title: string;
  desc: string;
  bg: string;
  pill: string;
};

const ALGEBRA2_TOPICS: Algebra2Topic[] = [
  {
    id: "functions-graphing",
    filterKey: "functions-eq",
    title: "Functions and Graphing",
    desc: "Our tutors help students understand how to evaluate, interpret, compare, and graph different types of functions with greater confidence.",
    bg: "bg-[#FEF08A]/65",
    pill: "#FEF08A",
  },
  {
    id: "linear-quadratic",
    filterKey: "functions-eq",
    title: "Linear and Quadratic Equations",
    desc: "We provide support with solving equations, graphing parabolas, and building a stronger understanding of quadratic relationships.",
    bg: "bg-[#A3FF66]/40",
    pill: "#A3FF66",
  },
  {
    id: "polynomials-factoring",
    filterKey: "poly-rat",
    title: "Polynomials and Factoring",
    desc: "Our tutors guide students through polynomial operations, factoring strategies, and equation-solving methods in a clear and structured way.",
    bg: "bg-[#BAE6FD]/45",
    pill: "#BAE6FD",
  },
  {
    id: "rational-radical",
    filterKey: "poly-rat",
    title: "Rational Expressions and Radical Equations",
    desc: "We help students improve accuracy and problem-solving skills in topics that often feel confusing or overwhelming in class.",
    bg: "bg-[#FBCFE8]/50",
    pill: "#FBCFE8",
  },
  {
    id: "exponents-logs",
    filterKey: "exp-trig",
    title: "Exponents, Logarithms, and Exponential Functions",
    desc: "Our tutors break down exponential growth and decay, logarithmic rules, and function behavior into simpler, easier-to-follow steps.",
    bg: "bg-lav2",
    pill: "#d9c9ff",
  },
  {
    id: "sequences-matrices",
    filterKey: "exp-trig",
    title: "Sequences, Series, and Matrices",
    desc: "Students receive guided support in advanced Algebra 2 units through clear instruction, worked examples, and focused practice.",
    bg: "bg-[#a7f3d0]/45",
    pill: "#a7f3d0",
  },
  {
    id: "complex-numbers",
    filterKey: "exp-trig",
    title: "Complex Numbers and Advanced Problem Solving",
    desc: "We help students build stronger conceptual understanding in higher-level Algebra 2 topics that require deeper reasoning and accuracy.",
    bg: "bg-[#BAE6FD]/45",
    pill: "#BAE6FD",
  },
  {
    id: "trig",
    filterKey: "exp-trig",
    title: "Algebra 2 and Trigonometry",
    desc: "If a student’s course includes trigonometry, our tutors can help connect Algebra 2 concepts with trig functions, graphs, and identities.",
    bg: "bg-[#FEF08A]/65",
    pill: "#FEF08A",
  },
];

const REAL_NEEDS_CARDS = [
  {
    title: "Online Algebra 2 Homework Help",
    desc: "When assignments become frustrating or time-consuming, Tuitioned’s tutors provide clear, step-by-step homework support that helps students complete their work accurately while strengthening understanding.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    title: "Algebra 2 Test Prep and Exam Support",
    desc: "Our tutors help students prepare for quizzes and tests with focused review, guided practice, and support in the topics most likely to affect classroom performance.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    title: "Tutoring for Honors and Advanced Algebra 2",
    desc: "For students in faster-paced or more challenging classes, Tuitioned provides higher-level Algebra 2 support designed to match the pace and difficulty of honors and advanced coursework.",
    bg: "bg-[#FEF08A]/65",
  },
  {
    title: "Weekly Algebra 2 Tutoring",
    desc: "For students who need ongoing help, weekly tutoring provides consistent academic support, reinforces classroom lessons, and helps prevent small learning gaps from turning into bigger struggles later in the course.",
    bg: "bg-[#FBCFE8]/50",
  },
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    num: "01",
    title: "Book a Free Trial",
    desc: "Start by booking a free trial so we can understand the student’s current level, course expectations, and goals.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    num: "02",
    title: "Choose the Right Format",
    desc: "Based on the student’s needs, we recommend either 1:1 tutoring or a small group class.",
    bg: "bg-[#FBCFE8]/45",
  },
  {
    num: "03",
    title: "Start Live Online Sessions",
    desc: "Students join live online Algebra 2 sessions focused on homework help, concept review, test prep, and long-term skill building.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    num: "04",
    title: "Build Understanding and Confidence",
    desc: "With consistent support, students improve their grasp of Algebra 2 topics and become more confident in class.",
    bg: "bg-[#FEF08A]/60",
  },
] as const;

const LONG_TERM_OUTCOMES = [
  "improve classroom performance",
  "reduce homework stress",
  "strengthen weak foundations",
  "prepare more effectively for quizzes and tests",
  "build confidence in math courses",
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

const ALGEBRA2_FAQS = [
  {
    q: "What does an Algebra 2 tutor help with?",
    a: "Our Algebra 2 tutors help with regular curriculum teaching, daily homework, test and quiz preparation, weekly lesson support, step-by-step problem solving, honors and advanced coursework, Common Core Algebra 2, and Algebra 2 & trigonometry topics.",
  },
  {
    q: "What is the cost of the algebra 2 sessions?",
    a: "Tuitioned offers transparent, affordable hourly plans (with algebra tutoring starting at $15/hr), flexible 1:1 and small group options, and a free trial class before committing to regular lessons.",
  },
  {
    q: "Do you offer private online Algebra 2 tutoring?",
    a: "Yes. Students can work 1-on-1 with a private Algebra 2 tutor online with personalized pacing, targeted help on weak areas, and a custom lesson plan built around their course and goals.",
  },
  {
    q: "Are your tutors qualified?",
    a: "Yes. 87% of our tutors come from STEM backgrounds and hold bachelor’s and postgraduate qualifications. They are selected for subject strength, teaching ability, and familiarity with U.S. high school Algebra 2 coursework.",
  },
  {
    q: "Can Tuitioned help with Algebra 2 homework?",
    a: "Yes. Students can bring homework questions, recent test topics, or current class chapters to each session for clear, step-by-step guidance that builds independent understanding.",
  },
  {
    q: "Do your tutors help with honors and advanced Algebra 2?",
    a: "Yes. We support standard, honors, Common Core, and advanced Algebra 2 coursework, matching the pace and depth of accelerated high school classes.",
  },
  {
    q: "Is your online Algebra 2 tutoring available in the United States?",
    a: "Yes. Tuitioned provides online Algebra 2 tutoring across the USA in flexible time slots designed around school schedules and extracurricular commitments.",
  },
  {
    q: "Can I try a class before enrolling?",
    a: "Yes. You can book a free trial demo session before committing to regular classes so we can assess the student’s current level and recommend either 1:1 tutoring or a small group class.",
  },
  {
    q: "Do you offer online Algebra 2 tutoring for high school students?",
    a: "Yes. Our Algebra 2 tutoring is tailored specifically for high school students across standard, honors, Common Core, and advanced pathways.",
  },
  {
    q: "Can I get an online Algebra 2 tutor for 10th grade?",
    a: "Yes. Many 10th-grade students take Algebra 2 (or Honors Algebra 2) and work with our tutors weekly for homework support, chapter mastery, and exam prep.",
  },
  {
    q: "Do you offer an online Algebra 2 tutor for 11th grade or 12th grade?",
    a: "Yes. Whether your student is taking Algebra 2 in 11th or 12th grade or strengthening weak foundations before Pre-Calculus and Calculus, our tutors adapt to their grade and syllabus.",
  },
  {
    q: "Do you help with Algebra 2 and trigonometry?",
    a: "Yes. If your student’s Algebra 2 course includes trigonometry, our tutors connect Algebra 2 concepts with trig functions, graphs, and identities.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function Algebra2TutorsPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeTopicTab, setActiveTopicTab] = useState<TopicTab>("all");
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
      ? ALGEBRA2_TOPICS
      : ALGEBRA2_TOPICS.filter((t) => t.filterKey === activeTopicTab);
  const visibleReviews = showAllReviews ? REVIEWS : REVIEWS.slice(0, 6);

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
            <Link href="/math" className="underline hover:text-white">
              Online Math Tutors
            </Link>
            <span>»</span>
            <Link href="/math/algebra" className="underline hover:text-white">
              Online Algebra Tutors
            </Link>
            <span>»</span>
            <span className="text-lav">Online Algebra 2 Tutoring</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]"
              >
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  95% SATISFACTION
                </span>
                <span>4.9 Average Rating · 87% STEM Tutors</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="mt-4 mb-5 text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[52px]"
              >
                Online{" "}
                <span className="font-serif italic font-normal text-lav">
                  Algebra 2 Tutoring
                </span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="mb-6 max-w-[650px] space-y-3 text-[15.5px] leading-relaxed text-[#c9d1cb]"
              >
                <p>
                  Tuitioned offers online Algebra 2 tutoring by qualified STEM
                  Algebra tutors. Our tutors provide clear instruction,
                  step-by-step explanations, and personalized lessons.
                </p>
                <p>
                  Whether you need help with homework, test preparation,
                  difficult concepts, or weekly support throughout the school
                  year, Tuitioned offers 1:1 and small group Algebra 2 classes
                  designed around the student&apos;s level, learning style and
                  school curriculum.
                </p>
                <p>
                  Our tutors hold bachelor&apos;s and postgraduate
                  qualifications, and come from STEM backgrounds making it
                  easier for students to get structured, high-quality help in a
                  challenging subject. Book a free trial and see how private
                  algebra 2 tutoring can help you with challenging topics or
                  homework help.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.2 }}
                className="flex flex-wrap gap-3.5"
              >
                <a
                  className={btnCoral}
                  href="https://tuition-ed.com/book-a-free-trial/?course_name=Algebra"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Connect With Algebra Tutor</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  className={btnLav}
                  href="https://tuition-ed.com/book-a-free-trial/?course_name=Algebra"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book A Demo Algebra 2 Class
                </a>
              </motion.div>
            </div>

            {/* Right Cycling Pixel-Grid Showcase */}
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
                    alt="Online Algebra 2 Tutoring at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    STEM-Led High School Math
                  </div>
                  <h2 className="mb-4 text-xl font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <div className="mb-4 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl border border-line bg-[#A3FF66]/45 px-2 py-2">
                      <b className="block text-base font-extrabold text-ink">
                        95%
                      </b>
                      <span className="text-[10px] font-bold text-muted">
                        Satisfaction
                      </span>
                    </div>
                    <div className="rounded-xl border border-line bg-[#FEF08A]/70 px-2 py-2">
                      <b className="block text-base font-extrabold text-ink">
                        4.9★
                      </b>
                      <span className="text-[10px] font-bold text-muted">
                        Avg Rating
                      </span>
                    </div>
                    <div className="rounded-xl border border-line bg-[#BAE6FD]/55 px-2 py-2">
                      <b className="block text-base font-extrabold text-ink">
                        87%
                      </b>
                      <span className="text-[10px] font-bold text-muted">
                        STEM Grads
                      </span>
                    </div>
                  </div>
                  <div className="rounded-xl border-[1.5px] border-line bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink">
                    1:1 &amp; Small Group · <b>Free Trial Included</b>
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
          Trusted by US High School Families · Standard, Honors &amp; Common Core Algebra 2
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

      {/* Why Choose Tuitioned for Algebra 2 Tutoring */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-[700px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Flexible Online Format
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                Why Choose Tuitioned for{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Algebra 2 Tutoring
                </span>
              </h2>
              <p className="text-[16px] leading-relaxed text-muted">
                Choose Tuitioned because students receive lessons from qualified
                math tutors in a flexible online format that fits real school
                demands. With Tuitioned, students get:
              </p>
            </div>
            <a
              className={`${btnCoral} shrink-0`}
              href="https://tuition-ed.com/book-a-free-trial/?course_name=Algebra"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Book A Demo Algebra 2 Class</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <motion.div
                key={item.text}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: (idx % 3) * 0.04 }}
                whileHover={{ y: -3 }}
                className={`flex items-start gap-3 rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${item.bg}`}
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border-[1.5px] border-line bg-white text-xs font-extrabold">
                  ✓
                </span>
                <p className="text-sm font-bold leading-snug text-ink">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Private Algebra 2 Tutoring That Matches the Student's Needs (1:1 vs Small Group) */}
      <section className="border-y-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[780px]">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Choose Your Learning Format
            </div>
            <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              Private Algebra 2 Tutoring That Matches the{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Student&apos;s Needs
              </span>
            </h2>
            <p className="mb-3 text-[15.5px] leading-relaxed text-muted">
              Every student needs a different kind of support in Algebra 2.
              Some need help catching up after falling behind. Others need
              regular weekly guidance to stay on top of classwork, prepare for
              tests, or strengthen weak foundations before moving into more
              advanced math.
            </p>
            <p className="text-[15.5px] leading-relaxed text-ink/90">
              At Tuitioned, students can work with a private Algebra 2 tutor
              online for individualized instruction, or join an Algebra 2 class
              for guided learning in a collaborative setting.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* 1:1 Algebra 2 Tutoring */}
            <div className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-[#FEF08A]/70 p-7 shadow-[6px_6px_0_#16130f] sm:p-8">
              <div>
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                  <UserCheck className="h-3.5 w-3.5 text-[#FF4422]" />
                  Individualized 1-on-1 Format
                </span>
                <h3 className="mb-2 text-2xl font-bold sm:text-3xl">
                  1:1 Algebra 2 Tutoring
                </h3>
                <p className="mb-5 text-[15px] text-ink/85">
                  Our 1 on 1 online Algebra 2 tutoring is ideal for students who
                  need:
                </p>

                <ul className="mb-6 space-y-2.5 text-sm font-semibold text-ink">
                  {ONE_ON_ONE_LIST.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-line/30 bg-white/90 px-4 py-2.5"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4422]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                className={`${btnCoral} w-full`}
                href="https://tuition-ed.com/book-a-free-trial/?course_name=Algebra"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Book A Free DEMO Session</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            {/* Small Group Algebra 2 Classes */}
            <div className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-[#BAE6FD]/50 p-7 shadow-[6px_6px_0_#16130f] sm:p-8">
              <div>
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                  <Users className="h-3.5 w-3.5 text-[#FF4422]" />
                  Collaborative Peer Format
                </span>
                <h3 className="mb-2 text-2xl font-bold sm:text-3xl">
                  Small Group Algebra 2 Classes
                </h3>
                <p className="mb-5 text-[15px] text-ink/85">
                  Our small group Algebra 2 classes are a strong option for
                  students who benefit from:
                </p>

                <ul className="mb-6 space-y-2.5 text-sm font-semibold text-ink">
                  {SMALL_GROUP_LIST.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-line/30 bg-white/90 px-4 py-2.5"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4422]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                className={`${btnLav} w-full`}
                href="https://tuition-ed.com/book-a-free-trial/?course_name=Algebra"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Book A Free DEMO Session</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* What Our Online Algebra 2 Tutors Help With + Algebra 2 Topics */}
      <section id="algebra2-topics" className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          {/* Help With */}
          <div className="mb-16 rounded-[26px] border-2 border-line bg-white p-7 shadow-[7px_7px_0_#16130f] sm:p-9">
            <div className="mb-6 max-w-[740px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Academic Challenges That Matter Most
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                What Our Online Algebra 2{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Tutors Help With
                </span>
              </h2>
              <p className="text-[15.5px] leading-relaxed text-muted">
                Tuitioned supports students with the academic challenges that
                matter most in Algebra 2. Our tutors help with:
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {HELP_WITH_LIST.map((item) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-2.5 rounded-xl border border-line px-4 py-3 text-sm font-bold text-ink ${item.bg}`}
                >
                  <span className="text-[#FF4422]">✓</span>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            <p className="mt-6 text-[15px] font-semibold text-ink/90">
              Our goal is not just to help students finish the next assignment.
              We help them understand the method behind the math so they can
              solve similar problems more independently over time.
            </p>
          </div>

          {/* Algebra 2 Topics */}
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[640px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                High School Algebra 2 Curriculum
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                Algebra 2 Topics Our{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Tutors Cover
                </span>
              </h2>
              <p className="text-[15.5px] leading-relaxed text-muted">
                At Tuitioned, our online Algebra 2 tutors support students
                across the key topics commonly taught in high school Algebra 2
                curriculums.
              </p>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full border-2 border-line bg-white p-1.5 shadow-[4px_4px_0_#16130f]"
              role="tablist"
              aria-label="Algebra 2 Topic Units"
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
                        layoutId="alg2TopicPill"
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
              {visibleTopics.map((topic) => (
                <div
                  key={topic.id}
                  className={`flex flex-col rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${topic.bg}`}
                >
                  <span
                    className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full border-[1.5px] border-line px-2.5 py-0.5 text-[11px] font-extrabold text-ink"
                    style={{ backgroundColor: topic.pill }}
                  >
                    <Calculator className="h-3 w-3" />
                    Algebra 2 Unit
                  </span>
                  <h3 className="mb-2 text-lg font-bold leading-snug">
                    {topic.title}
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-ink/85">
                    {topic.desc}
                  </p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-9 flex flex-col items-start justify-between gap-4 rounded-2xl border-2 border-line bg-white p-6 shadow-[4px_4px_0_#16130f] sm:flex-row sm:items-center">
            <p className="text-[15.5px] font-semibold text-ink">
              Whether your student needs help with a specific chapter or ongoing
              support throughout the school year, our tutors provide clear
              explanations and guided practice.
            </p>
            <a
              className={`${btnCoral} shrink-0`}
              href="https://tuition-ed.com/book-a-free-trial/?course_name=Algebra"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Connect With Algebra Tutor</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* Algebra 2 Tutoring Designed For Real Student's Needs + Qualified STEM Tutors */}
      <section className="border-y-2 border-line bg-lav2 py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-[740px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Right Support at the Right Time
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                Algebra 2 Tutoring Designed For{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Real Student&apos;s Needs
                </span>
              </h2>
              <p className="text-[15.5px] leading-relaxed text-muted">
                Tuitioned offers online Algebra 2 tutoring for students who need
                targeted academic support, whether that means immediate homework
                help, exam preparation, or ongoing weekly lessons.
              </p>
            </div>
            <a
              className={`${btnCoral} shrink-0`}
              href="https://tuition-ed.com/book-a-free-trial/?course_name=Algebra"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Connect With Algebra Tutor</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="mb-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {REAL_NEEDS_CARDS.map((card) => (
              <div
                key={card.title}
                className={`rounded-[22px] border-2 border-line p-6 shadow-[5px_5px_0_#16130f] ${card.bg}`}
              >
                <h3 className="mb-2 text-xl font-bold">{card.title}</h3>
                <p className="text-[14.5px] leading-relaxed text-ink/90">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Qualified STEM Tutors + Long-Term Success */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-white p-7 shadow-[6px_6px_0_#16130f] lg:col-span-6">
              <div>
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink">
                  <Award className="h-3.5 w-3.5" />
                  87% STEM Backgrounds
                </span>
                <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                  Qualified STEM Tutors for Online Algebra 2 Support
                </h2>
                <p className="mb-4 text-[15px] leading-relaxed text-muted">
                  Tuitioned&apos;s Algebra 2 lessons are delivered by STEM
                  tutors with bachelor&apos;s and postgraduate qualifications.
                  Students receive subject-focused academic support from tutors
                  who understand how to explain complex math in a clearer, more
                  manageable way.
                </p>
                <ul className="mb-5 space-y-2 text-sm font-semibold text-ink">
                  <li className="flex items-start gap-2 rounded-xl bg-cream px-3.5 py-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4422]" />
                    <span>
                      Tutors are selected based on subject strength, teaching
                      ability, and experience supporting school-age learners.
                    </span>
                  </li>
                  <li className="flex items-start gap-2 rounded-xl bg-cream px-3.5 py-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4422]" />
                    <span>
                      Tutors are familiar with U.S. high school Algebra 2
                      coursework, including honors and Common Core pathways.
                    </span>
                  </li>
                </ul>
                <p className="mb-6 text-sm font-medium text-muted">
                  This combination of academic knowledge and personalized
                  instruction helps students strengthen both skills and
                  confidence.
                </p>
              </div>
              <a
                className={btnCoral}
                href="https://tuition-ed.com/book-a-free-trial/?course_name=Algebra"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Book Your Free Trial Session</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            <div className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-[#FEF08A] p-7 shadow-[6px_6px_0_#16130f] lg:col-span-6">
              <div>
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                  <TrendingUp className="h-3.5 w-3.5 text-[#FF4422]" />
                  Long-Term Progress &amp; Success
                </span>
                <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                  Online Algebra 2 Lessons That Support Long-Term Success
                </h2>
                <p className="mb-4 text-[15px] leading-relaxed text-ink/85">
                  At Tuitioned, our online Algebra 2 lessons are designed to do
                  more than help students finish tonight&apos;s homework. We
                  focus on helping students build lasting understanding,
                  stronger problem-solving skills, and greater confidence in
                  math.
                </p>
                <div className="mb-2 text-xs font-extrabold uppercase tracking-wider text-ink/80">
                  With consistent support, students can:
                </div>
                <ul className="mb-5 space-y-2 text-sm font-bold text-ink">
                  {LONG_TERM_OUTCOMES.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2"
                    >
                      <span className="text-[#FF4422]">✓</span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
                <p className="mb-6 text-sm font-semibold text-ink/85">
                  That means our tutoring supports not only short-term academic
                  needs, but also long-term progress and success in math.
                </p>
              </div>
              <a
                className={btnCoral}
                href="https://tuition-ed.com/book-a-free-trial/?course_name=Algebra1"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Get Started with Algebra 2 Tutoring</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How Online Algebra 2 Tutoring Works */}
      <section className="bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Getting Started With Tuitioned Is Simple
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
                How Online Algebra 2{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Tutoring Works
                </span>
              </h2>
            </div>
            <a
              className={`${btnCoral} shrink-0`}
              href="https://tuition-ed.com/book-a-free-trial/?course_name=Algebra1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Book a Free Algebra 2 Tutoring Class</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((item, idx) => (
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
                  <span className="rounded-full border-[1.5px] border-line bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase">
                    Step {item.num}
                  </span>
                </div>
                <h3 className="mb-2 text-lg font-bold leading-snug">
                  {item.title}
                </h3>
                <p className="mb-4 text-[14px] leading-relaxed text-muted">
                  {item.desc}
                </p>
                <div className="mt-auto flex justify-end">
                  <ArrowRight className="h-4 w-4 text-ink transition-transform duration-200 group-hover:translate-x-1.5" />
                </div>
              </motion.div>
            ))}
          </div>

          <p className="mt-7 rounded-2xl border-2 border-line bg-cream p-5 text-center text-sm font-bold text-ink shadow-[4px_4px_0_#16130f]">
            Students can bring homework questions, recent test topics, or
            current class chapters to each session.
          </p>
        </div>
      </section>

      {/* Loved by Students and Parents | 4.9 Ratings (Verified by Trustindex) */}
      <section className="border-t-2 border-line py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border-2 border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold">
                <Star className="h-3.5 w-3.5 fill-ink text-ink" />
                <span>Verified by Trustindex · 4.9 Ratings</span>
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
                Loved by Students and Parents{" "}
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

      {/* Blue Graph-Paper Closing CTA */}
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
                Free Algebra 2 Trial
              </div>
              <span className="hidden rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[10px] font-extrabold sm:inline-block">
                1:1 &amp; Small Group
              </span>
            </div>

            <div className="relative px-6 py-10 text-center sm:px-12 sm:py-12">
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-[#FF4422]" />
                95% Parents Satisfaction · 4.9★ Rated
              </span>

              <h2 className="mx-auto max-w-[700px] text-2xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl">
                Build Lasting Mastery in{" "}
                <span className="inline-block bg-[#FF4422] px-2.5 py-0.5 text-white">
                  Algebra 2 &amp; Trigonometry
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-[600px] text-[15.5px] leading-relaxed text-muted">
                Book a free Algebra 2 demo class today, bring your current
                homework or test topics, and find the ideal 1:1 or small group
                fit.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <a
                  className={btnCoral}
                  href="https://tuition-ed.com/book-a-free-trial/?course_name=Algebra1"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Get Started with Algebra 2 Tutoring</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link className={btnLav} href="/math/algebra">
                  Explore All Algebra Programs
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
              Algebra 2 Answers
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              Frequently Asked Questions About{" "}
              <span className="font-serif italic font-normal">
                Algebra 2 Tutoring
              </span>
            </h2>
          </div>

          <div className="mx-auto mt-9 max-w-[780px] space-y-3">
            {ALGEBRA2_FAQS.map((faq, index) => {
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
