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
  BookOpen,
  Globe2,
  CheckCircle2,
  GraduationCap,
  HeartHandshake,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "kg-lime",
    gridBg: "#A3FF66",
    pillText: "Play-Based · 40–50 Min",
    subText: "Foundational Math, Reading & Writing Skills",
    cursorText: "US State Standards",
    cursorBg: "#FF4422",
  },
  {
    id: "kg-pink",
    gridBg: "#FBCFE8",
    pillText: "17,000+ Hours Delivered",
    subText: "Certified Early Childhood Educators",
    cursorText: "Free 15-Min Trial",
    cursorBg: "#1f4fff",
  },
  {
    id: "kg-sky",
    gridBg: "#BAE6FD",
    pillText: "5-Stage Tutor Vetting",
    subText: "Safe Sign-Ins & Personalised Weekly Plans",
    cursorText: "Ages 4 to 6 Years",
    cursorBg: "#7c3aed",
  },
] as const;

const MARQUEE_ITEMS = [
  "PLAY-BASED 40–50 MIN LESSONS",
  "US STATE STANDARDS & GLOBAL CURRICULUM",
  "FOUNDATIONAL MATH · READING · WRITING",
  "17,000+ HOURS DELIVERED",
  "5-STAGE VETTED EARLY CHILDHOOD TUTORS",
  "FREE 15-MINUTE TRIAL ACTIVITY",
  "MONTHLY PROGRESS NOTES & PRINTABLES",
  "SCIENCE OF READING & PHONICS",
  "AGES 4 TO 6 YEARS",
];

const WHY_PARENTS_CHOOSE = [
  {
    title: "Customizable Global Curriculum",
    desc: "Aligned with US State Standards and adaptable for international curricula with visual scaffolding.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    title: "Short, focused lessons",
    desc: "Play-based 40–50 minute online sessions paced around your kindergartener’s attention span.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    title: "Trusted Tutors",
    desc: "We provide trusted, background-checked registered tutors from Tuitioned’s tutor network with over 17,000 hours delivered.",
    href: "https://tuition-ed.com/tutors/",
    bg: "bg-[#FEF08A]/65",
  },
  {
    title: "Flexible formats",
    desc: "Adaptive 1-on-1 pacing and weekly plans tailored to your family routine and child’s readiness.",
    bg: "bg-[#FBCFE8]/50",
  },
  {
    title: "Progress tracking",
    desc: "Monthly progress notes detailing next steps, sight-word flashcards, and printable practice sheets.",
    bg: "bg-lav2",
  },
  {
    title: "Free trial demo",
    desc: "Meet a friendly early childhood tutor in a free 15-minute trial before committing to regular lessons.",
    bg: "bg-[#a7f3d0]/45",
  },
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    num: "01",
    desc: "Meet a friendly early childhood tutor during a free 15-minute trial to try a short, fun activity.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    num: "02",
    desc: "Play a quick learning game to check your child's starting level in core areas, such as letters, sounds, and counting.",
    bg: "bg-[#FBCFE8]/45",
  },
  {
    num: "03",
    desc: "Receive a personalised weekly learning plan featuring a simple one-page activity sheet for at-home practice.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    num: "04",
    desc: "Learn through live 40–50 minute sessions, adjusting the speed based on your child's attention span and readiness.",
    bg: "bg-[#FEF08A]/60",
  },
  {
    num: "05",
    desc: "Review monthly progress notes detailing your child's next steps and printable resources, such as sight-word flashcards and coloring sheets.",
    bg: "bg-lav2",
  },
] as const;

const SYLLABUS_TABS = [
  { id: "math", label: "Mathematics (5 Domains)" },
  { id: "ela", label: "English Language Arts (ELA)" },
  { id: "both", label: "View Complete Syllabus" },
] as const;

type SyllabusTab = (typeof SYLLABUS_TABS)[number]["id"];

