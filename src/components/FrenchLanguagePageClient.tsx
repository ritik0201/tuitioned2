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
  Headphones,
  HeartHandshake,
  Laptop,
  LineChart,
  MessageCircle,
  MousePointer2,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const HERO_SCENES = [
  {
    id: "fr-lav",
    gridBg: "#d9c9ff",
    pillText: "CEFR Beginner to Advanced",
    subText: "Speaking, Reading, Writing & Listening Mastery",
    cursorText: "DELF · DALF · TCF · TEF",
    cursorBg: "#1f4fff",
  },
  {
    id: "fr-gold",
    gridBg: "#FEF08A",
    pillText: "100+ Hrs Experienced Tutors",
    subText: "Personalized 1-on-1 online French immersion",
    cursorText: "Free Trial Available",
    cursorBg: "#FF4422",
  },
  {
    id: "fr-lime",
    gridBg: "#A3FF66",
    pillText: "Interactive Whiteboards",
    subText: "Flexible weekday & weekend global batches",
    cursorText: "24/7 Support Team",
    cursorBg: "#059669",
  },
] as const;

const MARQUEE_ITEMS = [
  "MASTER FRENCH WITH TUITIONED",
  "CEFR ALIGNED: BEGINNER · INTERMEDIATE · ADVANCED",
  "TCF · TEF · DELF · DALF EXAM PREPARATION",
  "PRIVATE 1-ON-1 ONLINE FRENCH SESSIONS",
  "QUALIFIED TUTORS WITH 100+ HOURS EXPERIENCE",
  "CLAIM YOUR FREE FRENCH TRIAL CLASS",
];

