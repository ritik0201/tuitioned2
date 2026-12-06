"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  MousePointer2,
  Clock,
  Calculator,
  DollarSign,
  Award,
  Globe2,
  CheckCircle2,
  GraduationCap,
  Target,
  HeartHandshake,
  Lightbulb,
  MonitorPlay,
  Star,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "alg-lime",
    gridBg: "#A3FF66",
    pillText: "Starting at $15/hr",
    subText: "Pre-Algebra · Algebra I · Algebra II",
    cursorText: "1-on-1 Live Algebra",
    cursorBg: "#FF4422",
  },
  {
    id: "alg-pink",
    gridBg: "#FBCFE8",
    pillText: "3+ Years Algebra Experience",
    subText: "Common Core & State Standards Aligned",
    cursorText: "Zoom & Whiteboard",
    cursorBg: "#1f4fff",
  },
  {
    id: "alg-sky",
    gridBg: "#BAE6FD",
    pillText: "Free Algebra Demo Class",
    subText: "Session recordings + progress tracking",
    cursorText: "SAT / ACT / GRE Prep",
    cursorBg: "#7c3aed",
  },
] as const;

const MARQUEE_ITEMS = [
  "PRE-ALGEBRA (GRADES 6–8)",
  "ALGEBRA I (GRADES 8–9)",
  "ALGEBRA II (GRADES 10–11)",
  "STARTING AT $15/HR",
  "3+ YEARS TEACHING EXPERIENCE",
  "COMMON CORE & STATE STANDARDS",
  "ZOOM & GOOGLE MEET WHITEBOARDS",
  "SAT · ACT · GRE ALGEBRA PREP",
  "FREE DEMO CLASSES",
];

const WHY_CHOOSE_PILLARS = [
  { text: "Advanced degree in Mathematics", bg: "bg-[#A3FF66]/40" },
  { text: "Tutors have 3 Years+ of Algebra teaching experience", bg: "bg-[#BAE6FD]/45" },
  { text: "Expertise in Common Core & State Standards", bg: "bg-[#FEF08A]/65" },
  { text: "Vetted, background-checked, and interviewed tutors", bg: "bg-[#FBCFE8]/50" },
  { text: "Flexible scheduling and global time zone compatibility", bg: "bg-lav2" },
  { text: "Affordable pricing (starting at $15/hr)", bg: "bg-[#a7f3d0]/45" },
  {
    text: "100% online tutoring services via Zoom, Google Meet, and digital whiteboards",
    bg: "bg-[#BAE6FD]/45",
  },
  { text: "Free demo classes", bg: "bg-[#A3FF66]/40" },
] as const;

const SPECIFIC_FOCUS = [
  "Understanding the “why” behind algebraic principles",
  "Identifying and addressing conceptual gaps",
  "Building problem-solving strategies that apply across different problem types",
  "Creating confidence in students who feel “bad at math”",
] as const;

const ALGEBRA_TUTORS = [
  {
    name: "Amrit",
    image: "/tutors/amrit-tutor.webp",
    expertise: "Maths, Physics, and Chemistry",
    qualification: "B.Tech, DTU",
    about:
      "Amrit is a high-performance educator who scored a 99.7 percentile in JEE Main, ranking in the top 3,000 out of 1 million candidates nationwide.",
    more: "Specializes in breaking down multi-step Algebra I, Algebra II, and standardized test problems into clear, logical steps.",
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
    more: "Uses visual graphing and intuitive equation modeling so abstract algebra concepts click faster.",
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
    more: "Patiently guides middle and high school learners past math anxiety while closing foundational Pre-Algebra and Algebra gaps.",
    bg: "bg-[#FBCFE8]/50",
    pill: "#FBCFE8",
  },
] as const;

const CURRICULUM_TABS = [
  { id: "all", label: "All 5 Tracks" },
  { id: "pre-algebra", label: "Pre-Algebra (6–8)" },
  { id: "algebra-1", label: "Algebra 1 (8–9)" },
  { id: "algebra-2", label: "Algebra 2 (10–11)" },
  { id: "prep-hw", label: "Test Prep & Homework" },
] as const;

type CurriculumTab = (typeof CURRICULUM_TABS)[number]["id"];

type AlgebraTrack = {
  id: string;
  filterKey: Exclude<CurriculumTab, "all">;
  title: string;
  gradeLabel: string;
  href?: string;
  desc: string;
  topics: string[];
  bg: string;
  pill: string;
};

