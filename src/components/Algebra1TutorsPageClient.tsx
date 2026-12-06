"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  MousePointer2,
  ShieldCheck,
  Calculator,
  Award,
  CheckCircle2,
  GraduationCap,
  Target,
  TrendingUp,
  UserCheck,
  FileText,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "alg1-lime",
    gridBg: "#A3FF66",
    pillText: "Same Tutor Every Week",
    subText: "Dedicated 1-on-1 Algebra 1 Tutor",
    cursorText: "Middle & High School",
    cursorBg: "#FF4422",
  },
  {
    id: "alg1-pink",
    gridBg: "#FBCFE8",
    pillText: "Custom Worksheets & Practice",
    subText: "Equations, Graphing, Systems & Quadratics",
    cursorText: "Curriculum-Aligned",
    cursorBg: "#1f4fff",
  },
  {
    id: "alg1-sky",
    gridBg: "#BAE6FD",
    pillText: "Free Consultation & Demo",
    subText: "Homework help, quizzes, tests & parent updates",
    cursorText: "STEM Graduate Tutors",
    cursorBg: "#7c3aed",
  },
] as const;

const HERO_BADGES = [
  "Expert Algebra Tutors with STEM Background",
  "Free Consultation or Assessment",
  "Same Tutor Every Week",
  "Curriculum-Aligned Algebra 1 Support",
  "Homework Help, Test Prep and Practice Support",
  "Flexible Online Scheduling",
  "Parent Progress Updates",
] as const;

const MARQUEE_ITEMS = [
  "EXPERT STEM ALGEBRA TUTORS",
  "SAME TUTOR EVERY WEEK",
  "FREE CONSULTATION OR ASSESSMENT",
  "LINEAR EQUATIONS & FUNCTIONS",
  "SYSTEMS & POLYNOMIALS",
  "QUADRATICS & RADICALS",
  "CUSTOM WORKSHEETS & GUIDED PRACTICE",
  "PARENT PROGRESS UPDATES",
  "FLEXIBLE ONLINE SCHEDULING",
];

const STRUGGLE_NEEDS = [
  "more guided practice",
  "clearer explanations",
  "a slower pace",
  "and support that matches the way they learn",
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    num: "01",
    title: "We identify strengths and skill gaps",
    desc: "We start by learning where your child is doing well and where they need support. This helps us understand whether the biggest issue is current classwork, missing pre-algebra foundations, test anxiety, or a combination of factors.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    num: "02",
    title: "We build a personalized Algebra 1 plan",
    desc: "We align a custom learning roadmap to your child’s school syllabus, current class topics, and foundational needs.",
    bg: "bg-[#FBCFE8]/45",
  },
  {
    num: "03",
    title: "Your child works with a dedicated Algebra 1 tutor",
    desc: "Consistent weekly 1-on-1 sessions with the same tutor build trust, clarity, and steady mastery.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    num: "04",
    title: "We track progress over time",
    desc: "Regular parent progress updates show what your child has mastered, where support continues, and how scores are improving.",
    bg: "bg-[#FEF08A]/60",
  },
] as const;

const TOPIC_FILTER_TABS = [
  { id: "all", label: "All 8 Modules" },
  { id: "foundations-eq", label: "Foundations & Equations" },
  { id: "linear-sys", label: "Linear & Systems" },
  { id: "poly-quad", label: "Polynomials & Quadratics" },
  { id: "radicals-wp", label: "Radicals & Word Problems" },
] as const;

type TopicTab = (typeof TOPIC_FILTER_TABS)[number]["id"];

type Algebra1Module = {
  id: string;
  filterKey: Exclude<TopicTab, "all">;
  title: string;
  bg: string;
  pill: string;
  topics: string[];
};