const ABOUT_PILLARS = [
  {
    title: "Our Journey",
    desc: "Tuitioned started because of a love for languages and a dream to make language learning easy for everyone. We began with a small team who loved languages and believed in the power of learning a new language. Today, we’re happy to have helped thousands of students learn French and discover new opportunities.",
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
  {
    title: "Our Mission",
    desc: "At Tuitioned, we want to give you the best, most interesting, and effective way to learn a language. We want to help our students speak French confidently. We think learning a language should be fun, and we try to make our lessons enjoyable, interactive, and suited to what our students want to achieve.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    title: "Our Vision",
    desc: "We at Tuitioned dream of a world where everyone can speak any language. We’re dedicated to helping our students overcome language barriers and connect with people and cultures all over the world. With our French language program, we hope to make the world feel a bit smaller, one student at a time.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    title: "Our Successes",
    desc: "We’re really proud of what our students have achieved. From doing well in their French exams to using French in their work and travels, our students’ successes show that our program works. Join Tuitioned and start your own success story today!",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
] as const;

const WHY_LEARN_FRENCH = [
  {
    title: "Global Language",
    desc: "French is spoken by millions of people around the world and is an official language in many countries. Learning French opens up a world of opportunities, from travel and tourism to business and learning.",
    icon: Globe,
    bg: "bg-white",
    badge: "bg-[#BAE6FD]",
  },
  {
    title: "Career Opportunities",
    desc: "In today’s world, knowing more than one language is a big plus. Whether it’s in business, education, healthcare, or diplomacy, French language skills can open up many job opportunities.",
    icon: Briefcase,
    bg: "bg-lav2",
    badge: "bg-lav",
  },
  {
    title: "Cultural Experience",
    desc: "French is not just a language; it’s a way to learn about different cultures. From books and movies to music and food, learning French lets you experience and enjoy the rich and diverse cultures of the French-speaking world.",
    icon: BookOpen,
    bg: "bg-[#FFF4CC]",
    badge: "bg-gold",
  },
  {
    title: "Join the Community",
    desc: "By learning French, you become part of a community of French speakers worldwide. It lets you make new friends, expand your social network, and see the world from a new perspective.",
    icon: Users,
    bg: "bg-[#ECFCCB]",
    badge: "bg-[#A3FF66]",
  },
] as const;

const CERTIFICATIONS = [
  {
    code: "a) TCF",
    name: "Test de Connaissance du Français",
    desc: "The TCF is a French language proficiency test. It’s a standardized and calibrated test that ranks candidates on one of the six levels on a scale defined by the Council of Europe (CEFR) and ALTE.",
    bg: "bg-white",
    pill: "bg-[#BAE6FD]",
  },
  {
    code: "b) TEF",
    name: "Test d’Evaluation de Français",
    desc: "The TEF is an international benchmark test that measures your level of knowledge and skills in French. It’s often used by people looking to immigrate to a French-speaking country or study in one.",
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    code: "c) DELF",
    name: "Diplôme d’Etudes en Langue Française",
    desc: "The DELF is a certification of French-language abilities for non-native speakers of French, administered by the International Centre for French Studies for France’s Ministry of Education.",
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    code: "d) DALF",
    name: "Diplôme Approfondi de Langue Française",
    desc: "The DALF is an official qualification awarded by the French Ministry of Education to certify advanced competency in French across the top two CEFR levels.",
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#A3FF66]",
  },
] as const;

const COURSE_LEVELS = [
  {
    id: "beginner",
    title: "Beginner Level",
    badge: "CEFR A1–A2 · Foundations",
    desc: "This level is for those who are new to the French language. It covers the basics like the alphabet, basic words, common phrases, and simple grammar rules. By the end of this level, you’ll be able to introduce yourself, ask basic questions, and understand simple conversations.",
    bg: "bg-[#ECFCCB]",
  },
  {
    id: "intermediate",
    title: "Intermediate Level",
    badge: "CEFR B1–B2 · Fluency Building",
    desc: "The intermediate level is for those who have a basic understanding of French and want to get better. This level covers more complex grammar rules, expands your vocabulary, and improves your listening and speaking skills. By the end of this level, you’ll be able to have conversations on various topics, read simple texts, and write short essays.",
    bg: "bg-lav2",
  },
  {
    id: "advanced",
    title: "Advanced Level",
    badge: "CEFR C1–C2 · Full Proficiency",
    desc: "The advanced level is for those who are already good at French and want to become fluent. This level focuses on advanced grammar rules, idiomatic expressions, and complex texts, plus culture through literature, cinema, and current affairs. By the end of this level, you’ll be able to communicate fluently and confidently in any French-speaking setting.",
    bg: "bg-[#FFF4CC]",
  },
] as const;

const WHY_CHOOSE_FEATURES = [
  {
    title: "Innovative Teaching Methodology",
    desc: "At Tuitioned, we believe in making learning fun and interesting. Our teaching methods are interactive and immersive, using a variety of tools and resources to make learning French enjoyable and effective.",
    icon: Sparkles,
  },
  {
    title: "Personalized Learning",
    desc: "We know that every learner is different. That’s why our French language program is flexible and can be adjusted to meet your specific learning needs and goals.",
    icon: Compass,
  },
  {
    title: "Proven Success Rate",
    desc: "Our track record speaks for itself. Many students have successfully mastered the French language with us, and their success stories show our commitment and effectiveness.",
    icon: Award,
  },
  {
    title: "24/7 Support",
    desc: "Our support team is available all the time to help you with any questions or problems you may have during your French learning journey.",
    icon: Headphones,
  },
  {
    title: "Customized French Learning Plan",
    desc: "Each student gets a learning plan made to address their individual challenges and inspire a love for the world of French language and culture. This plan is flexible and changes as you progress.",
    icon: FileText,
  },
  {
    title: "Qualified and Experienced French Tutors",
    desc: "Our tutors are not just academically qualified with advanced degrees; they bring over 100+ hours of French tutoring experience and extensive subject knowledge.",
    icon: GraduationCap,
  },
  {
    title: "Private Online French Sessions",
    desc: "Enjoy learning in a safe, distraction-free setting, perfect for focused learning where you can ask questions freely and get immediate feedback.",
    icon: ShieldCheck,
  },
  {
    title: "Advanced Interactive French Learning Tools",
    desc: "Use tools such as digital whiteboards, screen sharing, and live chat to improve your understanding of complex French concepts interactively.",
    icon: Laptop,
  },
  {
    title: "Comprehensive Progress Tracking",
    desc: "Benefit from regular progress reports that highlight your strengths and areas for improvement, with optional parent involvement.",
    icon: LineChart,
  },
  {
    title: "Inclusive and Nurturing French Learning Community",
    desc: "Join a community where diversity is celebrated and every student feels a sense of belonging and encouragement.",
    icon: UserCheck,
  },
] as const;

const PRICING_OPTIONS = [
  {
    title: "Individual Courses",
    desc: "You can sign up for our Beginner, Intermediate, or Advanced level courses on their own. The price includes access to all learning materials, live classes, and assessments.",
  },
  {
    title: "Course Bundles",
    desc: "If you’re committed to mastering French, our course bundles offer great value for money — bundle two or more levels together at a discounted rate.",
  },
  {
    title: "Trial Lessons",
    desc: "Experience our teaching method and course content before you commit to a full course. Contact us to get personalized budget-friendly affordable tutoring pricing.",
  },
  {
    title: "Discount Packages",
    desc: "We offer discounts for students, seniors over 60, and groups learning French together with friends or colleagues.",
  },
  {
    title: "Payment Methods",
    desc: "We accept credit/debit cards, bank transfers, and digital wallets through a secure, hassle-free payment process.",
  },
] as const;

const FRENCH_FAQS = [
  {
    q: "Q1: How long does each level in the French language program at Tuitioned take?",
    a: "The length of each level can change depending on how fast the learner goes. But on average, each level takes about 3 months to finish.",
  },
  {
    q: "Q2: Can I switch levels in the middle of the course at Tuitioned?",
    a: "Yes, you can switch levels in the middle of the course. However, we recommend finishing a level before moving on to the next for a complete learning experience.",
  },
  {
    q: "Q3: What if I miss a class at Tuitioned?",
    a: "All our classes are recorded and can be accessed at any time for your convenience.",
  },
  {
    q: "Q4: How often are the classes held at Tuitioned?",
    a: "The frequency of the classes can be adjusted according to your convenience. You can choose to have classes every day, every other day, or even just on weekends.",
  },
  {
    q: "Q5: What if I have doubts or questions outside of class hours at Tuitioned?",
    a: "Our tutors and support team are available all the time to help you with any doubts or questions you may have.",
  },
  {
    q: "Q6: What if I’m not satisfied with the French course at Tuitioned?",
    a: "We work hard to provide the best learning experience. However, if you’re not satisfied, we offer a money-back guarantee within the first week of the course.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function FrenchLanguagePageClient() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeLevel, setActiveLevel] = useState<string>("beginner");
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
            <span className="text-[#FEF08A]">French</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  LIMITED TIME OFFER
                </span>
                <span>Enjoy a free trial on an exclusive French course</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[50px]">
                Master{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  French
                </span>{" "}
                with Tuitioned: Your Passport to Global Opportunities!
              </h1>

              <p className="mt-5 max-w-[630px] text-[15.5px] leading-relaxed text-[#cfd7d1]">
                Welcome to Tuitioned, your top online place for learning French!
                We’re all about giving you the best, most interesting, and
                effective way to learn a language — helping you speak French
                fluently, understand its rich culture, and open global doors
                across all skill levels.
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
                <a href="#course-levels" className={btnLav}>
                  Explore CEFR Levels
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
                    src="/illustrations/french-language.jpg"
                    alt="Master French Online with Tuitioned"
                    className="block h-full w-full object-cover"
                  />
                  <span className="absolute right-3 bottom-3 rounded-full border-2 border-line bg-[#FEF08A] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                    {scene.pillText}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-1 text-[11px] font-extrabold uppercase tracking-widest text-muted">
                    Learn French With Tuitioned
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug tracking-tight">
                    {scene.subText}
                  </h2>
                  <p className="text-xs leading-relaxed text-muted">
                    Put together by experienced teachers and language experts —
                    your journey to French fluency starts here!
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

      {/* About Tuitioned & Who We Are */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                About Tuitioned
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                Who We Are &amp; Our{" "}
                <span className="font-serif italic font-normal text-blue">
                  French Program
                </span>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-muted lg:col-span-5">
              We’re Tuitioned, a top online tutoring service that believes
              language brings people together, builds relationships, and creates
              opportunities across every corner of the world.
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

      {/* Why Learn French from Tuitioned */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[700px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Value Beyond Grammar
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Why Learn French from{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Tuitioned
              </span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {WHY_LEARN_FRENCH.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex items-start gap-4 rounded-[18px] border-2 border-line ${item.bg} p-6 shadow-[5px_5px_0_#16130f]`}
                >
                  <div
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border-2 border-line ${item.badge} shadow-[2px_2px_0_#16130f]`}
                  >
                    <Icon className="h-5 w-5 text-ink" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Program Overview, Structure & Course Levels */}
      <section
        id="course-levels"
        className="border-b-2 border-line bg-white py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[760px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              CEFR-Aligned Curriculum
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
              Our French Program &amp;{" "}
              <span className="font-serif italic font-normal text-blue">
                Course Levels
              </span>
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
              Covering reading, writing, speaking, and listening skills under
              the Common European Framework of Reference for Languages (CEFR) —
              complete with curated audiovisual resources, interactive methods,
              and regular assessments.
            </p>
          </div>

          {/* 3 Interactive Level Selector */}
          <div className="mb-6 flex flex-wrap gap-2">
            {COURSE_LEVELS.map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                onClick={() => setActiveLevel(lvl.id)}
                className={`cursor-pointer rounded-full border-2 border-line px-4 py-1.5 text-xs font-extrabold transition ${
                  activeLevel === lvl.id
                    ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                    : "bg-cream text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                }`}
              >
                {lvl.title}
              </button>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {COURSE_LEVELS.map((lvl) => {
              const isSelected = activeLevel === lvl.id;
              return (
                <div
                  key={lvl.id}
                  onClick={() => setActiveLevel(lvl.id)}
                  className={`cursor-pointer rounded-[20px] border-2 border-line ${lvl.bg} p-6 transition ${
                    isSelected
                      ? "shadow-[7px_7px_0_#16130f] -translate-y-0.5"
                      : "opacity-85 shadow-[4px_4px_0_#16130f]"
                  }`}
                >
                  <span className="inline-block rounded-full border border-line bg-white px-3 py-0.5 text-[11px] font-extrabold text-ink">
                    {lvl.badge}
                  </span>
                  <h3 className="mt-3 text-xl font-extrabold text-ink">
                    {lvl.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/85">
                    {lvl.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Program Methodology Quick Row */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border-2 border-line bg-cream p-4">
              <div className="text-sm font-extrabold text-ink">
                Teaching Methodology
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Student-first interactive sessions combining direct instruction,
                collaborative practice, and real-life immersion.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-line bg-cream p-4">
              <div className="text-sm font-extrabold text-ink">
                Learning Materials
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Carefully chosen and regularly updated textbooks, audiovisual
                resources, and interactive online exercises.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-line bg-cream p-4">
              <div className="text-sm font-extrabold text-ink">
                Assessment &amp; Feedback
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Regular assessments with helpful feedback and personalized
                strategies to hit your fluency milestones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Exams (TCF, TEF, DELF, DALF) */}
      <section className="border-b-2 border-line bg-lav2/65 py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[740px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Official Diplomas &amp; Proficiency Tests
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Certifications and{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Exams
              </span>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              Our French curriculum maps directly to the syllabus and strategies
              needed for globally recognized government-approved certifications:
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {CERTIFICATIONS.map((cert) => (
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
                  {cert.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {cert.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tutors, Success Stories & 10 Why Choose Us Cards */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          {/* Tutors + Testimonials */}
          <div className="mb-14 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[22px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[6px_6px_0_#16130f] lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-xs font-extrabold text-ink">
                <GraduationCap className="h-3.5 w-3.5 text-blue" />
                Our French Team
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-ink">
                Meet Our Qualified Tutors
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Our tutors hold degrees in French language, literature, or
                education, bring native or near-native fluency, and use student-first
                activities and real-life scenarios to make French meaningful.
              </p>
              <Link href="/tutors" className={`${btnLav} mt-5 text-sm`}>
                <span>Browse Tutor Directory</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-[20px] border-2 border-line bg-cream p-5 shadow-[5px_5px_0_#16130f]">
                <span className="inline-block rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
                  Success Story · Beginner
                </span>
                <h3 className="mt-2.5 text-lg font-extrabold text-ink">
                  Emily Brown
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  Joined our beginner course with no prior knowledge before a
                  trip to France — went on to navigate France with ease and
                  make local friends.
                </p>
              </div>
              <div className="rounded-[20px] border-2 border-line bg-lav2 p-5 shadow-[5px_5px_0_#16130f]">
                <span className="inline-block rounded-full border border-line bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
                  Success Story · Business
                </span>
                <h3 className="mt-2.5 text-lg font-extrabold text-ink">
                  Robert Johnson
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  Joined our intermediate French course to communicate with
                  French clients and went on to conduct entire meetings in
                  French.
                </p>
              </div>
            </div>
          </div>

          {/* 10 Why Choose Us */}
          <div className="mb-8 max-w-[760px]">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Why Choose Tuitioned?{" "}
              <span className="font-serif italic font-normal text-blue">
                Experience the Joy of Learning French!
              </span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_CHOOSE_FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border-2 border-line bg-cream p-4 shadow-[4px_4px_0_#16130f]"
                >
                  <div className="mb-2.5 grid h-9 w-9 place-items-center rounded-lg border border-line bg-white">
                    <Icon className="h-4 w-4 text-ink" />
                  </div>
                  <h3 className="text-sm font-extrabold text-ink">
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

      {/* Pricing and Packages + 3 Start Steps */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[720px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Flexible Plans &amp; Bundles
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Pricing and{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Packages
              </span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PRICING_OPTIONS.map((pkg) => (
              <div
                key={pkg.title}
                className="flex flex-col justify-between rounded-[18px] border-2 border-line bg-white p-5 shadow-[4px_4px_0_#16130f]"
              >
                <div>
                  <CreditCard className="mb-2.5 h-5 w-5 text-blue" />
                  <h3 className="text-base font-extrabold text-ink">
                    {pkg.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {pkg.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 3 Steps */}
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              {
                step: "Step 01",
                title: "Download the Syllabus",
                desc: "Get a complete overview of our curriculum to see everything covered from A1 to C2.",
                icon: FileText,
                bg: "bg-white",
              },
              {
                step: "Step 02",
                title: "Book a Free Trial",
                desc: "Interact with our tutors and explore our live whiteboards and audio tools firsthand.",
                icon: Calendar,
                bg: "bg-lav2",
              },
              {
                step: "Step 03",
                title: "Join Us Now",
                desc: "Start your personalized French journey today — contact Tuitioned for a matched schedule.",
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
              Simplifying Your French Learning Journey
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              FAQs at{" "}
              <span className="font-serif italic font-normal">Tuitioned</span>
            </h2>
          </div>

          <div className="mt-9 space-y-3">
            {FRENCH_FAQS.map((faq, index) => {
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
        <div className="mx-auto w-full max-w-[820px] px-5 text-center">
          <div className="rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
              <MessageCircle className="h-3.5 w-3.5 text-[#FF4422]" />
              Money-Back Guarantee First Week
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Start Your{" "}
              <span className="font-serif italic font-normal text-blue">
                French Fluency
              </span>{" "}
              Journey Today
            </h2>
            <p className="mx-auto mt-3 max-w-[540px] text-[15px] text-muted">
              Whether you’re a beginner learning the basics, preparing for
              DELF/TCF/TEF exams, or polishing workplace fluency — book your free
              live trial today.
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
                CEFR-aligned online French courses and 1-on-1 global tutoring
                across 10+ countries.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Languages</h4>
              <ul className="space-y-2 text-xs">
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
                    href="/online-language-tutors"
                    className="underline hover:text-white"
                  >
                    All Language Courses
                  </Link>
                </li>
                <li>
                  <Link
                    href="/tutors/aatika-khan"
                    className="underline hover:text-white"
                  >
                    Spanish Tutor (Aatika Khan)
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
