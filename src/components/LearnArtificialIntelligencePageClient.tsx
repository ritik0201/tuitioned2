"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Accessibility,
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  BrainCircuit,
  Briefcase,
  Clock,
  Cpu,
  CreditCard,
  Eye,
  GraduationCap,
  Handshake,
  Headphones,
  Laptop,
  Mail,
  MessageCircle,
  MousePointer2,
  Network,
  Newspaper,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "ai-pink",
    gridBg: "#FBCFE8",
    pillText: "8 Core AI Domains",
    subText: "ML · Deep Learning · Neural Networks · NLP · Vision · RL · Ethics",
    cursorText: "Free AI Trial",
    cursorBg: "#FF4422",
  },
  {
    id: "ai-blue",
    gridBg: "#BAE6FD",
    pillText: "Avg. 6-Month Mastery",
    subText: "Zero prerequisites required — live 1-on-1 industry mentorship",
    cursorText: "Real-World Projects",
    cursorBg: "#1f4fff",
  },
  {
    id: "ai-lime",
    gridBg: "#A3FF66",
    pillText: "Interactive Whiteboards",
    subText: "Collaborative AI diagramming, Text-to-Speech & 24/7 support",
    cursorText: "Tech Cert Included",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "ARTIFICIAL INTELLIGENCE CODING BY TUITIONED",
  "BASICS OF AI · MACHINE LEARNING · DEEP LEARNING",
  "NEURAL NETWORKS · NLP · COMPUTER VISION · RL · AI ETHICS",
  "LIVE 1-ON-1 INDUSTRY PRACTITIONERS",
  "AVERAGE 6 MONTHS · NO PREREQUISITES REQUIRED",
  "CLAIM YOUR FREE ARTIFICIAL INTELLIGENCE TRIAL",
];