const ALGEBRA1_MODULES: Algebra1Module[] = [
  {
    id: "foundations",
    filterKey: "foundations-eq",
    title: "Foundations for Algebra 1",
    bg: "bg-[#FEF08A]/65",
    pill: "#FEF08A",
    topics: [
      "variables and verbal expressions",
      "order of operations",
      "integers and rational numbers",
      "simplifying expressions",
      "the distributive property",
      "evaluating expressions",
    ],
  },
  {
    id: "equations",
    filterKey: "foundations-eq",
    title: "Equations and Inequalities",
    bg: "bg-[#A3FF66]/40",
    pill: "#A3FF66",
    topics: [
      "one-step equations",
      "two-step equations",
      "multi-step equations",
      "equations with variables on both sides",
      "inequalities and graphing inequalities",
      "compound and absolute value inequalities",
    ],
  },
  {
    id: "linear",
    filterKey: "linear-sys",
    title: "Linear Equations and Functions",
    bg: "bg-[#BAE6FD]/45",
    pill: "#BAE6FD",
    topics: [
      "slope",
      "slope-intercept form",
      "point-slope form",
      "writing linear equations",
      "graphing on the coordinate plane",
      "understanding functions and rate of change",
    ],
  },
  {
    id: "systems",
    filterKey: "linear-sys",
    title: "Systems of Equations",
    bg: "bg-[#FBCFE8]/50",
    pill: "#FBCFE8",
    topics: [
      "solving by graphing",
      "solving by substitution",
      "solving by elimination",
      "interpreting solutions in real-world contexts",
    ],
  },
  {
    id: "polynomials",
    filterKey: "poly-quad",
    title: "Polynomials and Factoring",
    bg: "bg-lav2",
    pill: "#d9c9ff",
    topics: [
      "adding and subtracting polynomials",
      "multiplying polynomials",
      "special products",
      "factoring by GCF",
      "factoring trinomials",
      "factoring by grouping",
    ],
  },
  {
    id: "quadratics",
    filterKey: "poly-quad",
    title: "Quadratics",
    bg: "bg-[#a7f3d0]/45",
    pill: "#a7f3d0",
    topics: [
      "graphing quadratic functions",
      "solving by factoring",
      "solving by square roots",
      "solving by completing the square",
      "solving with the quadratic formula",
      "understanding the discriminant",
    ],
  },
  {
    id: "radicals",
    filterKey: "radicals-wp",
    title: "Radicals and Rational Expressions",
    bg: "bg-[#BAE6FD]/45",
    pill: "#BAE6FD",
    topics: [
      "simplifying radicals",
      "operations with radicals",
      "simplifying rational expressions",
      "solving rational equations",
    ],
  },
  {
    id: "word-problems",
    filterKey: "radicals-wp",
    title: "Word Problems and Test Preparation",
    bg: "bg-[#FEF08A]/65",
    pill: "#FEF08A",
    topics: [
      "translating words into equations",
      "distance, rate, and time problems",
      "percent and proportion problems",
      "mixture and work problems",
      "quiz and test review",
      "exam strategies for Algebra 1 classes and standardized tests",
    ],
  },
];

const TUTOR_CREDENTIAL_STATS = [
  {
    stat: "100%",
    label: "tutors have bachelor’s degree minimum",
    bg: "bg-[#A3FF66]/45",
  },
  {
    stat: "70%",
    label: "postgraduate degree",
    bg: "bg-[#BAE6FD]/50",
  },
  {
    stat: "90%",
    label: "from recognized universities / strong STEM institutions",
    bg: "bg-[#FEF08A]/70",
  },
  {
    stat: "1+ yr",
    label: "minimum 1 year of international tutoring experience",
    bg: "bg-[#FBCFE8]/55",
  },
] as const;

const ALGEBRA1_TUTORS = [
  {
    name: "Amrit",
    image: "/tutors/amrit-tutor.webp",
    expertise: "Maths, Physics, and Chemistry",
    qualification: "B.Tech, DTU",
    about:
      "Amrit is a high-performance educator who scored a 99.7 percentile in JEE Main, ranking in the top 3,000 out of 1 million candidates nationwide.",
    more: "Specializes in helping Algebra 1 students master equations, functions, systems, and word problems with step-by-step clarity.",
    bg: "bg-[#BAE6FD]/45",
    pill: "#BAE6FD",
  },
  {
    name: "Rakshit",
    image: "/tutors/Rakshit-tutor.webp",
    expertise: "Maths",
    qualification: "B.Tech, DTU",
    about:
      "Rakshit is an engineering graduate from DTU with a strong passion for teaching. He has a great understanding of breaking down advanced math and analytical concepts with help of visualization.",
    more: "Uses coordinate-plane visualization and structured graphing methods so linear functions and quadratics click naturally.",
    bg: "bg-[#A3FF66]/40",
    pill: "#A3FF66",
  },
  {
    name: "Alka Mishra",
    image: "/tutors/Dr-ALka-mishra.webp",
    expertise: "Math",
    qualification: "M.Sc. (Math), B.Ed",
    about:
      "Alka Mishra is a dedicated math tutor with over 6 years of teaching experience.",
    more: "Empathetically helps middle and high school learners close earlier arithmetic and pre-algebra gaps while building confidence.",
    bg: "bg-[#FBCFE8]/50",
    pill: "#FBCFE8",
  },
] as const;