const MATH_DOMAINS = [
  {
    code: "K.CC",
    title: "Counting and Cardinality (K.CC)",
    bg: "bg-[#FEF08A]/65",
    items: [
      "Count to 100 by ones and by tens",
      "Count forward beginning from a given number within the known sequence",
      "Write numbers from 0 to 20 and represent a number of objects with a written numeral 0-20",
      "When counting objects, say the number names in the standard order, pairing each object with one number name",
      "Understand that the last number name said tells the number of objects counted",
      "Count to answer “how many?” questions about as many as 20 things",
      "Identify whether the number of objects in one group is greater than, less than, or equal to the number of objects in another group",
    ],
  },
  {
    code: "K.OA",
    title: "Operations and Algebraic Thinking (K.OA)",
    bg: "bg-[#A3FF66]/40",
    items: [
      "Model simple joining and separating situations with sets of objects, or eventually with equations such as 5 + 2 = 7 and 7 – 2 = 5",
    ],
  },
  {
    code: "K.NBT",
    title: "Number and Operations in Base Ten (K.NBT)",
    bg: "bg-[#BAE6FD]/45",
    items: ["Work with numbers 11-19 to understand place value"],
  },
  {
    code: "K.MD",
    title: "Measurement and Data (K.MD)",
    bg: "bg-[#FBCFE8]/50",
    items: [
      "Describe and compare measurable attributes",
      "Classify objects and count the number of objects in categories",
    ],
  },
  {
    code: "K.G",
    title: "Geometry (K.G)",
    bg: "bg-lav2",
    items: [
      "Identify and describe shapes",
      "Analyze, compare, create, and compose shapes",
    ],
  },
] as const;

const ELA_DOMAINS = [
  {
    code: "K.RF",
    title: "Reading: Foundational Skills (K.RF)",
    bg: "bg-[#A3FF66]/40",
    items: [
      "Print concepts (understanding books have front/back covers, title pages)",
      "Read common high-frequency words by sight (e.g., the, of, to, you, she, my, is, are, do, does)",
      "Distinguish between similarly spelled words by identifying the sounds of the letters that differ",
      "Phonological awareness and phonics",
    ],
  },
  {
    code: "K.RL",
    title: "Reading: Literature (K.RL)",
    bg: "bg-[#BAE6FD]/45",
    items: [
      "Recognize common types of texts (e.g., storybooks, poems)",
      "With prompting and support, name the author and illustrator of a story and define the role of each",
      "With prompting and support, compare and contrast the adventures and experiences of characters in familiar stories",
      "Retell familiar stories with key details",
    ],
  },
  {
    code: "K.RI",
    title: "Reading: Informational Text (K.RI)",
    bg: "bg-[#FEF08A]/65",
    items: [
      "With prompting and support, ask and answer questions about key details in a text",
      "With prompting and support, identify the main topic and retell key details of a text",
    ],
  },
  {
    code: "K.W",
    title: "Writing (K.W)",
    bg: "bg-[#FBCFE8]/50",
    items: [
      "Use a combination of drawing, dictating, and writing to compose opinion pieces",
      "Use a combination of drawing, dictating, and writing to compose informative/explanatory texts",
      "Use a combination of drawing, dictating, and writing to narrate a single event or several loosely linked events",
    ],
  },
  {
    code: "K.SL",
    title: "Speaking and Listening (K.SL)",
    bg: "bg-lav2",
    items: [
      "Participate in collaborative conversations with diverse partners about kindergarten topics and texts with peers and adults",
      "Follow agreed-upon rules for discussions (e.g., listening to others and taking turns speaking)",
      "Describe familiar people, places, things, and events and, with prompting and support, provide additional detail",
    ],
  },
  {
    code: "K.L",
    title: "Language (K.L)",
    bg: "bg-[#a7f3d0]/45",
    items: [
      "Demonstrate command of the conventions of standard English grammar and usage when writing or speaking, including printing upper- and lowercase letters and using frequently occurring nouns and verbs",
      "Capitalize the first word in a sentence and the pronoun I",
      "Recognize and name end punctuation",
      "Write a letter or letters for most consonant and short-vowel sounds (phonemes)",
      "Spell simple words phonetically, drawing on knowledge of sound-letter relationships",
      "Sort common objects into categories (e.g., shapes, foods) to gain a sense of the concepts the categories represent",
    ],
  },
] as const;