const ABOUT_PILLARS = [
  {
    title: "Our Story",
    desc: "Founded by AI professionals and educators who saw the need for personalized 1-on-1 AI mentorship — helping learners anywhere learn directly from industry practitioners.",
    bg: "bg-white",
    pill: "bg-[#FBCFE8]",
  },
  {
    title: "Our Vision",
    desc: "Democratize AI education so learners from every background can build high-impact skills at accessible tuition and excel in the global AI economy.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    title: "Our Team",
    desc: "Dedicated AI specialists bringing real production experience and step-by-step mentorship to every live online tutoring session.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    title: "Success Stories",
    desc: "Students go on to land top engineering roles and launch innovative AI ventures — proving you don’t just study AI at Tuitioned, you master it.",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
] as const;

const AI_TOPICS = [
  {
    num: "01",
    title: "Basics of AI",
    desc: "Foundational AI agents, search algorithms, reasoning systems, and modern problem framing.",
    icon: Bot,
    bg: "bg-white",
  },
  {
    num: "02",
    title: "Machine Learning",
    desc: "Supervised & unsupervised modeling, model evaluation, regression, classification, and feature pipelines.",
    icon: BrainCircuit,
    bg: "bg-lav2",
  },
  {
    num: "03",
    title: "Deep Learning",
    desc: "Multi-layer architectures, optimization loops, backpropagation, and representation learning at scale.",
    icon: Cpu,
    bg: "bg-[#FFF4CC]",
  },
  {
    num: "04",
    title: "Neural Networks",
    desc: "Perceptrons, activation functions, weight initialization, regularization, and training dynamics.",
    icon: Network,
    bg: "bg-[#ECFCCB]",
  },
  {
    num: "05",
    title: "Natural Language Processing",
    desc: "Tokenization, embeddings, text classification, language generation, and conversational AI workflows.",
    icon: MessageCircle,
    bg: "bg-white",
  },
  {
    num: "06",
    title: "Computer Vision",
    desc: "Convolutional layers, image classification, object detection, and visual perception applications.",
    icon: Eye,
    bg: "bg-lav2",
  },
  {
    num: "07",
    title: "Reinforcement Learning",
    desc: "Sequential decision making, reward policies, value iteration, and autonomous agent environments.",
    icon: Sparkles,
    bg: "bg-[#FFF4CC]",
  },
  {
    num: "08",
    title: "AI Ethics",
    desc: "Bias mitigation, transparency, fairness auditing, safety principles, and responsible AI deployment.",
    icon: Scale,
    bg: "bg-[#ECFCCB]",
  },
] as const;

const WHITEBOARD_HIGHLIGHTS = [
  {
    title: "Visual Learning",
    desc: "Tutors illustrate neural layers, decision trees, and pipelines interactively so abstract math becomes concrete.",
  },
  {
    title: "Collaborative Problem-Solving",
    desc: "Trace equations and architectures together in real time with live guidance promoting active mastery.",
  },
  {
    title: "Instant Feedback",
    desc: "Immediate live feedback on model design, code bugs, and conceptual intuition accelerates learning.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function LearnArtificialIntelligencePageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeTopic, setActiveTopic] = useState(0);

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
            <span className="text-[#FEF08A]">Artificial Intelligence</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>
                  Enjoy a free trial on an exclusive Artificial Intelligence
                  course
                </span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[46px]">
                Online{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Artificial Intelligence
                </span>{" "}
                Coding Tutoring by Tuitioned
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Learn AI 1-on-1 with industry practitioners who simplify complex
                concepts from foundational AI and Machine Learning to Neural
                Networks, NLP, Computer Vision, Reinforcement Learning, and AI
                Ethics.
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
                <a href="#ai-curriculum" className={btnLav}>
                  Explore 8 AI Domains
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
                    alt="Online Artificial Intelligence Tutoring at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Learn Artificial Intelligence With Tuitioned
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <div className="flex flex-wrap gap-2 text-xs font-bold">
                    <Link
                      href="/online-coding-tutors/python-advanced"
                      className="rounded-full border border-line bg-lav2 px-3 py-1 text-ink hover:bg-lav"
                    >
                      Python Advanced →
                    </Link>
                    <Link
                      href="/online-coding-tutors"
                      className="rounded-full border border-line bg-white px-3 py-1 text-ink hover:bg-cream"
                    >
                      All Coding Courses →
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

      {/* About Tuitioned & AI Tutoring Overview */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                About Us · Democratizing AI Education
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                Learn From{" "}
                <span className="font-serif italic font-normal text-blue">
                  Industry AI Mentors
                </span>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-muted lg:col-span-5">
              With Tuitioned, you don’t merely watch recorded videos — you work
              1-on-1 with experienced AI mentors guiding your real projects and
              career trajectory.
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

      {/* AI Curriculum + Prerequisites + Interactive Learning */}
      <section
        id="ai-curriculum"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[720px]">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Artificial Intelligence Course Overview
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[42px]">
                Core{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  AI Domains
                </span>{" "}
                &amp; Syllabus
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-extrabold text-ink">
                <Clock className="h-3.5 w-3.5 text-blue" />
                Avg. Duration: 6 Months
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-line bg-[#A3FF66] px-3.5 py-1 text-xs font-extrabold text-ink">
                No Specific Prerequisites
              </span>
            </div>
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            {AI_TOPICS.map((topic, idx) => (
              <button
                key={topic.num}
                type="button"
                onClick={() => setActiveTopic(idx)}
                className={`cursor-pointer rounded-full border-2 border-line px-3.5 py-1.5 text-xs font-extrabold transition ${
                  activeTopic === idx
                    ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                    : "bg-white text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                }`}
              >
                {topic.title}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AI_TOPICS.map((topic, idx) => {
              const Icon = topic.icon;
              const isSelected = activeTopic === idx;
              return (
                <div
                  key={topic.num}
                  onClick={() => setActiveTopic(idx)}
                  className={`cursor-pointer rounded-[18px] border-2 border-line ${topic.bg} p-5 transition ${
                    isSelected
                      ? "-translate-y-0.5 shadow-[6px_6px_0_#16130f]"
                      : "opacity-90 shadow-[3px_3px_0_#16130f]"
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-full border border-line bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
                      Module {topic.num}
                    </span>
                    <Icon className="h-4 w-4 text-ink" />
                  </div>
                  <h3 className="text-base font-extrabold text-ink">
                    {topic.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {topic.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Interactive Approach + Support + Certification */}
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <div className="rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]">
              <Laptop className="mb-2.5 h-5 w-5 text-blue" />
              <h3 className="text-lg font-extrabold text-ink">
                Interactive Learning &amp; Projects
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Hands-on coding exercises and real-world AI projects sharpen
                practical implementation, deepen retention, and get you job
                ready.
              </p>
            </div>
            <div className="rounded-[20px] border-2 border-line bg-lav2 p-6 shadow-[5px_5px_0_#16130f]">
              <Headphones className="mb-2.5 h-5 w-5 text-[#FF4422]" />
              <h3 className="text-lg font-extrabold text-ink">
                24/7 Tutor &amp; Peer Support
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Round-the-clock tutor access for concept doubts or project
                roadblocks, peer groups for collaboration, and curated e-books
                &amp; tutorials.
              </p>
            </div>
            <div className="rounded-[20px] border-2 border-line bg-[#ECFCCB] p-6 shadow-[5px_5px_0_#16130f]">
              <Award className="mb-2.5 h-5 w-5 text-[#059669]" />
              <h3 className="text-lg font-extrabold text-ink">
                Industry-Recognized Certification
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Complete assessments, quizzes, and a final AI project to earn a
                certificate recognized by leading tech companies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing, Trial, Tutors, Partnerships & Career Guidance */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f]">
              <div className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue">
                <CreditCard className="h-4 w-4" />
                <span>Pricing, Free Trial &amp; Flexibility</span>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                Transparent monthly and annual subscription plans covering full
                AI curriculum, live sessions, and student support — accepting
                credit/debit cards and digital wallets with a fair
                cancel-anytime policy. Start with free trial modules first!
              </p>
              <a
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnCoral} mt-5 text-sm`}
              >
                <span>Claim Your Free Trial</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f]">
              <div className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-ink">
                <GraduationCap className="h-4 w-4 text-blue" />
                <span>Qualified AI Mentors</span>
              </div>
              <p className="text-sm leading-relaxed text-ink/85">
                Tutors hold advanced degrees in Artificial Intelligence or
                related STEM disciplines from reputed institutions, pairing deep
                real-world AI project delivery with patient 1-on-1 mentorship.
              </p>
              <Link href="/tutors" className={`${btnLav} mt-5 text-sm`}>
                <span>Browse Tutor Profiles</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Interactive Whiteboards + Accessibility */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[20px] border-2 border-line bg-[#ECFCCB] p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <div className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-ink">
                <BookOpen className="h-4 w-4 text-[#059669]" />
                <span>Interactive Whiteboards</span>
              </div>
              <div className="space-y-3">
                {WHITEBOARD_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-line bg-white p-3.5"
                  >
                    <div className="text-xs font-extrabold text-ink">
                      {item.title}
                    </div>
                    <p className="mt-0.5 text-xs text-muted">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[20px] border-2 border-line bg-lav2 p-6 shadow-[5px_5px_0_#16130f] lg:col-span-6">
              <div className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-ink">
                <Accessibility className="h-4 w-4 text-blue" />
                <span>Inclusive Accessibility Features</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    title: "Text-to-Speech",
                    desc: "Audio playback of course material for visually impaired learners.",
                  },
                  {
                    title: "Closed Captions",
                    desc: "Full captioning across instructional AI videos.",
                  },
                  {
                    title: "Keyboard Navigation",
                    desc: "Complete keyboard-accessible controls across the platform.",
                  },
                  {
                    title: "Adjustable Fonts & Colors",
                    desc: "Personalize text sizing and contrast cleanly.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-line bg-white p-3.5"
                  >
                    <div className="text-xs font-extrabold text-ink">
                      {item.title}
                    </div>
                    <p className="mt-0.5 text-xs text-muted">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Partnerships, Career Guidance, Blog, Newsletter & 24/7 Customer Support */}
          <div className="mt-10 grid gap-5 md:grid-cols-4">
            <div className="rounded-[18px] border-2 border-line bg-cream p-5 shadow-[4px_4px_0_#16130f]">
              <Handshake className="mb-2 h-5 w-5 text-blue" />
              <h3 className="text-sm font-extrabold text-ink">
                Academic &amp; Industry Partners
              </h3>
              <p className="mt-1.5 text-xs text-muted">
                University research papers, guest lectures from AI experts,
                internships, and industry-aligned curriculum updates.
              </p>
            </div>
            <div className="rounded-[18px] border-2 border-line bg-cream p-5 shadow-[4px_4px_0_#16130f]">
              <Briefcase className="mb-2 h-5 w-5 text-[#FF4422]" />
              <h3 className="text-sm font-extrabold text-ink">
                AI Career Guidance
              </h3>
              <p className="mt-1.5 text-xs text-muted">
                Resume reviews, AI technical interview coaching, and job search
                strategies across tech, healthcare, and finance.
              </p>
            </div>
            <div className="rounded-[18px] border-2 border-line bg-cream p-5 shadow-[4px_4px_0_#16130f]">
              <Newspaper className="mb-2 h-5 w-5 text-[#059669]" />
              <h3 className="text-sm font-extrabold text-ink">
                AI Blog &amp; Newsletter
              </h3>
              <p className="mt-1.5 text-xs text-muted">
                Step-by-step tutorials, trend analyses, and privacy-respecting
                course updates in your inbox.{" "}
                <Link href="/blog" className="font-bold text-blue underline">
                  Read Blog →
                </Link>
              </p>
            </div>
            <div className="rounded-[18px] border-2 border-line bg-cream p-5 shadow-[4px_4px_0_#16130f]">
              <ShieldCheck className="mb-2 h-5 w-5 text-ink" />
              <h3 className="text-sm font-extrabold text-ink">
                24/7 Customer Support
              </h3>
              <p className="mt-1.5 text-xs text-muted">
                Round-the-clock email &amp; phone support ready whenever you need
                help.{" "}
                <Link
                  href="/contact-us"
                  className="font-bold text-blue underline"
                >
                  Contact Us →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-graph-paper-blue py-16">
        <div className="mx-auto w-full max-w-[840px] px-5 text-center">
          <div className="rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
              <Mail className="h-3.5 w-3.5 text-[#FF4422]" />
              No Prerequisites · Start Your AI Trial Now
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Master{" "}
              <span className="font-serif italic font-normal text-blue">
                Artificial Intelligence
              </span>{" "}
              With Tuitioned
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-[15px] text-muted">
              Remember, with Tuitioned you’re not just studying AI — you’re
              building real neural networks, projects, and career readiness 1-on-1.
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
                Live 1-on-1 Artificial Intelligence tutoring spanning ML, Deep
                Learning, Neural Networks, NLP, Computer Vision, and Ethics.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Coding Tracks</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/learn-artificial-intelligence"
                    className="underline hover:text-white"
                  >
                    Artificial Intelligence
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-coding-tutors/python-advanced"
                    className="underline hover:text-white"
                  >
                    Python Advanced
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
                    href="/learn-app-development"
                    className="underline hover:text-white"
                  >
                    App Development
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
              <Users className="h-3.5 w-3.5" />
              <span>© 2026 Tuitioned. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
