"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  MousePointer2,
  BookOpen,
  Award,
  CheckCircle2,
  GraduationCap,
  PenTool,
  HeartHandshake,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "eng-lime",
    gridBg: "#A3FF66",
    pillText: "Limited Time: Free Trial",
    subText: "1-to-1 English Tutoring for Every Proficiency Level",
    cursorText: "Elementary to AP & SAT",
    cursorBg: "#FF4422",
  },
  {
    id: "eng-pink",
    gridBg: "#FBCFE8",
    pillText: "100+ Hours Tutor Experience",
    subText: "Grammar, Literature, Creative & Essay Writing",
    cursorText: "Digital Whiteboards",
    cursorBg: "#1f4fff",
  },
  {
    id: "eng-sky",
    gridBg: "#BAE6FD",
    pillText: "Global Curricula Aligned",
    subText: "US, UK, CBSE, ICSE, Cambridge, AU, CA & Gulf",
    cursorText: "Personalized Plan",
    cursorBg: "#7c3aed",
  },
] as const;

const MARQUEE_ITEMS = [
  "ONE-TO-ONE ENGLISH TUTORING",
  "ELEMENTARY TO COLLEGE ENGLISH",
  "AP ENGLISH & SAT ENGLISH",
  "LITERATURE & APPLIED ENGLISH",
  "US · UK · CBSE · ICSE · CAMBRIDGE",
  "AUSTRALIA · CANADA · GULF REGIONS",
  "100+ HOURS TUTORING EXPERIENCE",
  "DIGITAL WHITEBOARDS & LIVE CHAT",
  "FREE TRIAL AVAILABLE",
];

const KEY_FEATURES = [
  {
    num: "01",
    title: "One-to-One English Tutoring",
    desc: "Experience the advantage of personalized online tutoring, where our English tutors focus entirely on you. They adapt to your learning pace, ensuring that you fully grasp each English concept before moving on to the next.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    num: "02",
    title: "Comprehensive English Curriculum",
    desc: "Gain access to a curriculum that aligns with global educational standards, including those of the US, UK, CBSE, ICSE, Cambridge, Australia, Canada, and Gulf regions. This ensures that you’re always learning what’s relevant and necessary in the world of English.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    num: "03",
    title: "Customized English Learning Plan",
    desc: "Each student receives a learning plan designed to address their individual challenges and inspire a love for the world of language and literature. This plan is flexible and evolves as you progress in your English learning journey.",
    bg: "bg-[#FEF08A]/65",
  },
  {
    num: "04",
    title: "Qualified and Experienced English Tutors",
    desc: "Our tutors are not just academically qualified with advanced degrees; they bring over 100+ hours of English tutoring experience. They blend their enthusiasm for teaching with extensive subject expertise to make learning English an engaging experience.",
    bg: "bg-[#FBCFE8]/50",
  },
  {
    num: "05",
    title: "Private Online English Sessions",
    desc: "Enjoy learning in a secure, distraction-free setting, perfect for focused learning. These private sessions allow you to ask questions freely and get immediate feedback from our English tutors.",
    bg: "bg-lav2",
  },
  {
    num: "06",
    title: "Advanced Interactive English Learning Tools",
    desc: "Utilize tools such as digital whiteboards, screen sharing, and live chat to enhance your grasp of complex English concepts. These tools make learning interactive and fun.",
    bg: "bg-[#a7f3d0]/45",
  },
  {
    num: "07",
    title: "Comprehensive Progress Tracking",
    desc: "Benefit from regular progress reports that highlight your strengths and areas for improvement in English. Parents can also choose to be involved in this process, fostering a supportive and collaborative educational experience.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    num: "08",
    title: "Inclusive and Nurturing English Learning Community",
    desc: "Join a community where diversity is celebrated and every student feels a sense of belonging. We believe that learning English is more enjoyable when you’re part of a community that supports and encourages you.",
    bg: "bg-[#FEF08A]/65",
  },
] as const;

const PATHWAY_TABS = [
  { id: "all", label: "All 8 Pathways" },
  { id: "school", label: "School Grades (K–12)" },
  { id: "exams", label: "AP, College & SAT" },
  { id: "applied", label: "Literature & Applied" },
] as const;