const EARLY_LITERACY_SKILLS = [
  {
    title: "Letter knowledge and phonemic awareness",
    desc: "Develop letter knowledge and phonemic awareness to build decoding foundations.",
    bg: "bg-[#FEF08A]/65",
  },
  {
    title: "Systematic phonics and decoding",
    desc: "Practice systematic phonics rooted in the Science of reading, utilizing multi-sensory techniques, such as tactile letter tracing, inspired by Orton-Gillingham to read simple CVC words (like “cat” and “dog”).",
    bg: "bg-[#A3FF66]/40",
  },
  {
    title: "Sight-word",
    desc: "Improve sight-word recognition through playful games and spaced repetition.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    title: "Guided shared reading",
    desc: "Interactive picture-book sessions that model decoding, ask comprehension questions, and encourage story retell.",
    bg: "bg-[#FBCFE8]/50",
  },
  {
    title: "Listening comprehension and vocabulary",
    desc: "Oral language routines that expand word knowledge, following directions, and answering simple who/what/where questions.",
    bg: "bg-lav2",
  },
  {
    title: "Early writing readiness",
    desc: "Build early writing readiness through pre-writing strokes and letter formation.",
    bg: "bg-[#a7f3d0]/45",
  },
  {
    title: "Fluency and expression",
    desc: "Enhance reading fluency using repeated readings and echo reading techniques.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    title: "Practice plans",
    desc: "Execute practice plans using printable resources, such as tracing sheets and coloring pages.",
    bg: "bg-[#FEF08A]/65",
  },
] as const;

const VETTING_STAGES = [
  "We maintain a network of tutors with early childhood experience.",
  "Enforce rigorous selection protocols, including background checks and identity verifications.",
  "We hire teachers from recognized universities to deliver lessons.",
  "We execute ongoing quality control through regular observations and parent feedback.",
  "We implement safe platform practices, such as secure sign-ins and controlled video access through Tuitioned learning dashboard.",
] as const;