const ALGEBRA_TRACKS: AlgebraTrack[] = [
  {
    id: "pre-algebra",
    filterKey: "pre-algebra",
    title: "Pre Algebra",
    gradeLabel: "Grades 6–8",
    desc: "Our Pre-algebra lessons set the foundation. Students learn about concepts like fractions, decimals, and basic operations. We ensure your child has a rock-solid foundation.",
    topics: [
      "Positive and negative numbers",
      "Fractions, decimals, and percentages",
      "Basic operations and order of operations",
      "Introduction to variables and expressions",
    ],
    bg: "bg-[#FEF08A]/65",
    pill: "#FEF08A",
  },
  {
    id: "algebra-1",
    filterKey: "algebra-1",
    title: "Algebra 1",
    gradeLabel: "Grades 8–9",
    href: "/math/algebra-1",
    desc: "Our tutors cover Algebra 1 fundamentals such as variables, solving equations, graphing lines, and understanding functions.",
    topics: [
      "Variables, expressions, and equations",
      "Solving linear equations and inequalities",
      "Graphing linear functions",
      "Systems of linear equations",
      "Polynomials and factoring basics",
    ],
    bg: "bg-[#A3FF66]/40",
    pill: "#A3FF66",
  },
  {
    id: "algebra-2",
    filterKey: "algebra-2",
    title: "Algebra 2",
    gradeLabel: "Grades 10–11",
    href: "/math/algebra-2",
    desc: "Our tutors build deep conceptual clarity to solve complex problems of Algebra 2.",
    topics: [
      "Quadratic equations and functions",
      "Polynomials and complex numbers",
      "Exponential and logarithmic functions",
      "Advanced systems of equations",
      "Function composition and inverses",
    ],
    bg: "bg-[#BAE6FD]/45",
    pill: "#BAE6FD",
  },
  {
    id: "test-prep",
    filterKey: "prep-hw",
    title: "Test Preparation (SAT / ACT / GRE)",
    gradeLabel: "Standardized Tests",
    desc: "Our tutors build algebra skills to prepare for standardized tests. We provide targeted preparation that addresses:",
    topics: [
      "Student’s specific weak areas",
      "Time management and test-taking strategies",
      "Frequently asked problems on tests",
      "Speed and accuracy building",
      "Continuous feedback and guidance",
    ],
    bg: "bg-[#FBCFE8]/50",
    pill: "#FBCFE8",
  },
  {
    id: "homework-help",
    filterKey: "prep-hw",
    title: "Homework Help",
    gradeLabel: "Daily School Support",
    desc: "Our algebra tutors help with homework and assignments. Students can bring challenging problems, work through them step-by-step with their tutor, and develop independent problem-solving skills.",
    topics: [
      "Step-by-step school assignment walkthroughs",
      "Checking work for careless errors",
      "Independent problem-solving habits",
    ],
    bg: "bg-lav2",
    pill: "#d9c9ff",
  },
];

const INSTRUCTION_DIFFERENCES = [
  {
    title: "We Build Conceptual Understanding, Not Memorization",
    desc: "Many students memorize steps without understanding why they work. We reverse this: students learn the principle first, then apply procedures. This approach builds retention and allows students to solve problems they’ve never seen before.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    title: "Addressing Root Causes",
    desc: "A student struggling with Algebra 2 might actually have gaps in Algebra 1 concepts. Our tutors diagnose where understanding breaks down and address root causes.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    title: "Real-World Context",
    desc: "Algebra isn’t abstract when students see how it applies to real situations in physics, economics and technology. Our tutors connect algebra to practical applications that make learning more meaningful and memorable.",
    bg: "bg-[#FEF08A]/65",
  },
  {
    title: "Consistent Feedback",
    desc: "Tuitioned tutors don’t use a one-size-fits-all approach. After each session, tutors assess what worked and what didn’t. They adjust lesson plans based on student’s progress and feedback.",
    bg: "bg-[#FBCFE8]/50",
  },
] as const;

const PLATFORM_FEATURES = [
  {
    name: "Interactive Whiteboard",
    detail: "Work through problems together in real-time",
  },
  {
    name: "Session Recordings",
    detail: "Review lessons before tests or when reviewing challenging topics",
  },
  {
    name: "Progress Tracking",
    detail: "Detailed reports showing concept mastery and areas needing focus",
  },
  {
    name: "Resource Library",
    detail: "Organized algebra materials, practice problems, and formula sheets",
  },
  {
    name: "Real-Time Clarification",
    detail: "Ask questions and get immediate feedback",
  },
] as const;

const PROVEN_HIGHLIGHTS = [
  {
    quote: "“SAT Math Score Jumped 120 Points”",
    author: "Lisa Chen, Parent",
    bg: "bg-[#A3FF66]/45",
  },
  {
    quote: "“Teacher Noticed the Difference”",
    author: "David Rodriguez, Parent",
    bg: "bg-[#BAE6FD]/50",
  },
  {
    quote: "“From D to B+ in Just 8 Weeks”",
    author: "Sarah M., Parent of 9th grader from Texas",
    bg: "bg-[#FEF08A]/70",
  },
  {
    quote: "“Finally, Math Makes Sense!”",
    author: "Nikhil, 10th grade student from California",
    bg: "bg-[#FBCFE8]/55",
  },
] as const;