type PathwayTab = (typeof PATHWAY_TABS)[number]["id"];

type PathwayItem = {
  num: string;
  filterKey: Exclude<PathwayTab, "all">;
  title: string;
  desc: string;
  bg: string;
  pill: string;
};

const LEARNING_PATHWAYS: PathwayItem[] = [
  {
    num: "01",
    filterKey: "school",
    title: "Elementary English",
    desc: "Embark on the basics, engaging in interactive activities that introduce fundamental grammar and vocabulary.",
    bg: "bg-[#FEF08A]/65",
    pill: "#FEF08A",
  },
  {
    num: "02",
    filterKey: "school",
    title: "Middle School English",
    desc: "Immerse yourself in more complex subjects such as literature, creative writing, and advanced grammar. This pathway lays a solid foundation for future learning.",
    bg: "bg-[#A3FF66]/40",
    pill: "#A3FF66",
  },
  {
    num: "03",
    filterKey: "school",
    title: "High School English",
    desc: "Grapple with advanced topics including critical analysis, essay writing, and advanced literature. This pathway prepares you for exams and further studies.",
    bg: "bg-[#BAE6FD]/45",
    pill: "#BAE6FD",
  },
  {
    num: "04",
    filterKey: "exams",
    title: "AP English",
    desc: "Gear up for AP exams with specialized guidance and resources tailored to these rigorous tests.",
    bg: "bg-[#FBCFE8]/50",
    pill: "#FBCFE8",
  },
  {
    num: "05",
    filterKey: "exams",
    title: "College English",
    desc: "Traverse both introductory and advanced college-level English courses with comprehensive support and expertise from our tutors.",
    bg: "bg-lav2",
    pill: "#d9c9ff",
  },
  {
    num: "06",
    filterKey: "applied",
    title: "Applied English",
    desc: "Explore the practical applications of English in real-world scenarios. This includes subjects like Business English, Technical Writing, and English for Specific Purposes.",
    bg: "bg-[#a7f3d0]/45",
    pill: "#a7f3d0",
  },
  {
    num: "07",
    filterKey: "applied",
    title: "Literature",
    desc: "Understand the concepts of literature and learn how they are used to interpret texts and understand culture.",
    bg: "bg-[#BAE6FD]/45",
    pill: "#BAE6FD",
  },
  {
    num: "08",
    filterKey: "exams",
    title: "SAT English",
    desc: "Obtain specialized guidance and resources tailored for SAT English preparation from our online tutors.",
    bg: "bg-[#FEF08A]/65",
    pill: "#FEF08A",
  },
];

const BENEFITS = [
  {
    num: "01",
    title: "Achieve a Profound Understanding and Mastery of English Concepts",
    desc: "Through personalized attention from your tutor, you can achieve a deep understanding of English concepts. Our tutors ensure that you not only know how to solve problems but also understand the underlying concepts.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    num: "02",
    title: "Build Your Confidence in English",
    desc: "Our instruction is tailored to your individual learning style, which helps build your confidence in English. As you progress, you’ll find yourself tackling problems with increased confidence and ease.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    num: "03",
    title: "Enjoy the Flexibility and Convenience of Learning",
    desc: "With Tuitioned, you can learn English at your own pace and schedule, from any location. This flexibility ensures that you can learn in a stress-free environment, at a time that’s convenient for you.",
    bg: "bg-[#FEF08A]/65",
  },
  {
    num: "04",
    title: "Receive Effective, High-Quality English Instruction",
    desc: "Our tutors are committed to providing effective, high-quality instruction. Despite being more affordable than traditional tutoring, the quality of instruction at Tuitioned is top-notch.",
    bg: "bg-[#FBCFE8]/50",
  },
] as const;

