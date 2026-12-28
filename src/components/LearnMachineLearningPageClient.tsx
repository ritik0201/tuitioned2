"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  Briefcase,
  Cpu,
  LineChart,
  MessageCircle,
  MousePointer2,
  Rocket,
  Scale,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "ml-blue",
    gridBg: "#BAE6FD",
    pillText: "Python · TensorFlow · Deep Learning",
    subText: "Predictive Models, NLP, Pattern Recognition & Ethical AI",
    cursorText: "Free ML Trial",
    cursorBg: "#FF4422",
  },
  {
    id: "ml-gold",
    gridBg: "#FEF08A",
    pillText: "High-Growth Tech Careers",
    subText: "ML Engineers · Automation · NLP Specialists · Data Insights",
    cursorText: "US $155,888 Benchmark",
    cursorBg: "#1f4fff",
  },
  {
    id: "ml-lime",
    gridBg: "#A3FF66",
    pillText: "Skill of the Century",
    subText: "Chatbots, Translation, Autonomous Systems & Neural Nets",
    cursorText: "1-on-1 Mentorship",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "ENROLL IN AI & MACHINE LEARNING COURSES",
  "PYTHON · TENSORFLOW · PREDICTIVE MODELING · NEURAL NETWORKS",
  "NLP · IMAGE CLASSIFICATION · PATTERN RECOGNITION · AI ETHICS",
  "REAL-WORLD PROJECTS & INDUSTRY MENTOR NETWORKS",
  "FUTURE-PROOF CAREERS IN AI & MACHINE LEARNING",
  "CLAIM YOUR FREE MACHINE LEARNING TRIAL",
];