const KINDERGARTEN_FAQS = [
  {
    q: "What age is best for this program?",
    a: "Children aged 4 year to 6 year benefit most from this program, particularly in the months before and during their entry into kindergarten.",
  },
  {
    q: "What device and tech do we need?",
    a: "A laptop, desktop computer, or tablet with a stable internet connection, webcam, and microphone to join live sessions through Tuitioned’s secure learning dashboard—plus optional printer access for one-page activity sheets, sight-word flashcards, and coloring pages.",
  },
  {
    q: "Do you offer tutoring for kindergarten students in small groups?",
    a: "Tuitioned offers flexible formats tailored to young learners, centered on play-based 40–50 minute online lessons paced around your child’s attention span and readiness. Book a free 15-minute trial to discuss the best format for your child.",
  },
  {
    q: "Do parents need to be present during the lesson?",
    a: "Parents are encouraged to join the free 15-minute trial and are welcome nearby during early sessions to help young learners settle in, while also receiving a one-page weekly activity sheet and monthly progress notes.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function KindergartenTutorsPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [syllabusTab, setSyllabusTab] = useState<SyllabusTab>("math");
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
            <span className="text-lav">Online tutoring for kindergarten</span>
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
                  AGES 4–6 · PLAY-BASED
                </span>
                <span>40–50 Minute Live Interactive Sessions</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="mt-4 mb-4 text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[50px]"
              >
                Online Tutoring For{" "}
                <span className="font-serif italic font-normal text-lav">
                  Kindergarten
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="mb-4 max-w-[650px] text-lg font-semibold leading-snug text-[#e4eae5]"
              >
                Live Interactive sessions with certified teachers to develop
                foundational math, reading and writing skills
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.14 }}
                className="mb-6 max-w-[650px] space-y-3 text-[15.5px] leading-relaxed text-[#c9d1cb]"
              >
                <p>
                  Tuitioned provides{" "}
                  <a
                    href="https://tuition-ed.com/tutors/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-lav underline underline-offset-2 hover:text-white"
                  >
                    trained tutors
                  </a>{" "}
                  in early childhood education for{" "}
                  <a
                    href="https://en.wikipedia.org/wiki/Kindergarten"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-lav underline underline-offset-2 hover:text-white"
                  >
                    Kindergarten
                  </a>{" "}
                  tutoring in the United States. Our kindergarten tutors provide
                  play-based, 40-50 minute online lessons aligned with US State
                  Standards and adaptable for international curriculum.
                  Tuitioned tutors help in building reading, writing and,
                  foundational math skills.
                </p>
                <p>
                  Book a free trial to meet a kindergarten tutor and receive a
                  personalised learning plan for your kid.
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
                  <span>Claim a Free Session</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a className={btnLav} href="#kg-syllabus">
                  Explore Kindergarten Syllabus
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
                <div className="relative flex h-48 items-center justify-center border-b-2 border-line bg-white p-4">
                  <img
                    src="/illustrations/kids-studying-from-home-animate.svg"
                    alt="Online Tutoring for Kindergarten at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Early Childhood Learning
                  </div>
                  <h2 className="mb-4 text-xl font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <div className="rounded-xl border-[1.5px] border-line bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink">
                    Free 15-Min Trial Activity · <b>Personalised Weekly Plan</b>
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
          Play-Based Early Childhood Tutoring · US State Standards &amp; Global Curriculum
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

      {/* Why Parents Choose Tuitioned Tutoring Services for Kindergarten */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                6 Primary Reasons
              </div>
              <h2 className="mb-2 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                Why Parents Choose Tuitioned Tutoring Services for{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Kindergarten
                </span>
              </h2>
              <p className="text-[16px] text-muted">
                Parents choose our tutoring services for 6 primary reasons:
              </p>
            </div>
            <a
              className={`${btnCoral} shrink-0`}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Book Kindergarten Tutoring Session</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_PARENTS_CHOOSE.map((reason, idx) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: (idx % 3) * 0.05 }}
                whileHover={{ y: -3 }}
                className={`flex flex-col rounded-[20px] border-2 border-line p-6 shadow-[5px_5px_0_#16130f] ${reason.bg}`}
              >
                <span className="mb-3 grid h-7 w-7 place-items-center rounded-full border-[1.5px] border-line bg-white text-xs font-extrabold">
                  ✓
                </span>
                <h3 className="mb-2 text-xl font-bold">{reason.title}</h3>
                <p className="text-[14.5px] leading-relaxed text-ink/90">
                  {reason.desc}{" "}
                  {"href" in reason && reason.href && (
                    <a
                      href={reason.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-blue underline underline-offset-2"
                    >
                      Explore Tutors →
                    </a>
                  )}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How Our Online Kindergarten Lessons Work (Step-by-Step) */}
      <section className="border-y-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-[740px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                5-Step Play-Based Process
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                How Our Online Kindergarten{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Lessons Work
                </span>{" "}
                (Step-by-Step)
              </h2>
              <p className="text-[16px] leading-relaxed text-muted">
                Our online kindergarten classes follow a 5-step play-based
                process to keep your child engaged without pressure:
              </p>
            </div>
            <a
              className={`${btnCoral} shrink-0`}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Meet Your Kindergarten Teacher</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {HOW_IT_WORKS_STEPS.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className={`group flex flex-col rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${step.bg}`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-line bg-white text-xs font-extrabold shadow-[2px_2px_0_#16130f]">
                    {step.num}
                  </span>
                  <span className="rounded-full border-[1.5px] border-line bg-white px-2 py-0.5 text-[10px] font-bold uppercase">
                    Step {step.num}
                  </span>
                </div>
                <p className="mb-4 text-[13.5px] font-medium leading-relaxed text-ink">
                  {step.desc}
                </p>
                <div className="mt-auto flex justify-end">
                  <ArrowRight className="h-4 w-4 text-ink transition-transform duration-200 group-hover:translate-x-1.5" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Syllabus For Our Kindergarten Tutoring Program */}
      <section id="kg-syllabus" className="bg-lav2 py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[660px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                2 Core Academic Subjects
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                Syllabus For Our{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Kindergarten Tutoring
                </span>{" "}
                Program
              </h2>
              <p className="text-[15.5px] leading-relaxed text-muted">
                The syllabus for our kindergarten tutoring program covers 2 core
                academic subjects: <b>Mathematics</b> and{" "}
                <b>English Language Arts</b>.
              </p>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full border-2 border-line bg-white p-1.5 shadow-[4px_4px_0_#16130f]"
              role="tablist"
              aria-label="Kindergarten Syllabus"
            >
              {SYLLABUS_TABS.map((tab) => {
                const isActive = syllabusTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSyllabusTab(tab.id)}
                    className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition sm:text-sm ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="kgSyllabusPill"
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
              key={syllabusTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-10"
            >
              {(syllabusTab === "math" || syllabusTab === "both") && (
                <div className="rounded-[24px] border-2 border-line bg-white p-6 shadow-[6px_6px_0_#16130f] sm:p-8">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b-2 border-line/10 pb-5">
                    <div>
                      <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                        <Calculator className="h-3.5 w-3.5 text-[#FF4422]" />
                        5 Core Domains
                      </span>
                      <h3 className="text-2xl font-bold sm:text-3xl">
                        Mathematics
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        Our kindergarten mathematics syllabus is organized into 5
                        core domains: Counting and Cardinality, Operations and
                        Algebraic Thinking, Number and Operations in Base Ten,
                        Measurement and Data, and Geometry.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {MATH_DOMAINS.map((dom) => (
                      <div
                        key={dom.code}
                        className={`rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${dom.bg}`}
                      >
                        <h4 className="mb-3 text-lg font-bold text-ink">
                          {dom.title}
                        </h4>
                        <ul className="space-y-1.5 text-sm font-medium text-ink/90">
                          {dom.items.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="text-[#FF4422]">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(syllabusTab === "ela" || syllabusTab === "both") && (
                <div className="rounded-[24px] border-2 border-line bg-white p-6 shadow-[6px_6px_0_#16130f] sm:p-8">
                  <div className="mb-6 border-b-2 border-line/10 pb-5">
                    <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#BAE6FD] px-3 py-1 text-xs font-extrabold text-ink">
                      <BookOpen className="h-3.5 w-3.5 text-[#FF4422]" />
                      Read · Recognize · Compose · Participate
                    </span>
                    <h3 className="text-2xl font-bold sm:text-3xl">
                      English Language Arts (ELA)
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      Our English Language Arts curriculum focuses on 4 primary
                      literacy categories: Read, Recognize, Compose, Participate
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {ELA_DOMAINS.map((dom) => (
                      <div
                        key={dom.code}
                        className={`rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${dom.bg}`}
                      >
                        <h4 className="mb-3 text-lg font-bold text-ink">
                          {dom.title}
                        </h4>
                        <ul className="space-y-1.5 text-sm font-medium text-ink/90">
                          {dom.items.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="text-[#FF4422]">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex justify-center">
            <a
              className={btnCoral}
              href="https://tuition-ed.com/us-curriculum/kindergarten/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>View Complete Kindergarten Curriculum</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* Kindergarten Math and English Support + Global Curriculum Support */}
      <section className="border-t-2 border-line bg-white py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 gap-8 px-5 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-[#FEF08A]/70 p-7 shadow-[6px_6px_0_#16130f] sm:p-8">
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                <HeartHandshake className="h-3.5 w-3.5 text-[#FF4422]" />
                Foundational Readiness
              </span>
              <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                Kindergarten Math and English Support
              </h2>
              <p className="mb-6 text-[15.5px] leading-relaxed text-ink/90">
                Our expert teachers build the academic foundation that sets your
                child up for kindergarten success. We provide specialized{" "}
                <Link
                  href="/math"
                  className="font-bold text-blue underline underline-offset-2"
                >
                  Math tutor for kindergarten
                </Link>{" "}
                and{" "}
                <Link
                  href="/english"
                  className="font-bold text-blue underline underline-offset-2"
                >
                  English
                </Link>
                .
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/math" className={`${btnLav} bg-white`}>
                Kindergarten Math Support
              </Link>
              <Link href="/english" className={`${btnLav} bg-white`}>
                Kindergarten English Support
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-[#BAE6FD]/50 p-7 shadow-[6px_6px_0_#16130f] sm:p-8">
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                <Globe2 className="h-3.5 w-3.5 text-[#FF4422]" />
                Visual Scaffolding &amp; CEFR Principles
              </span>
              <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                Global Curriculum Support
              </h2>
              <p className="mb-6 text-[15.5px] leading-relaxed text-ink/90">
                Our teaching methods, such as visual scaffolding, are highly
                adaptable because we serve globally. We incorporate principles
                from the{" "}
                <a
                  href="https://en.wikipedia.org/wiki/Common_European_Framework_of_Reference_for_Languages"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-blue underline underline-offset-2"
                >
                  Common European Framework of Reference for Languages
                </a>{" "}
                (CEFR) for international students. Our teachers adjust
                vocabulary, phonics pacing, and cultural references to ensure
                complete comprehension.
              </p>
            </div>
            <a
              className={btnCoral}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Meet with Your Kindergarten Tutor</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* Benefits of Tuitioned Online English Language Arts Tutor For Kindergarten (8 Early Literacy Skills) */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[780px]">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              8 Critical Early Literacy Skills
            </div>
            <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              Benefits of Tuitioned Online{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                English Language Arts
              </span>{" "}
              Tutor For Kindergarten
            </h2>
            <p className="text-[16px] leading-relaxed text-muted">
              Our{" "}
              <a
                href="https://assets.nu.edu/assets/resources/pageResources/WorkStudy-ChildrensReadingTutor.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue underline underline-offset-2"
              >
                kindergarten reading tutors
              </a>{" "}
              assist your child in learning 8 critical early literacy skills
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EARLY_LITERACY_SKILLS.map((skill, idx) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: (idx % 4) * 0.04 }}
                className={`rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${skill.bg}`}
              >
                <div className="mb-2 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF4422]" />
                  <h3 className="text-base font-bold leading-snug">
                    {skill.title}
                  </h3>
                </div>
                <p className="text-[13.5px] leading-relaxed text-ink/90">
                  {skill.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border-2 border-line bg-white p-6 text-center shadow-[5px_5px_0_#16130f]">
            <p className="text-[15.5px] font-semibold text-ink">
              Book a free trial to meet a kindergarten tutor, whether your child
              is transitioning from preschool and pre-kindergarten or building
              foundational readiness for the{" "}
              <Link
                href="/k-12-tutoring/1st-grade"
                className="font-bold text-blue underline underline-offset-2"
              >
                first grade
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Tutor Vetting and Safety */}
      <section className="border-t-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="rounded-[26px] border-2 border-line bg-lav2 p-7 shadow-[7px_7px_0_#16130f] sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink">
                  <ShieldCheck className="h-4 w-4" />
                  5-Stage Vetting Process
                </span>
                <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                  Tutor Vetting and{" "}
                  <span className="font-serif italic font-normal text-[#FF4422]">
                    Safety
                  </span>
                </h2>
                <p className="text-[15.5px] leading-relaxed text-ink/90">
                  <a
                    href="https://tuition-ed.com/tutors/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-blue underline underline-offset-2"
                  >
                    Tuitioned tutors
                  </a>{" "}
                  undergo a 5-stage vetting process to ensure safe, high-quality
                  instruction for kindergarten kids:
                </p>
              </div>

              <div className="space-y-3 lg:col-span-7">
                {VETTING_STAGES.map((stage, idx) => (
                  <div
                    key={stage}
                    className="flex items-start gap-3 rounded-2xl border-2 border-line bg-white p-4 shadow-[3px_3px_0_#16130f]"
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line bg-[#FEF08A] text-xs font-extrabold">
                      0{idx + 1}
                    </span>
                    <p className="text-sm font-semibold leading-snug text-ink">
                      {stage}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blue Graph-Paper Closing CTA: Book an Online Kindergarten Tutor */}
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
                Kindergarten Free Trial
              </div>
              <span className="hidden rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[10px] font-extrabold sm:inline-block">
                Ages 4 to 6
              </span>
            </div>

            <div className="relative px-6 py-10 text-center sm:px-12 sm:py-12">
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-[#FF4422]" />
                Play-Based Lessons &amp; Simple Home Practice
              </span>

              <h2 className="mx-auto max-w-[700px] text-2xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl">
                Book an Online{" "}
                <span className="inline-block bg-[#FF4422] px-2.5 py-0.5 text-white">
                  Kindergarten Tutor
                </span>
              </h2>

              <div className="mx-auto mt-4 max-w-[620px] space-y-2 text-[15.5px] leading-relaxed text-muted">
                <p>
                  Book your free trial today. Tuitioned offers{" "}
                  <a
                    href="https://tuition-ed.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue underline underline-offset-2"
                  >
                    trusted online tutoring services
                  </a>{" "}
                  for kindergarten. Play-based lessons, and simple home practice
                  to build the foundational skills in math, reading and writing.
                </p>
                <p>
                  Hit &ldquo;
                  <a
                    href="https://tuition-ed.com/book-a-free-trial/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue underline underline-offset-2"
                  >
                    Book a Free Trial
                  </a>
                  &rdquo; button to reserve a slot or write at{" "}
                  <a
                    href="mailto:contact@tuition-ed.com"
                    className="font-semibold text-blue underline underline-offset-2"
                  >
                    contact@tuition-ed.com
                  </a>
                  .
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Claim Free Demo Session</span>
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
              Frequently asked{" "}
              <span className="font-serif italic font-normal">questions</span>
            </h2>
          </div>

          <div className="mx-auto mt-9 max-w-[780px] space-y-3">
            {KINDERGARTEN_FAQS.map((faq, index) => {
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
                  <Link href="/science" className="underline hover:text-white">
                    Online Science Tutors
                  </Link>
                </li>
                <li>
                  <Link href="/english" className="underline hover:text-white">
                    Online English Tutors
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 font-bold text-white">Academics</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/k-12-tutoring/kindergarten"
                    className="underline hover:text-white"
                  >
                    Kindergarten Online Tutor
                  </Link>
                </li>
                <li>
                  <Link
                    href="/k-12-tutoring/1st-grade"
                    className="underline hover:text-white"
                  >
                    Online 1st Grade Tutor
                  </Link>
                </li>
                <li>
                  <Link
                    href="/k-12-tutoring/grade-2"
                    className="underline hover:text-white"
                  >
                    Grade 2 Tutors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/igcse-tutors"
                    className="underline hover:text-white"
                  >
                    IGCSE Tutoring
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