const WHY_FAMILIES_CHOOSE = [
  {
    title: "A dedicated tutor every week",
    desc: "Students learn better with consistency. Instead of switching between tutors, your child works with the same Algebra 1 tutor each week, building trust, continuity, and stronger academic progress.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    title: "Curriculum-aligned support",
    desc: "We align tutoring with your child’s school curriculum, current class topics, and learning gaps. That means sessions are relevant, practical, and immediately useful for homework, quizzes, and tests.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    title: "Custom worksheets and guided practice",
    desc: "Algebra 1 improvement requires more than explanations. We provide targeted worksheets and guided practice so students can strengthen weak areas and build confidence through repetition and application.",
    bg: "bg-[#FEF08A]/65",
  },
  {
    title: "Homework help and test prep",
    desc: "We help students stay on top of classwork while also preparing for quizzes, unit tests, and exams. Our goal is not just short-term help, but stronger long-term understanding.",
    bg: "bg-[#FBCFE8]/50",
  },
  {
    title: "Parent progress updates",
    desc: "Parents should be able to see how tutoring is helping. We provide progress updates so families know what the student is working on, where support is still needed, and how performance is improving.",
    bg: "bg-lav2",
  },
  {
    title: "Flexible online scheduling",
    desc: "Families need tutoring that fits real life. Our online Algebra 1 tutoring offers flexibility without sacrificing quality or consistency.",
    bg: "bg-[#a7f3d0]/45",
  },
] as const;

const WHO_ITS_FOR = [
  "students who are falling behind in class",
  "students who need extra help with homework",
  "students preparing for quizzes, finals, or placement tests",
  "students who understand some topics but struggle with others",
  "students with math anxiety or confidence issues",
  "students who want to get ahead before Algebra 2",
  "homeschool students who need structured Algebra 1 instruction",
] as const;

const SELECTION_CRITERIA = [
  "academic credentials",
  "Algebra and math subject expertise",
  "teaching methodology",
  "communication skills",
  "experience teaching international students",
  "ability to explain concepts clearly in an online setting",
] as const;

const STUDENT_GAINS = [
  "equation solving",
  "graphing and function understanding",
  "confidence with word problems",
  "homework independence",
  "organization and showing steps clearly",
  "readiness for Algebra 2, geometry, and higher-level math",
] as const;

const PARENT_EXPECTATIONS = [
  "a free consultation or assessment to understand the student’s needs",
  "a dedicated tutor who works with the student consistently",
  "curriculum-aligned support based on school lessons and learning gaps",
  "custom worksheets and guided practice",
  "homework help and test preparation",
  "regular progress updates so parents know what is improving",
  "flexible scheduling that works for busy families",
] as const;