const START_STEPS = [
  {
    num: "01",
    title: "Download the Syllabus",
    desc: "Obtain a comprehensive overview of our curriculum by downloading the syllabus. This will provide you with a clear understanding of what to anticipate from our English tutoring platform.",
    bg: "bg-[#A3FF66]/40",
  },
  {
    num: "02",
    title: "Book a Free Trial",
    desc: "Experience our platform firsthand by booking a free trial. This will offer you an opportunity to interact with our tutors and explore our learning tools.",
    bg: "bg-[#BAE6FD]/45",
  },
  {
    num: "03",
    title: "Join Us Now",
    desc: "Ready to plunge into the captivating world of English? Join us now and commence your learning journey today! Contact us Today at Tuitioned.",
    bg: "bg-[#FEF08A]/65",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function EnglishTutorsPageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<PathwayTab>("all");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  const scene = HERO_SCENES[sceneIdx];
  const visiblePathways =
    activeTab === "all"
      ? LEARNING_PATHWAYS
      : LEARNING_PATHWAYS.filter((p) => p.filterKey === activeTab);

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
            <a
              href="https://tuition-ed.com/k-12-tutoring/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white"
            >
              K-12 Tutoring
            </a>
            <span>»</span>
            <span className="text-lav">Online English Tutoring</span>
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
                  LIMITED TIME OFFER
                </span>
                <span>Enjoy a free trial on an exclusive English course</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="mt-4 mb-5 text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[50px]"
              >
                Discover English with Tuitioned:{" "}
                <span className="font-serif italic font-normal text-lav">
                  Your Premier Online Tutoring Platform
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="mb-7 max-w-[650px] text-[15.5px] leading-relaxed text-[#c9d1cb]"
              >
                Welcome to Tuitioned, where we make English an engaging and
                enriching experience! Embark on a personalized learning journey
                tailored to your unique needs and goals. Dive into the
                captivating world of English with us, where we offer
                custom-tailored guidance and support for every concept and
                problem.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18 }}
                className="flex flex-wrap gap-3.5"
              >
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Claim Your Free Trial</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a className={btnLav} href="#english-pathways">
                  Explore Learning Pathways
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
                    src="/illustrations/english-teacher-animate.svg"
                    alt="Online English Tutoring at Tuitioned"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Learn English with Tuitioned
                  </div>
                  <h2 className="mb-4 text-xl font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <div className="mb-4 flex items-center gap-2">
                    <div className="flex -space-x-2">
                      <img
                        src="/tutors/amrit-tutor.webp"
                        alt="Tutor"
                        className="h-9 w-9 rounded-full border-2 border-line object-cover"
                      />
                      <img
                        src="/tutors/Rakshit-tutor.webp"
                        alt="Tutor"
                        className="h-9 w-9 rounded-full border-2 border-line object-cover"
                      />
                      <img
                        src="/tutors/Dr-ALka-mishra.webp"
                        alt="Tutor"
                        className="h-9 w-9 rounded-full border-2 border-line object-cover"
                      />
                    </div>
                    <span className="text-xs font-bold text-muted">
                      Advanced Degrees · 100+ Hours Experience
                    </span>
                  </div>
                  <div className="rounded-xl border-[1.5px] border-line bg-white px-3.5 py-2.5 text-[13px] font-medium text-ink">
                    Private Online Sessions · <b>Regular Progress Reports</b>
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
          Global Educational Standards · Personalized 1-to-1 English Learning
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

      {/* Our Philosophy + Join the Tuitioned Family */}
      <section className="py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 gap-8 px-5 lg:grid-cols-12">
          <div className="rounded-[24px] border-2 border-line bg-white p-7 shadow-[6px_6px_0_#16130f] sm:p-9 lg:col-span-7">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
              <BookOpen className="h-3.5 w-3.5 text-[#FF4422]" />
              Our Philosophy at Tuitioned
            </span>
            <h2 className="mb-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Accessible, Engaging &amp;{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Enjoyable English
              </span>
            </h2>
            <p className="mb-6 text-[16px] leading-relaxed text-muted">
              We believe that everyone can excel in English with the right
              guidance and resources. Our tutors are committed to making English
              accessible, engaging, and enjoyable for all, regardless of their
              level of proficiency. We provide a learning environment that
              nurtures curiosity, encourages critical thinking, and fosters a
              deep appreciation for the beauty and power of English.
            </p>
            <a
              className={btnCoral}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Claim Your Free Trial</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-[#A3FF66]/45 p-7 shadow-[6px_6px_0_#16130f] sm:p-9 lg:col-span-5">
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink">
                <HeartHandshake className="h-3.5 w-3.5 text-[#FF4422]" />
                Learn English with Tuitioned
              </span>
              <h2 className="mb-3 text-2xl font-bold leading-tight sm:text-3xl">
                Join the Tuitioned Family
              </h2>
              <p className="mb-6 text-[15.5px] leading-relaxed text-ink/90">
                Transform the way you learn English with Tuitioned! Our online
                tutors are ready to guide you on your English journey. Join us
                today and unlock your English potential.
              </p>
            </div>
            <a
              className={`${btnLav} w-full bg-white`}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Start With a Free Trial</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Key Features of Tuitioned's Online English Tutoring */}
      <section className="border-y-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[780px]">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              Optimal Online English Experience
            </div>
            <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              Key Features of Tuitioned&apos;s{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Online English Tutoring
              </span>
            </h2>
            <p className="text-[16px] leading-relaxed text-muted">
              At Tuitioned, we offer a range of features designed to provide an
              optimal online English learning experience:
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {KEY_FEATURES.map((feat, idx) => (
              <motion.div
                key={feat.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: (idx % 4) * 0.04 }}
                whileHover={{ y: -4 }}
                className={`flex flex-col rounded-[20px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${feat.bg}`}
              >
                <span className="mb-3 grid h-8 w-8 place-items-center rounded-full border-2 border-line bg-white text-xs font-extrabold shadow-[2px_2px_0_#16130f]">
                  {feat.num}
                </span>
                <h3 className="mb-2 text-lg font-bold leading-snug">
                  {feat.title}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-ink/85">
                  {feat.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Pathways */}
      <section id="english-pathways" className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-[640px]">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Every Stage of Your English Journey
              </div>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                Learning{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Pathways
                </span>
              </h2>
              <p className="text-[16px] leading-relaxed text-muted">
                At Tuitioned, we provide a variety of learning pathways to cater
                to students at different stages of their English journey:
              </p>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full border-2 border-line bg-white p-1.5 shadow-[4px_4px_0_#16130f]"
              role="tablist"
              aria-label="English Learning Pathways"
            >
              {PATHWAY_TABS.map((tab) => {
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
                        layoutId="englishPathwayPill"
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
              {visiblePathways.map((pathway) => (
                <div
                  key={pathway.num}
                  className={`flex flex-col rounded-[18px] border-2 border-line p-5 shadow-[4px_4px_0_#16130f] ${pathway.bg}`}
                >
                  <span
                    className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full border-[1.5px] border-line px-2.5 py-0.5 text-[11px] font-extrabold text-ink"
                    style={{ backgroundColor: pathway.pill }}
                  >
                    <PenTool className="h-3 w-3" />
                    Pathway {pathway.num}
                  </span>
                  <h3 className="mb-2 text-xl font-bold leading-snug">
                    {pathway.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-ink/90">
                    {pathway.desc}
                  </p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-9 flex flex-col items-start justify-between gap-4 rounded-2xl border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f] sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold text-ink">
                Start Your Learning Journey Today!
              </h3>
              <p className="mt-1 text-[14.5px] text-muted">
                Eager to commence your personalized English learning journey?
                Select your learning pathway and begin exploring the fascinating
                world of English with Tuitioned today!
              </p>
            </div>
            <a
              className={`${btnCoral} shrink-0`}
              href="https://new.tuition-ed.com/get-a-free-trial"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Claim Your Free Trial</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* Tutor Profiles + Benefits of Choosing Tuitioned for English Tutoring */}
      <section className="border-y-2 border-line bg-lav2 py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 gap-8 px-5 lg:grid-cols-12">
          {/* Tutor Profiles */}
          <div className="flex flex-col justify-between rounded-[24px] border-2 border-line bg-white p-7 shadow-[6px_6px_0_#16130f] sm:p-8 lg:col-span-5">
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink">
                <Award className="h-3.5 w-3.5" />
                Meticulously Selected Educators
              </span>
              <h2 className="mb-4 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                Tutor Profiles
              </h2>
              <div className="space-y-3.5 text-[14.5px] leading-relaxed text-muted">
                <p>
                  At Tuitioned, we take pride in our team of highly qualified
                  and experienced tutors. They form the backbone of our
                  platform, delivering exceptional English instruction to our
                  students.
                </p>
                <p>
                  Our tutors are not merely academically qualified with advanced
                  degrees; they bring over 100+ hours of tutoring experience.
                  They blend their passion for teaching with extensive subject
                  expertise to make learning English an engaging experience.
                </p>
                <p>
                  Each tutor is meticulously selected through a rigorous process
                  that evaluates their academic qualifications, teaching
                  experience, and passion for education. This ensures that our
                  students receive the best possible instruction in English.
                </p>
                <p>
                  Our tutors hail from diverse backgrounds and bring a wealth of
                  knowledge and experience to our platform. They are dedicated
                  to helping each student achieve their academic goals and
                  cultivate a love for learning English.
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-line bg-cream p-4 text-xs font-bold text-ink">
              Reach out for more detailed profiles of our tutors at Tuitioned!
            </div>
          </div>

          {/* Benefits */}
          <div className="lg:col-span-7">
            <div className="mb-6">
              <div className="mb-1 text-[13px] font-semibold uppercase tracking-wider text-muted">
                Why Families Opt for Tuitioned
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Benefits of Choosing Tuitioned for{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  English Tutoring
                </span>
              </h2>
              <p className="mt-2 text-[15.5px] text-muted">
                Opting for Tuitioned as your English tutoring platform comes
                with a plethora of benefits:
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {BENEFITS.map((b) => (
                <div
                  key={b.num}
                  className={`rounded-[20px] border-2 border-line p-5 shadow-[5px_5px_0_#16130f] ${b.bg}`}
                >
                  <div className="mb-2 flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#FF4422]" />
                    <span className="text-xs font-extrabold uppercase tracking-wider text-muted">
                      Benefit {b.num}
                    </span>
                  </div>
                  <h3 className="mb-2 text-lg font-bold leading-snug">
                    {b.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-ink/90">
                    {b.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Start Your English Journey with Tuitioned */}
      <section className="bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[740px]">
            <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
              3 Simple Steps
            </div>
            <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              Start Your English Journey with{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Tuitioned
              </span>
            </h2>
            <p className="text-[16px] leading-relaxed text-muted">
              Ready to set off on your personalized English learning journey?
              Here&apos;s how you can get started with Tuitioned:
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {START_STEPS.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className={`group flex flex-col rounded-[20px] border-2 border-line p-6 shadow-[5px_5px_0_#16130f] ${step.bg}`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-line bg-white text-xs font-extrabold shadow-[2px_2px_0_#16130f]">
                    {step.num}
                  </span>
                  <span className="rounded-full border-[1.5px] border-line bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase">
                    Step {step.num}
                  </span>
                </div>
                <h3 className="mb-2 text-xl font-bold">{step.title}</h3>
                <p className="mb-4 text-[14.5px] leading-relaxed text-ink/90">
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

      {/* Blue Graph-Paper Closing CTA: Our Commitment */}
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
                Our Commitment
              </div>
              <span className="hidden rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[10px] font-extrabold sm:inline-block">
                Free English Trial
              </span>
            </div>

            <div className="relative px-6 py-10 text-center sm:px-12 sm:py-12">
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-[#FF4422]" />
                Novice to AP &amp; College English
              </span>

              <h2 className="mx-auto max-w-[700px] text-2xl font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl">
                Unlock Your{" "}
                <span className="inline-block bg-[#FF4422] px-2.5 py-0.5 text-white">
                  English Potential
                </span>{" "}
                Today
              </h2>

              <div className="mx-auto mt-4 max-w-[660px] space-y-3 text-[15px] leading-relaxed text-muted">
                <p>
                  At Tuitioned, we hold the conviction that everyone can excel
                  in English with the appropriate guidance and resources. Our
                  mission is to make English accessible, engaging, and enjoyable
                  for all, regardless of their level of proficiency. We are
                  committed to providing a learning environment that kindles
                  curiosity, promotes critical thinking, and fosters a profound
                  appreciation for the beauty and complexity of English.
                </p>
                <p>
                  Whether you&apos;re a novice seeking to understand the basics,
                  a high school student preparing for your AP exams, or a college
                  student navigating advanced English courses, Tuitioned is here
                  to support you every step of the way with our online tutoring.
                  Embark on your personalized English learning journey with
                  Tuitioned today.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <a
                  className={btnCoral}
                  href="https://new.tuition-ed.com/get-a-free-trial"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Claim Your Free Trial</span>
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