const BEYOND_SCORES = [
  "Students who went from dreading class to raising their hands with answers",
  "Kids who thought they were “bad at math” discovering they can succeed",
  "Increased engagement in other STEM subjects as math confidence grows",
  "Better problem-solving abilities that transfer across subjects",
] as const;

const ANXIETY_RELIEF_POINTS = [
  "Overcome math anxiety and negative self-talk",
  "Build genuine confidence through practice and conceptual clarity",
  "Develop a growth mindset (“I can’t do this yet” instead of “I can’t do this”)",
  "See mistakes as learning opportunities",
] as const;

const AFFORDABLE_GETS = [
  "Tutors who specialize in algebra teaching",
  "Bachelor’s degrees and 1+ years teaching experience",
  "Personalized lesson plans adapted to your child’s learning style",
  "Real-time progress updates and detailed reports",
  "Free demo session",
] as const;

const INTERNATIONAL_APART = [
  "Tutors experienced with multiple algebra curricula (US, IB, AP, etc.)",
  "Cultural sensitivity in communication and teaching approach",
  "Clear, patient English communication",
  "Understanding of how international students transition between school systems",
  "Experience helping students catch up when transferring to US schools",
] as const;

const SUCCESS_STORIES = [
  {
    title: "“From D to B+ in Just 8 Weeks”",
    quote:
      "My daughter was getting D’s in Algebra 1 and I was panicking about her high school transcript. After working with Priya for 8 weeks, she brought her grade up to a B+. What impressed me most was how Priya explained concepts using real-world examples my daughter could relate to. She’s not just memorizing formulas anymore – she actually understands the ‘why’ behind the algebra.",
    author: "Sarah M., Parent of 9th grader",
    bg: "bg-[#FEF08A]/50",
  },
  {
    title: "“Finally, Math Makes Sense!”",
    quote:
      "I used to hate algebra and thought I was just ‘bad at it.’ My tutor Rajesh was so patient and broke everything down step-by-step. Now I actually look forward to class because I can follow along and even help other students sometimes. My confidence has totally changed.",
    author: "Nikhil, 10th grade student",
    bg: "bg-[#A3FF66]/35",
  },
  {
    title: "“Homework Used to Take 3 Hours, Now 45 Minutes”",
    quote:
      "Before tutoring, algebra homework was a nightly battle that took hours and ended in tears. Anita taught my son efficient problem-solving strategies. Now he finishes independently in under an hour and his test scores have improved from C’s to A’s and B’s.",
    author: "Michael D., Parent of 8th grader",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    title: "“Perfect for Busy Athletes”",
    quote:
      "As a student athlete, I needed flexible scheduling. My tutor Vikram accommodated my game schedule and even did emergency sessions before big tests. He helped me maintain my B+ average while keeping up with soccer. The online format was perfect for away games.",
    author: "Jessica, 11th grade student",
    bg: "bg-[#FBCFE8]/45",
  },
  {
    title: "“SAT Math Score Jumped 120 Points”",
    quote:
      "We hired a tutor specifically for SAT prep focused on algebra and functions. Arjun targeted my son’s weakest areas. After 12 sessions, his math score went from 520 to 640. The focused algebra approach made all the difference compared to generic test prep.",
    author: "Lisa Chen, Parent of 11th grader",
    bg: "bg-lav2",
  },
  {
    title: "“Teacher Noticed the Difference”",
    quote:
      "After just one month of tutoring, my daughter’s algebra teacher pulled me aside at conferences to ask what changed. Meera went from barely participating in class to raising her hand to answer questions. The confidence boost has helped her in other subjects too.",
    author: "Jagdish K Patel, Parent of 7th grader",
    bg: "bg-[#a7f3d0]/45",
  },
  {
    title: "“Saved My GPA for College Applications”",
    quote:
      "I was failing Algebra 2 junior year and freaking out about college apps. My tutor Shreya met with me twice a week and helped me understand quadratic equations and polynomials. I ended the semester with a B- and my overall GPA recovered.",
    author: "Amanda, 11th grade student",
    bg: "bg-[#FEF08A]/50",
  },
  {
    title: "“Worth Every Penny”",
    quote:
      "I was skeptical about online tutoring but decided to try it. The interactive whiteboard made working through algebra problems feel like an in-person session. Ravi’s explanations were clearer than my school teacher’s, and having recordings to review before tests was incredibly helpful.",
    author: "Jennifer Park, Parent of 10th grader",
    bg: "bg-[#BAE6FD]/45",
  },
] as const;