const AI_TOP_5_BENEFITS = [
  {
    num: "01",
    title: "Mastering In-Demand Skills",
    desc: "Build core fluency in AI programming, Python, TensorFlow, and ML algorithms — preparing you for roles from data science to full AI development and deployment.",
    icon: BrainCircuit,
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
  {
    num: "02",
    title: "Understanding AI Ethics",
    desc: "Learn how fairness, transparency, and accountability are built into trustworthy AI systems aligned with legal standards and societal expectations.",
    icon: Scale,
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    num: "03",
    title: "Practical Real-World Projects",
    desc: "Blend theory with hands-on predictive modeling and AI-driven apps, sharpening critical thinking and confidence to tackle complex real engineering tasks.",
    icon: Cpu,
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    num: "04",
    title: "Building a Professional Network",
    desc: "Connect with motivated peers and experienced AI practitioners through group discussions, collaborative builds, and events fostering mentorship and career referrals.",
    icon: Users,
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
  {
    num: "05",
    title: "Boosting Career Opportunities",
    desc: "Signal verified readiness to employers hiring across AI development, data science, and automation workflows.",
    icon: Briefcase,
    bg: "bg-white",
    pill: "bg-[#FEF08A]",
  },
] as const;

const ML_TOP_5_BENEFITS = [
  {
    num: "01",
    title: "Better Career Prospects",
    desc: "ML drives innovation across e-commerce, healthcare, agriculture, social media, and manufacturing — opening high-demand roles for ML Engineers, Automation Engineers, and NLP Specialists across image classification and pattern recognition.",
    icon: TrendingUp,
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
  {
    num: "02",
    title: "Higher Paychecks",
    desc: "Entry-to-intermediate ML engineers in India average ₹6 lakh to ₹11 lakh per year, while senior ML engineers in the US command around $155,888 annually.",
    icon: Sparkles,
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    num: "03",
    title: "Better Business Insights",
    desc: "Apply ML algorithms to analyze historical datasets, forecast emerging trends, elevate customer satisfaction, grow revenue, and streamline data-driven operations.",
    icon: LineChart,
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    num: "04",
    title: "A Pathway to Innovation",
    desc: "Called the “skill of the century” — build intelligent chatbots, AI translation tools, virtual assistants, robotics pipelines, and autonomous vehicle software.",
    icon: Rocket,
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
  {
    num: "05",
    title: "Future-Proof Your Career",
    desc: "As datasets grow richer and neural architectures advance, deep learning and AI system mastery keep your skills relevant for decades ahead.",
    icon: ShieldCheck,
    bg: "bg-[#FBCFE8]/45",
    pill: "bg-[#FBCFE8]",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function LearnMachineLearningPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeTrack, setActiveTrack] = useState<"all" | "ai" | "ml">("all");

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
            <span className="text-[#FEF08A]">Machine Learning</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>Enjoy a free trial on an exclusive Machine Learning course</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[46px]">
                Enroll in AI &amp;{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Machine Learning
                </span>{" "}
                Courses: Explore Benefits
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                AI and Machine Learning are transforming global industries —
                enabling predictive insights, intelligent automation, NLP
                applications, and rewarding high-growth careers using Python,
                TensorFlow, neural networks, and ethical AI design.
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
                <a href="#ml-benefits" className={btnLav}>
                  Explore 10 Key Benefits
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
                    src="/illustrations/learn-machine-learning.svg"
                    alt="Online AI and Machine Learning Course at Tuitioned"
                    className="block h-full w-full object-cover"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Learn Machine Learning With Tuitioned
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <div className="flex flex-wrap gap-2 text-xs font-bold">
                    <Link
                      href="/learn-artificial-intelligence"
                      className="rounded-full border border-line bg-lav2 px-3 py-1 text-ink hover:bg-lav"
                    >
                      AI Course →
                    </Link>
                    <Link
                      href="/online-coding-tutors/python-advanced"
                      className="rounded-full border border-line bg-white px-3 py-1 text-ink hover:bg-cream"
                    >
                      Python Advanced →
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

      {/* Benefits Section */}
      <section
        id="ml-benefits"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                AI &amp; ML Career Advantage
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[42px]">
                Top Benefits of{" "}
                <span className="font-serif italic font-normal text-blue">
                  AI &amp; Machine Learning
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: "All Benefits (10)" },
                  { id: "ai", label: "AI Course Benefits (5)" },
                  { id: "ml", label: "ML Course Benefits (5)" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTrack(tab.id)}
                  className={`cursor-pointer rounded-full border-2 border-line px-3.5 py-1.5 text-xs font-extrabold transition ${
                    activeTrack === tab.id
                      ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                      : "bg-white text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {(activeTrack === "all" || activeTrack === "ai") && (
            <div className="mb-12">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-2xl font-extrabold text-ink">
                  Top 5 Benefits of Enrolling in Artificial Intelligence Courses
                </h3>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                {AI_TOP_5_BENEFITS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.num}
                      className={`rounded-[20px] border-2 border-line ${item.bg} p-6 shadow-[5px_5px_0_#16130f] ${
                        idx === 4 ? "md:col-span-2" : ""
                      }`}
                    >
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full border border-line ${item.pill} px-3 py-0.5 text-xs font-extrabold text-ink`}
                        >
                          AI Benefit {item.num}
                        </span>
                        <div className="grid h-10 w-10 place-items-center rounded-xl border-2 border-line bg-white shadow-[2px_2px_0_#16130f]">
                          <Icon className="h-5 w-5 text-ink" />
                        </div>
                      </div>
                      <h4 className="text-xl font-extrabold text-ink">
                        {item.num.replace(/^0/, "")}. {item.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {(activeTrack === "all" || activeTrack === "ml") && (
            <div>
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-2xl font-extrabold text-ink">
                  Top 5 Benefits of Enrolling in Machine Learning Courses Online
                </h3>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                {ML_TOP_5_BENEFITS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.num}
                      className={`rounded-[20px] border-2 border-line ${item.bg} p-6 shadow-[5px_5px_0_#16130f] ${
                        idx === 4 ? "md:col-span-2" : ""
                      }`}
                    >
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full border border-line ${item.pill} px-3 py-0.5 text-xs font-extrabold text-ink`}
                        >
                          ML Benefit {item.num}
                        </span>
                        <div className="grid h-10 w-10 place-items-center rounded-xl border-2 border-line bg-white shadow-[2px_2px_0_#16130f]">
                          <Icon className="h-5 w-5 text-ink" />
                        </div>
                      </div>
                      <h4 className="text-xl font-extrabold text-ink">
                        {item.num.replace(/^0/, "")}. {item.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-graph-paper-blue py-16">
        <div className="mx-auto w-full max-w-[840px] px-5 text-center">
          <div className="rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
              <MessageCircle className="h-3.5 w-3.5 text-[#FF4422]" />
              Python · TensorFlow · NLP · Vision · Ethical AI
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Launch Your{" "}
              <span className="font-serif italic font-normal text-blue">
                AI &amp; Machine Learning
              </span>{" "}
              Future
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-[15px] text-muted">
              Claim your free 1-on-1 trial session with Tuitioned’s AI &amp; ML
              practitioners and start building predictive models and real
              projects today.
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
                Live 1-on-1 AI &amp; Machine Learning coaching covering Python,
                TensorFlow, predictive modeling, NLP, and AI Ethics.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Coding Tracks</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/learn-machine-learning"
                    className="underline hover:text-white"
                  >
                    Machine Learning
                  </Link>
                </li>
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
                    href="/learn-data-structures-and-algorithms"
                    className="underline hover:text-white"
                  >
                    DS &amp; Algorithms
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
              <Bot className="h-3.5 w-3.5" />
              <span>© 2026 Tuitioned. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