const ALGEBRA1_FAQS = [
  {
    q: "How much does Algebra 1 tutoring cost?",
    a: "Tuitioned offers transparent, flexible hourly pricing (starting at $15/hr on our algebra plans) with no hidden fees. You start with a free consultation or assessment and a free demo session before committing.",
  },
  {
    q: "Do you help with Algebra 1 homework?",
    a: "Yes. Tutors help students stay on top of daily school classwork and homework assignments, walking through challenging problems step-by-step while building independent problem-solving skills.",
  },
  {
    q: "Can you help with tests and quizzes?",
    a: "Yes. Our Algebra 1 tutors provide focused quiz review, unit test preparation, and exam strategies for both school Algebra 1 assessments and standardized tests.",
  },
  {
    q: "Do you only help struggling students?",
    a: "No. While we help students who are falling behind or dealing with math anxiety, our Algebra 1 tutoring is also ideal for students who understand some topics but struggle with others, homeschool students, and students who want to get ahead before Algebra 2.",
  },
  {
    q: "Is online Algebra 1 tutoring effective?",
    a: "Yes. Live 1-on-1 sessions combine clear visual explanations, custom worksheets, guided practice, and a dedicated tutor every week—allowing small conceptual gaps to be resolved early at the student’s own pace.",
  },
  {
    q: "What Algebra 1 topics do you cover?",
    a: "We cover all core Algebra 1 modules: Foundations for Algebra 1, Equations and Inequalities, Linear Equations and Functions, Systems of Equations, Polynomials and Factoring, Quadratics, Radicals and Rational Expressions, and Word Problems & Test Preparation.",
  },
  {
    q: "How often should my child meet with a tutor?",
    a: "Session frequency depends on your child’s needs—whether catching up on missing foundations, staying consistent with weekly classwork, or preparing for an upcoming unit test. We recommend a schedule during your free consultation.",
  },
  {
    q: "What qualifications do your Algebra 1 tutors have?",
    a: "100% of our tutors hold at least a bachelor’s degree, 70% hold a postgraduate degree, 90% come from recognized universities and strong STEM institutions, and all have a minimum of 1 year of international tutoring experience.",
  },
  {
    q: "Will my child have the same tutor every week?",
    a: "Yes. Your child works with the same dedicated Algebra 1 tutor every week so they build trust, continuity, and steady academic momentum.",
  },
  {
    q: "How do you select your Algebra 1 tutors?",
    a: "Our internal evaluation process screens candidates on academic credentials, Algebra and math subject expertise, teaching methodology, communication skills, experience teaching international students, and clarity in an online setting.",
  },
  {
    q: "Do parents receive progress updates?",
    a: "Yes. We provide regular parent progress updates so you always know what topics your child is working on, where extra support is needed, and how performance is improving.",
  },
  {
    q: "Do you align tutoring with school curriculum?",
    a: "Yes. Every Algebra 1 plan is aligned with your child’s school curriculum, current classroom topics, and individual skill gaps.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function Algebra1TutorsPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<TopicTab>("all");
  const [expandedTutors, setExpandedTutors] = useState<string[]>([]);
  const [openFaqs, setOpenFaqs] = useState<number[]>([0]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  const toggleTutorBio = (name: string) => {
    setExpandedTutors((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  };

  const toggleFaq = (index: number) => {
    setOpenFaqs((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const scene = HERO_SCENES[sceneIdx];
  const visibleModules =
    activeTab === "all"
      ? ALGEBRA1_MODULES
      : ALGEBRA1_MODULES.filter((m) => m.filterKey === activeTab);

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
            <span className="text-lav">Online Algebra 1 Tutoring</span>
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
                  ALGEBRA 1 · 1-ON-1
                </span>
                <span>Middle &amp; High School Dedicated Tutor</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="mt-4 mb-5 text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[50px]"
              >
                Online Algebra 1 Tutoring{" "}
                <span className="font-serif italic font-normal text-lav">
                  with a Dedicated Tutor
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="mb-6 max-w-[650px] text-[15.5px] leading-relaxed text-[#c9d1cb]"
              >
                Personalized one-on-one Algebra 1 tutoring with a dedicated
                tutor for middle school and high school students. Our
                experienced tutors help students strengthen fundamentals, master
                current class topics, and build confidence for homework,
                quizzes, tests, and long-term math success.
              </motion.p>

              <motion.ul
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16 }}
                className="mb-7 grid grid-cols-1 gap-2 text-sm font-medium text-[#e4eae5] sm:grid-cols-2"
              >
                {HERO_BADGES.map((badge) => (
                  <li key={badge} className="flex items-center gap-2">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-line bg-[#A3FF66] text-[11px] font-extrabold text-ink">
                      ✓
                    </span>
                    <span>{badge}</span>
                  </li>
                ))}
              </motion.ul>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.22 }}
                className="flex flex-wrap gap-3.5"
              >
                <a
                  className={btnCoral}
                  href="https://tuition-ed.com/book-a-free-trial/?course_name=Algebra"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Book A Free Algebra 1 Class</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a className={btnLav} href="#algebra1-topics">
                  Explore Algebra 1 Topics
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
                    alt="Online Algebra 1 Tutoring with a Dedicated Tutor"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Consistent Weekly Progress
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
                      100% Bachelor’s+ · 90% STEM Institutes
                    </span>
                  </div>
                  <div className="rounded-xl border-[1.5px] border-line bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink">
                    Free Assessment · <b>Parent Progress Updates</b>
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
          Dedicated 1-on-1 Algebra 1 Coaching for Middle &amp; High School Students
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

      {/* Why Students Struggle with Algebra 1 */}
      <section className="py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-center gap-10 px-5 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-6"
          >
            <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Close Small Gaps Early
            </div>
            <h2 className="mb-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              Why Students Struggle with{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Algebra 1
              </span>
            </h2>

            <div className="space-y-4 text-[15.5px] leading-relaxed text-muted">
              <p>
                Algebra 1 is often the first{" "}
                <Link
                  href="/math"
                  className="font-semibold text-blue underline underline-offset-2"
                >
                  math
                </Link>{" "}
                course where students are asked to think more abstractly.
                Variables, equations, graphing, and multi-step problem solving
                can feel overwhelming when a student is still shaky on
                fractions, integers, or earlier math foundations.
              </p>
              <p>
                In a busy classroom, it is easy for small gaps to turn into
                bigger problems. A student who is confused about solving
                equations today may struggle with graphing, systems, and
                quadratics later. Our Algebra 1 tutoring helps close those gaps
                early and turn confusion into confidence.
              </p>
            </div>
          </motion.div>

          <div className="lg:col-span-6">
            <div className="bg-graph-paper relative overflow-hidden rounded-[24px] border-2 border-line p-6 shadow-[7px_7px_0_#16130f] sm:p-8">
              <div className="relative z-10 rounded-2xl border-2 border-line bg-white p-6 shadow-[4px_4px_0_#16130f]">
                <div className="mb-4 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-muted">
                  <Target className="h-4 w-4 text-[#FF4422]" />
                  <span>
                    Many students struggle not because they are incapable, but
                    because they need:
                  </span>
                </div>
                <ul className="space-y-2.5 text-sm font-bold text-ink">
                  {STRUGGLE_NEEDS.map((need, idx) => {
                    const colors = [
                      "bg-[#A3FF66]/45",
                      "bg-[#BAE6FD]/50",
                      "bg-[#FEF08A]/70",
                      "bg-[#FBCFE8]/55",
                    ];
                    return (
                      <li
                        key={need}
                        className={`flex items-center gap-2.5 rounded-xl border border-line/20 px-4 py-3 ${colors[idx]}`}
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF4422]" />
                        <span>{need}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Our Algebra 1 Tutoring Works */}
      <section className="border-y-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                4-Step Structured Approach
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
                How Our Algebra 1{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Tutoring Works
                </span>
              </h2>
            </div>
            <a
              className={`${btnCoral} shrink-0`}
              href="https://tuition-ed.com/book-a-free-trial/?course_name=Algebra"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Book A Free DEMO Session</span>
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
        </div>
      </section>

      {/* What We Cover in Algebra 1 Tutoring */}
      <section id="algebra1-topics" className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[600px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Complete Algebra 1 Syllabus
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                What We Cover in{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Algebra 1 Tutoring
                </span>
              </h2>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full border-2 border-line bg-white p-1.5 shadow-[4px_4px_0_#16130f]"
              role="tablist"
              aria-label="Algebra 1 Modules"
            >
              {TOPIC_FILTER_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative cursor-pointer rounded-full px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="alg1TopicPill"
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
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {visibleModules.map((mod) => (
                <div
                  key={mod.id}
                  className={`flex flex-col rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${mod.bg}`}
                >
                  <span
                    className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full border-[1.5px] border-line px-2.5 py-0.5 text-[11px] font-extrabold text-ink"
                    style={{ backgroundColor: mod.pill }}
                  >
                    <Calculator className="h-3 w-3" />
                    Algebra 1 Unit
                  </span>
                  <h3 className="mb-3 text-lg font-bold leading-snug">
                    {mod.title}
                  </h3>
                  <ul className="space-y-1.5 text-sm font-medium text-ink/90">
                    {mod.topics.map((t) => (
                      <li key={t} className="flex items-start gap-2">
                        <span className="text-[#FF4422]">•</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Meet Our Algebra 1 Tutors */}
      <section className="border-y-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-[700px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Vetted STEM Educators
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
                Meet Our{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Algebra 1 Tutors
                </span>
              </h2>
              <p className="text-[15.5px] leading-relaxed text-muted">
                Our Algebra 1 tutors are selected for more than subject
                knowledge. We look for tutors who can explain concepts clearly,
                adjust to different learning styles, and build confidence in
                students who may feel frustrated or anxious about math.
              </p>
            </div>
            <a
              className={`${btnCoral} shrink-0`}
              href="https://tuition-ed.com/book-a-free-trial/?course_name=Algebra"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Start Your Free Algebra 1 Trial</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* Our tutors have: stats */}
          <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TUTOR_CREDENTIAL_STATS.map((item) => (
              <div
                key={item.label}
                className={`rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${item.bg}`}
              >
                <div className="text-3xl font-extrabold tracking-tight text-ink">
                  {item.stat}
                </div>
                <p className="mt-1 text-xs font-bold leading-snug text-ink/85">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {/* 3 Tutor Profiles */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {ALGEBRA1_TUTORS.map((tutor, idx) => {
              const isExpanded = expandedTutors.includes(tutor.name);
              return (
                <motion.div
                  key={tutor.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  whileHover={{ y: -4 }}
                  className={`flex flex-col justify-between rounded-[22px] border-2 border-line p-6 shadow-[5px_5px_0_#16130f] transition-shadow hover:shadow-[8px_8px_0_#16130f] ${tutor.bg}`}
                >
                  <div>
                    <div className="mb-4 flex items-center gap-4">
                      <img
                        src={tutor.image}
                        alt={`${tutor.name} - Algebra 1 Tutor`}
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
                        <b className="text-ink">Qualification:</b>{" "}
                        {tutor.qualification}
                      </p>
                      <p className="text-muted">
                        <b className="text-ink">About:</b> {tutor.about}
                      </p>
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden rounded-xl border border-line/30 bg-white/80 p-3 text-xs font-medium text-ink"
                          >
                            {tutor.more}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleTutorBio(tutor.name)}
                    className="mt-4 w-fit cursor-pointer text-xs font-extrabold text-blue underline underline-offset-2"
                  >
                    {isExpanded ? "Show Less" : "Read More"}
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Families Choose Tuitioned for Algebra 1 Tutoring */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Consistent Weekly Partnership
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                Why Families Choose Tuitioned for{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Algebra 1 Tutoring
                </span>
              </h2>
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

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_FAMILIES_CHOOSE.map((card, idx) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: (idx % 3) * 0.05 }}
                whileHover={{ y: -3 }}
                className={`rounded-[20px] border-2 border-line p-6 shadow-[5px_5px_0_#16130f] ${card.bg}`}
              >
                <div className="mb-3 flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-[#FF4422]" />
                  <h3 className="text-lg font-bold leading-snug">
                    {card.title}
                  </h3>
                </div>
                <p className="text-[14.5px] leading-relaxed text-ink/85">
                  {card.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Our Algebra 1 Tutoring Is For + How We Select Algebra 1 Tutors */}
      <section className="border-y-2 border-line bg-lav2 py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 gap-8 px-5 lg:grid-cols-2">
          {/* Who It Is For */}
          <div className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-white p-7 shadow-[6px_6px_0_#16130f] sm:p-8">
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink">
                <UserCheck className="h-3.5 w-3.5" />
                Every Learning Stage
              </span>
              <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                Who Our Algebra 1{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Tutoring Is For
                </span>
              </h2>
              <p className="mb-4 text-[15px] text-muted">
                Our Algebra 1 tutoring is a strong fit for:
              </p>

              <ul className="mb-6 space-y-2 text-sm font-semibold text-ink">
                {WHO_ITS_FOR.map((fit) => (
                  <li
                    key={fit}
                    className="flex items-start gap-2.5 rounded-xl bg-cream px-3.5 py-2"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4422]" />
                    <span>{fit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="rounded-xl border border-line bg-[#BAE6FD]/40 p-4 text-xs font-medium leading-relaxed text-ink">
              Students who need support beyond Algebra 1 can also explore our
              broader{" "}
              <Link
                href="/math/algebra"
                className="font-bold text-blue underline underline-offset-2"
              >
                algebra tutoring services
              </Link>{" "}
              for help with foundational concepts, advanced topics, and
              long-term math success.
            </p>
          </div>

          {/* How We Select Algebra 1 Tutors */}
          <div className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-[#FEF08A] p-7 shadow-[6px_6px_0_#16130f] sm:p-8">
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                <Award className="h-3.5 w-3.5 text-[#FF4422]" />
                Internal Evaluation Process
              </span>
              <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                How We Select{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Algebra 1 Tutors
                </span>
              </h2>
              <p className="mb-4 text-[15px] text-ink/85">
                We use an internal evaluation process to maintain the quality of
                our tutoring team. Our tutor selection process looks at:
              </p>

              <div className="mb-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {SELECTION_CRITERIA.map((criteria) => (
                  <div
                    key={criteria}
                    className="rounded-xl border border-line bg-white px-3.5 py-2.5 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]"
                  >
                    ✔ {criteria}
                  </div>
                ))}
              </div>

              <p className="mb-6 text-[14px] leading-relaxed text-ink/90">
                We only work with tutors who meet our academic and instructional
                standards, because strong Algebra 1 tutoring requires more than
                knowing the subject. It requires the ability to teach it
                clearly, patiently, and effectively.
              </p>
            </div>

            <a
              className={`${btnCoral} w-full`}
              href="https://tuition-ed.com/book-a-free-trial/?course_name=Algebra"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Book Your Free Trial Session</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* What Students Gain + What Parents Can Expect */}
      <section className="bg-white py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 gap-8 px-5 lg:grid-cols-2">
          {/* Student Gains */}
          <div className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-[#BAE6FD]/45 p-7 shadow-[6px_6px_0_#16130f] sm:p-8">
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                <TrendingUp className="h-3.5 w-3.5 text-[#FF4422]" />
                Long-Term Math Readiness
              </span>
              <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                What Students Gain from{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Algebra 1 Tutoring
                </span>
              </h2>
              <p className="mb-5 text-[15px] leading-relaxed text-ink/90">
                With the right support, students can do more than survive
                Algebra 1. They can build the skills that support future success
                in math and science. Students often improve in:
              </p>

              <ul className="space-y-2.5">
                {STUDENT_GAINS.map((gain) => (
                  <li
                    key={gain}
                    className="flex items-start gap-2.5 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-bold text-ink shadow-[2px_2px_0_#16130f]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4422]" />
                    <span>{gain}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* What Parents Can Expect */}
          <div className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-[#A3FF66]/35 p-7 shadow-[6px_6px_0_#16130f] sm:p-8">
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                <FileText className="h-3.5 w-3.5 text-[#FF4422]" />
                Structured &amp; Visible Support
              </span>
              <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                What Parents Can Expect from our{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Algebra 1 Tutoring
                </span>
              </h2>
              <p className="mb-4 text-[15px] leading-relaxed text-ink/90">
                When you choose Tuitioned for Algebra 1 tutoring, you can expect
                a structured and personalized support system. Parents receive:
              </p>

              <ul className="mb-5 space-y-2 text-sm font-semibold text-ink">
                {PARENT_EXPECTATIONS.map((exp) => (
                  <li
                    key={exp}
                    className="flex items-start gap-2.5 rounded-xl border border-line/30 bg-white/90 px-3.5 py-2"
                  >
                    <span className="mt-0.5 text-[#FF4422]">✓</span>
                    <span>{exp}</span>
                  </li>
                ))}
              </ul>

              <p className="mb-6 text-sm font-bold text-ink">
                Our goal is to make tutoring useful not only for the student,
                but also visible and reassuring for the parent.
              </p>
            </div>

            <a
              className={`${btnCoral} w-full`}
              href="https://tuition-ed.com/book-a-free-trial/?course_name=Algebra1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Get Started with Algebra 1 Tutoring</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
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
                Free Algebra 1 Consultation
              </div>
              <span className="hidden rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[10px] font-extrabold sm:inline-block">
                Same Tutor Weekly
              </span>
            </div>

            <div className="relative px-6 py-10 text-center sm:px-12 sm:py-12">
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-[#FF4422]" />
                Free Consultation or Assessment Included
              </span>

              <h2 className="mx-auto max-w-[700px] text-2xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl">
                Turn Algebra 1 Confusion Into{" "}
                <span className="inline-block bg-[#FF4422] px-2.5 py-0.5 text-white">
                  Lasting Confidence
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-[600px] text-[15.5px] leading-relaxed text-muted">
                Book a free Algebra 1 trial class to assess your child’s current
                strengths, close foundational gaps early, and get matched with a
                dedicated STEM tutor.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <a
                  className={btnCoral}
                  href="https://tuition-ed.com/book-a-free-trial/?course_name=Algebra1"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Get Started with Algebra 1 Tutoring</span>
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
              Algebra 1 Answers
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              Frequently Asked Questions About{" "}
              <span className="font-serif italic font-normal">
                Algebra 1 Tutoring
              </span>
            </h2>
          </div>

          <div className="mx-auto mt-9 max-w-[780px] space-y-3">
            {ALGEBRA1_FAQS.map((faq, index) => {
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