const GETTING_STARTED_STEPS = [
  {
    num: "01",
    title: "Book Your Free Consultation",
    desc: "Schedule a no-obligation trial algebra session at a time that works for you.",
    href: "https://tuition-ed.com/book-a-free-trial/?course_name=Algebra",
    bg: "bg-[#A3FF66]/40",
  },
  {
    num: "02",
    title: "Meet Your Tutor",
    desc: "Get to know their teaching style and approach to algebra instruction.",
    bg: "bg-[#FBCFE8]/45",
  },
  {
    num: "03",
    title: "Share Your Goals",
    desc: "Tell us your child’s current level, specific algebra challenges, and objectives.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    num: "04",
    title: "Start Learning",
    desc: "Begin your first session at a time that works for your family.",
    bg: "bg-[#FEF08A]/60",
  },
] as const;

const ALGEBRA_FAQS = [
  {
    q: "What algebra topics are covered?",
    a: "Our tutors cover the full progression from Pre-Algebra (positive/negative numbers, fractions, decimals, order of operations, intro to variables) through Algebra 1 (linear equations, inequalities, graphing, systems, polynomials & factoring) and Algebra 2 (quadratics, complex numbers, exponential & logarithmic functions, function composition & inverses), plus SAT, ACT, and GRE math prep.",
  },
  {
    q: "Is one-on-one algebra tutoring right for my child?",
    a: "Yes. Every student approaches algebra differently—whether struggling with variables, making careless mistakes, or carrying gaps from earlier coursework. One-on-one mentors adapt pace, teaching style, and lesson plans directly to your child’s needs.",
  },
  {
    q: "What qualifications do your algebra tutors have?",
    a: "Our tutors are vetted, background-checked, and interviewed, hold a Bachelor’s or advanced degree in Mathematics, bring 3+ years of algebra teaching experience, and are trained in US Common Core and State Standards.",
  },
  {
    q: "Do you help with algebra homework and test preparation?",
    a: "Yes. Students can bring school homework and assignments to work through step-by-step, and tutors also provide targeted prep for quizzes, school exams, SAT, ACT, and GRE.",
  },
  {
    q: "What technology is required for algebra tutoring sessions?",
    a: "Sessions are 100% online via Zoom or Google Meet with an interactive digital whiteboard, session recordings, progress tracking reports, and an organized algebra resource library.",
  },
  {
    q: "How do you handle different algebra curricula from other countries?",
    a: "Our tutors are experienced across US Common Core, IB, AP, and international curricula, helping students bridge differences and catch up smoothly when transitioning into US schools.",
  },
  {
    q: "What if my child is anxious or shy about algebra tutoring?",
    a: "Our algebra tutors teach with patience and encouragement to relieve math anxiety, replace negative self-talk with a growth mindset, and treat mistakes as learning opportunities in a supportive 1-on-1 space.",
  },
  {
    q: "Can tutors help with algebra homework from my child's specific school?",
    a: "Yes. Lessons align with US curriculum standards and are tailored directly to your child’s school syllabus, assignments, and upcoming tests.",
  },
  {
    q: "How quickly will we see improvement in algebra?",
    a: "Many students start finishing homework faster and understanding concepts within the first few weeks, with families reporting measurable grade jumps (like D to B+ in 8 weeks) and stronger class participation.",
  },
  {
    q: "Can one tutor help my child with both Algebra 1 and Algebra 2?",
    a: "Yes. Our tutors teach both Algebra 1 and Algebra 2, diagnosing root-cause gaps in Algebra 1 while building conceptual clarity for advanced Algebra 2 topics.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function AlgebraTutorsPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeTrackTab, setActiveTrackTab] = useState<CurriculumTab>("all");
  const [expandedTutors, setExpandedTutors] = useState<string[]>([]);
  const [showAllStories, setShowAllStories] = useState(false);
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
  const visibleTracks =
    activeTrackTab === "all"
      ? ALGEBRA_TRACKS
      : ALGEBRA_TRACKS.filter((t) => t.filterKey === activeTrackTab);
  const visibleStories = showAllStories
    ? SUCCESS_STORIES
    : SUCCESS_STORIES.slice(0, 6);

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
            <span className="text-lav">Online Algebra Tutors</span>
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
                  FROM $15/HR
                </span>
                <span>Learn Algebra with Tuitioned</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="mt-4 mb-5 text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[50px]"
              >
                Online Algebra Tutors: Get{" "}
                <span className="font-serif italic font-normal text-lav">
                  1-on-1 Private Algebra Lessons
                </span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="mb-6 max-w-[650px] space-y-3 text-[15.5px] leading-relaxed text-[#c9d1cb]"
              >
                <p>
                  Need an online algebra tutor so that your child can learn
                  variables, equations, and functions?
                </p>
                <p>
                  Our expert virtual algebra teachers provide personalized
                  lessons in Pre-Algebra,{" "}
                  <Link
                    href="/math/algebra-1"
                    className="font-semibold text-lav underline underline-offset-2 hover:text-white"
                  >
                    Algebra I
                  </Link>
                  , and{" "}
                  <Link
                    href="/math/algebra-2"
                    className="font-semibold text-lav underline underline-offset-2 hover:text-white"
                  >
                    Algebra II
                  </Link>
                  . Get 1-on-1 lessons tailored to your syllabus, build strong
                  algebra skills, and see real academic improvement.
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
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Book A Free Algebra Class</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a className={btnLav} href="#algebra-curriculum">
                  Explore Algebra Tracks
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
                    alt="Online Algebra Tutoring at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Virtual Algebra Mentors
                  </div>
                  <h2 className="mb-4 text-xl font-bold leading-snug tracking-tight">
                    Variables, Equations &amp; Functions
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
                      3+ Years Experience · Vetted Math Grads
                    </span>
                  </div>
                  <div className="rounded-xl border-[1.5px] border-line bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink">
                    {scene.subText} · <b>Free Demo</b>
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
          Pre-Algebra, Algebra I &amp; Algebra II · US Common Core &amp; State Standards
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

      {/* Why Choose Tuitioned Algebra Tutors */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Vetted Algebra Specialists
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                Why Choose Tuitioned{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Algebra Tutors
                </span>
              </h2>
            </div>
            <a
              className={btnCoral}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Book A Free DEMO Session</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.text}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: (idx % 4) * 0.04 }}
                whileHover={{ y: -3 }}
                className={`flex flex-col justify-between rounded-[18px] border-2 border-line p-4 shadow-[4px_4px_0_#16130f] ${pillar.bg}`}
              >
                <span className="mb-3 grid h-7 w-7 place-items-center rounded-full border-[1.5px] border-line bg-white text-xs font-extrabold">
                  ✓
                </span>
                <p className="text-sm font-bold leading-snug text-ink">
                  {pillar.text}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Abstract Thinking Transition + Specific Focus */}
          <div className="mt-10 grid grid-cols-1 items-center gap-8 rounded-[24px] border-2 border-line bg-white p-7 shadow-[6px_6px_0_#16130f] sm:p-9 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                <Target className="h-3.5 w-3.5 text-[#FF4422]" />
                Gateway to Mathematical Confidence
              </span>
              <p className="text-[16px] leading-relaxed text-muted">
                Algebra is often the first time students encounter abstract
                mathematical thinking. When taught well, it becomes a gateway to
                mathematical confidence. Our virtual algebra tutors specialize
                in making this critical transition smooth and successful.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-line bg-cream p-5 shadow-[4px_4px_0_#16130f] lg:col-span-6">
              <div className="mb-3 text-xs font-extrabold uppercase tracking-wider text-muted">
                We focus specifically on:
              </div>
              <ul className="space-y-2.5 text-sm font-semibold text-ink">
                {SPECIFIC_FOCUS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4422]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Personalized One-on-One Support + Qualified Tutors + Flexible Scheduling */}
      <section className="border-y-2 border-line bg-white py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-start gap-10 px-5 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Individualized Guidance
            </div>
            <h2 className="mb-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              Personalized{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                One-on-One
              </span>{" "}
              Support
            </h2>

            <div className="space-y-4 text-[15.5px] leading-relaxed text-muted">
              <p>
                We recognize that every student approaches algebra differently.
                Some struggle with variables and equations. Others grasp
                concepts quickly but make careless mistakes. Some have gaps from
                earlier coursework that hold them back.
              </p>
              <p>
                That&apos;s why our platform pairs students with mentors who
                provide individualized guidance, adapting lessons to each
                learner&apos;s pace, learning style, and specific challenges.
                Whether your child needs foundational support in pre-algebra or
                is ready for advanced topics, our instructors craft personalized
                lesson plans and closely follow them.
              </p>
              <p>
                All instruction aligns with{" "}
                <a
                  href="https://tuition-ed.com/us-curriculum/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue underline underline-offset-2"
                >
                  US curriculum
                </a>{" "}
                standards and is flexible enough to address your child&apos;s
                unique needs.
              </p>
            </div>

            <div className="mt-7">
              <a
                className={btnCoral}
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Book A Free DEMO Session</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>

          <div className="space-y-6 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-[22px] border-2 border-line bg-[#BAE6FD]/50 p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="mb-2 flex items-center gap-2 text-lg font-bold text-ink">
                <Award className="h-5 w-5 text-[#FF4422]" />
                <h3>Qualified Tutors</h3>
              </div>
              <p className="text-[14.5px] leading-relaxed text-ink/90">
                At Tuitioned, our core pillar is tutor quality. We work with
                tutors who have 3 years + of tutoring experience and must hold a
                bachelor&apos;s degree in mathematics. We follow a structured
                framework for screening tutors. Our tutors are trained to teach
                according to the US Common Core Standards.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.08 }}
              className="rounded-[22px] border-2 border-line bg-[#FEF08A]/70 p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="mb-2 flex items-center gap-2 text-lg font-bold text-ink">
                <Clock className="h-5 w-5 text-[#FF4422]" />
                <h3>Flexible Scheduling</h3>
              </div>
              <p className="text-[14.5px] leading-relaxed text-ink/90">
                Our tutoring sessions can be scheduled at a convenient, flexible
                time, which allows students to balance school, extracurricular
                activities, and family time.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Meet Our Algebra Tutors */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                DTU Engineers &amp; Certified Math Educators
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
                Meet Our{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Algebra Tutors
                </span>
              </h2>
            </div>
            <a
              className={btnCoral}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Book A Free Algebra Class</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {ALGEBRA_TUTORS.map((tutor, idx) => {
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
                        alt={`${tutor.name} - Online Algebra Tutor`}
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

      {/* What Our Tutors Offer in Online Algebra Tutoring Lessons */}
      <section
        id="algebra-curriculum"
        className="border-y-2 border-line bg-white py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[660px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Pre-Algebra to Algebra 2 &amp; Test Prep
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                What Our Tutors Offer in{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Online Algebra Tutoring
                </span>{" "}
                Lessons
              </h2>
              <p className="text-[16px] leading-relaxed text-muted">
                <a
                  href="https://tuition-ed.com/tutors/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue underline underline-offset-2"
                >
                  Our tutors
                </a>{" "}
                support a comprehensive curriculum from pre-algebra to Algebra 2
                with structured guidance and consistent support.
              </p>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full border-2 border-line bg-cream p-1.5 shadow-[4px_4px_0_#16130f]"
              role="tablist"
              aria-label="Algebra Curriculum Tracks"
            >
              {CURRICULUM_TABS.map((tab) => {
                const isActive = activeTrackTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTrackTab(tab.id)}
                    className={`relative cursor-pointer rounded-full px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="algebraTrackPill"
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
              key={activeTrackTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {visibleTracks.map((track) => (
                <div
                  key={track.id}
                  className={`flex flex-col justify-between rounded-[22px] border-2 border-line p-6 shadow-[5px_5px_0_#16130f] ${track.bg}`}
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line px-2.5 py-0.5 text-[11px] font-extrabold text-ink"
                        style={{ backgroundColor: track.pill }}
                      >
                        <Calculator className="h-3 w-3" />
                        {track.gradeLabel}
                      </span>
                    </div>

                    <h3 className="mb-2 text-2xl font-bold">
                      {track.href ? (
                        track.href.startsWith("/") ? (
                          <Link
                            href={track.href}
                            className="underline decoration-2 underline-offset-4 hover:text-blue"
                          >
                            {track.title}
                          </Link>
                        ) : (
                          <a
                            href={track.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-2 underline-offset-4 hover:text-blue"
                          >
                            {track.title}
                          </a>
                        )
                      ) : (
                        track.title
                      )}
                    </h3>

                    <p className="mb-4 text-[14px] leading-relaxed text-ink/90">
                      {track.desc}
                    </p>

                    <div className="rounded-xl border border-line bg-white/90 p-4">
                      <div className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-muted">
                        Topics include:
                      </div>
                      <ul className="space-y-1.5 text-sm font-semibold text-ink">
                        {track.topics.map((topic) => (
                          <li key={topic} className="flex items-start gap-2">
                            <span className="text-[#FF4422]">•</span>
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-9 flex flex-col items-start justify-between gap-4 rounded-2xl border-2 border-line bg-cream p-6 shadow-[4px_4px_0_#16130f] sm:flex-row sm:items-center">
            <p className="text-[15.5px] font-semibold text-ink">
              Ready for personalized Pre-Algebra, Algebra 1, Algebra 2, or test
              prep support?
            </p>
            <a
              className={`${btnCoral} shrink-0`}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Connect With an Algebra Tutor</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* What Makes Our Algebra Instruction Different */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[740px]">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Teaching Methodology
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              What Makes Our Algebra{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Instruction Different
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {INSTRUCTION_DIFFERENCES.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`rounded-[22px] border-2 border-line p-6 shadow-[5px_5px_0_#16130f] ${item.bg}`}
              >
                <div className="mb-3 flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-[#FF4422]" />
                  <h3 className="text-xl font-bold leading-snug">
                    {item.title}
                  </h3>
                </div>
                <p className="text-[15px] leading-relaxed text-ink/90">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* An Interactive Online Platform + Proven Results & Math Anxiety Relief */}
      <section className="border-y-2 border-line bg-lav2 py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          {/* Interactive Platform */}
          <div className="mb-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="relative flex px-2 py-4 sm:px-5 sm:py-5 lg:col-span-7">
              <div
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
              </div>

              <div className="relative z-10 flex w-full flex-col justify-between rounded-[22px] border-2 border-line bg-white p-7 shadow-[6px_6px_0_#16130f]">
                <div>
                  <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink">
                    <MonitorPlay className="h-4 w-4" />
                    2-Way Live Interaction
                  </span>
                  <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                    An Interactive Online Platform to Build Algebra Skills
                  </h2>
                  <p className="mb-5 text-[15px] leading-relaxed text-muted">
                    Our platform has qualified tutors with specialized teaching
                    methods and modern technology. Live, interactive sessions at
                    Tuitioned allow real-time interaction with tutors and 2 way
                    communication.
                  </p>

                  <div className="space-y-2.5">
                    {PLATFORM_FEATURES.map((feat) => (
                      <div
                        key={feat.name}
                        className="rounded-xl border border-line bg-cream px-4 py-2.5 text-sm text-ink"
                      >
                        <b>{feat.name}:</b>{" "}
                        <span className="text-muted">{feat.detail}</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-sm font-semibold text-ink/85">
                    These tools help students learn at their own pace while
                    staying accountable to their learning goals.
                  </p>
                </div>

                <div className="mt-6">
                  <a
                    className={btnCoral}
                    href="https://new.tuition-ed.com/get-a-free-trial"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Get A Free Trial Session With Algebra Tutor</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </div>

            {/* Confidence Building & Math Anxiety Relief */}
            <div className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-[#FEF08A] p-7 shadow-[6px_6px_0_#16130f] lg:col-span-5">
              <div>
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold">
                  <HeartHandshake className="h-3.5 w-3.5 text-[#FF4422]" />
                  Patience &amp; Encouragement
                </span>
                <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight">
                  Confidence Building &amp;{" "}
                  <span className="font-serif italic font-normal text-[#FF4422]">
                    Math Anxiety Relief
                  </span>
                </h2>
                <p className="mb-4 text-[14.5px] leading-relaxed text-ink/85">
                  Tuitioned tutors understand how algebra anxiety develops. A bad
                  experience, a rushed teacher, a missed concept—these create a
                  spiral where students avoid challenges and fall further
                  behind. Our tutors break this cycle.
                </p>
                <div className="mb-3 text-xs font-extrabold uppercase tracking-wider text-ink/80">
                  Our algebra tutors help students:
                </div>
                <ul className="mb-5 space-y-2 text-sm font-semibold text-ink">
                  {ANXIETY_RELIEF_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4422]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="rounded-xl border border-line bg-white/90 p-3.5 text-xs font-semibold leading-relaxed text-ink">
                This confidence often extends beyond algebra—students
                participate more in class, tackle harder problems, and develop
                resilience that helps across all subjects.
              </p>
            </div>
          </div>

          {/* Proven Results in Algebra */}
          <div className="rounded-[24px] border-2 border-line bg-white p-7 shadow-[6px_6px_0_#16130f] sm:p-9">
            <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="mb-1 text-xs font-extrabold uppercase tracking-wider text-muted">
                  Measurable Improvement
                </div>
                <h2 className="text-3xl font-bold leading-tight tracking-tight">
                  Proven Results in{" "}
                  <span className="font-serif italic font-normal text-[#FF4422]">
                    Algebra
                  </span>
                </h2>
                <p className="mt-2 text-[15.5px] text-muted">
                  Our students show measurable improvement—not just in grades,
                  but in confidence and actual understanding.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROVEN_HIGHLIGHTS.map((item) => (
                <div
                  key={item.quote}
                  className={`rounded-2xl border-2 border-line p-4 shadow-[3px_3px_0_#16130f] ${item.bg}`}
                >
                  <div className="mb-2 flex gap-0.5 text-[#FF4422]">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className="h-3.5 w-3.5 fill-[#FF4422] text-[#FF4422]"
                      />
                    ))}
                  </div>
                  <p className="mb-1.5 text-sm font-bold text-ink">
                    {item.quote}
                  </p>
                  <p className="text-xs font-semibold text-muted">
                    – {item.author}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-line bg-cream p-5">
              <div className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-muted">
                Beyond test scores, we see:
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {BEYOND_SCORES.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 text-sm font-semibold text-ink"
                  >
                    <span className="text-[#FF4422]">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Algebra Instruction at Affordable Rates + Specialized Support for International Students */}
      <section className="bg-white py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 gap-8 px-5 lg:grid-cols-2">
          {/* Affordable Rates */}
          <div className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-[#FEF08A]/70 p-7 shadow-[6px_6px_0_#16130f] sm:p-8">
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                <DollarSign className="h-3.5 w-3.5 text-[#FF4422]" />
                Starting at $15/hr · Transparent Pricing
              </span>
              <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                Quality Algebra Instruction at{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Affordable Rates
                </span>
              </h2>
              <p className="mb-5 text-[15px] leading-relaxed text-ink/90">
                We believe expert algebra instruction should be accessible. Our
                transparent pricing ensures you get specialized expertise
                without premium pricing.
              </p>

              <div className="mb-2 text-xs font-extrabold uppercase tracking-wider text-ink/80">
                What You Get:
              </div>
              <ul className="mb-5 space-y-2 text-sm font-semibold text-ink">
                {AFFORDABLE_GETS.map((g) => (
                  <li key={g} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4422]" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>

              <p className="mb-6 rounded-xl border border-line bg-white/90 p-4 text-xs leading-relaxed text-ink">
                <b>Free demo session:</b> Book a free introductory session to
                meet your potential tutor, see their teaching style, and
                determine if our approach aligns with your child&apos;s algebra
                learning needs. No commitment required.
              </p>
            </div>

            <a
              className={`${btnCoral} w-full`}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Want to Master Algebra</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* Specialized Support for International Students */}
          <div className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-[#BAE6FD]/45 p-7 shadow-[6px_6px_0_#16130f] sm:p-8">
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                <Globe2 className="h-3.5 w-3.5 text-[#FF4422]" />
                US, IB, AP &amp; International Curricula
              </span>
              <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                Specialized Support for{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  International Students
                </span>
              </h2>
              <p className="mb-5 text-[15px] leading-relaxed text-ink/90">
                Tuitioned is the trusted choice for international students
                seeking quality algebra instruction. Our tutors have worked with
                diverse student populations and understand different curricula
                and educational systems.
              </p>

              <div className="mb-2 text-xs font-extrabold uppercase tracking-wider text-ink/80">
                What Sets Us Apart:
              </div>
              <ul className="mb-6 space-y-2 text-sm font-semibold text-ink">
                {INTERNATIONAL_APART.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4422]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border-2 border-line bg-white p-4 shadow-[3px_3px_0_#16130f]">
              <h3 className="mb-1 text-sm font-extrabold text-ink">
                US Curriculum Alignment
              </h3>
              <p className="text-xs leading-relaxed text-muted">
                Our tutors are well-versed in US algebra standards at every
                level. Whether your child is new to US schools or has been in
                the system, our instruction aligns with what they&apos;ll see on
                classroom tests and standardized exams.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Student & Parent Success Stories */}
      <section className="border-t-2 border-line py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border-2 border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold">
                <Star className="h-3.5 w-3.5 fill-ink text-ink" />
                <span>5.0★ Student &amp; Parent Outcomes</span>
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
                Student &amp; Parent{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Success Stories
                </span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowAllStories((prev) => !prev)}
              className={btnLav}
            >
              {showAllStories ? "Show fewer stories" : "View all 8 stories"}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleStories.map((story) => (
              <motion.div
                key={story.author}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                className={`flex flex-col justify-between rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${story.bg}`}
              >
                <div>
                  <div className="mb-2 flex items-center gap-1 text-[#FF4422]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="h-4 w-4 fill-[#FF4422] text-[#FF4422]"
                      />
                    ))}
                  </div>
                  <h3 className="mb-2 text-base font-extrabold text-ink">
                    {story.title}
                  </h3>
                  <p className="mb-4 text-[14px] leading-relaxed text-ink/90">
                    “{story.quote}”
                  </p>
                </div>
                <div className="border-t border-black/10 pt-3 text-xs font-bold text-muted">
                  — {story.author}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Getting Started is Simple (4 Steps) */}
      <section className="border-t-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                4 Easy Steps
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
                Getting Started is{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Simple
                </span>
              </h2>
            </div>
            <a
              className={btnCoral}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Start Your Free Algebra Trial Today</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GETTING_STARTED_STEPS.map((item, idx) => (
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
                  {"href" in item && item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-2 underline-offset-4 hover:text-blue"
                    >
                      {item.title}
                    </a>
                  ) : (
                    item.title
                  )}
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
                Free Algebra Demo
              </div>
              <span className="hidden rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[10px] font-extrabold sm:inline-block">
                From $15/hr
              </span>
            </div>

            <div className="relative px-6 py-10 text-center sm:px-12 sm:py-12">
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-[#FF4422]" />
                No Commitment Required · Live 1-on-1 Trial
              </span>

              <h2 className="mx-auto max-w-[700px] text-2xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl">
                Ready to Master{" "}
                <span className="inline-block bg-[#FF4422] px-2.5 py-0.5 text-white">
                  Pre-Algebra, Algebra 1 &amp; 2?
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-[600px] text-[15.5px] leading-relaxed text-muted">
                Book a free introductory session to meet your algebra tutor,
                experience our interactive digital whiteboard, and get a
                personalized plan tailored to your syllabus.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Start Your Free Algebra Trial Today</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link className={btnLav} href="/math">
                  All Online Math Tutors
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
            {ALGEBRA_FAQS.map((faq, index) => {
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
                    <span>Q: {faq.q}</span>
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
