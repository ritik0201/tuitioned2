"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  CheckCircle2,
  Compass,
  Eye,
  GraduationCap,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const MARQUEE_ITEMS = [
  "TUITIONED ACADEMIC REVIEW BOARD",
  "CONCEPT ACCURACY",
  "CLARITY & READABILITY",
  "SUBJECT RELEVANCE",
  "AGE-APPROPRIATE EXPLANATIONS",
  "EXPERT STEM & LANGUAGE REVIEWERS",
];

const BOARD_MEMBERS = [
  {
    name: "Aditi Yadav",
    role: "Co-Founder & Tutor",
    credential: "M.A. in German · JNU",
    initials: "AY",
    photo: null,
    bg: "bg-lav2",
    badgeBg: "bg-lav",
    bio: "Aditi Yadav is a passionate educator with years of experience teaching German to students across different levels. She holds an M.A. in German from JNU and is committed to creating engaging, thoughtful learning experiences that help students grow with confidence and curiosity. She supports the review of blog content and educational resources for clarity, language quality, and learner-friendly communication.",
    reviews:
      "Blog content, student-friendly academic content, and interdisciplinary learning resources.",
  },
  {
    name: "Alka Mishra",
    role: "Mathematics Tutor",
    credential: "M.Sc. Mathematics · B.Ed · 6+ Yrs",
    initials: "AM",
    photo: "/tutors/Dr-ALka-mishra.webp",
    bg: "bg-[#FFF4CC]",
    badgeBg: "bg-gold",
    bio: "Alka Mishra is a dedicated math tutor with over 6 years of teaching experience. She holds an M.Sc. in Mathematics and a B.Ed., bringing both subject knowledge and teaching expertise to her work. She helps review Tuitioned’s mathematics-related resources and blog content to ensure they are accurate, structured, and easy for students to understand.",
    reviews:
      "Elementary and middle school mathematics content, foundational concepts, and math-related blog articles.",
  },
  {
    name: "Amrit Sharma",
    role: "STEM Tutor",
    credential: "B.Tech, DTU · High School Math & AP Chem",
    initials: "AS",
    photo: "/tutors/amrit-tutor.webp",
    bg: "bg-[#ECFCCB]",
    badgeBg: "bg-[#A3FF66]",
    bio: "Amrit Sharma specializes in High School Mathematics and AP Chemistry tutoring. He holds a B.Tech from Delhi Technological University and brings strong academic rigor to STEM learning. He supports the review of advanced academic resources and blog content, with a focus on concept accuracy, step-by-step explanation, and subject clarity for students and parents.",
    reviews:
      "High school mathematics, AP Chemistry, advanced STEM learning resources, and STEM-related blog content.",
  },
] as const;

const REVIEW_STANDARDS = [
  {
    num: "01",
    title: "Concept accuracy",
    desc: "Every definition, formula, worked example, and curriculum milestone is verified by subject specialists.",
    icon: Target,
    bg: "bg-white",
    pill: "bg-[#A3FF66]",
  },
  {
    num: "02",
    title: "Clarity and readability",
    desc: "Complex topics are broken down into clean, jargon-free language tailored to learners and busy parents.",
    icon: Eye,
    bg: "bg-lav2",
    pill: "bg-lav",
  },
  {
    num: "03",
    title: "Subject relevance",
    desc: "Guides and articles reflect real US, UK, IGCSE, IB, and international school expectations.",
    icon: Compass,
    bg: "bg-[#FFF4CC]",
    pill: "bg-gold",
  },
  {
    num: "04",
    title: "Age-appropriate explanations",
    desc: "Content matches the cognitive stage of the reader — from early elementary learners to AP students.",
    icon: GraduationCap,
    bg: "bg-[#ECFCCB]",
    pill: "bg-[#BAE6FD]",
  },
  {
    num: "05",
    title: "Consistency across topics and levels",
    desc: "Terminology, progression, and notation stay aligned seamlessly across grades K–12.",
    icon: Layers,
    bg: "bg-white",
    pill: "bg-[#FBCFE8]",
  },
  {
    num: "06",
    title: "Practical value for students and parents",
    desc: "Focused on actionable study help, clear expectations, and trustworthy academic insight.",
    icon: BookOpenCheck,
    bg: "bg-lav2",
    pill: "bg-[#A3FF66]",
  },
] as const;

export default function ReviewBoardPageClient() {
  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
      <Navbar />

      {/* Hero Section */}
      <section className="border-b-2 border-line bg-cream py-12 lg:py-16">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-bold text-muted"
          >
            <Link
              href="/"
              className="rounded-full border border-line bg-white px-2.5 py-0.5 text-ink transition hover:bg-lav"
            >
              Home
            </Link>
            <span aria-hidden="true">»</span>
            <span className="rounded-full border border-line bg-[#FEF08A] px-2.5 py-0.5 text-ink">
              Review Board
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-line bg-[#A3FF66] px-3.5 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Quality, Accuracy &amp; Editorial Trust</span>
              </div>

              <h1 className="text-4xl font-bold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[54px]">
                Meet Our{" "}
                <span className="font-serif italic font-normal text-blue">
                  Academic Review Board
                </span>
              </h1>

              <p className="mt-4 text-lg font-semibold leading-snug text-ink">
                Our board reviews both academic learning content and blog
                articles to ensure everything published on Tuitioned meets the
                same standard of quality and trust.
              </p>

              <div className="mt-5 space-y-3 rounded-[18px] border-2 border-line bg-white p-5 shadow-[5px_5px_0_#16130f]">
                <p className="text-[15px] leading-relaxed text-muted">
                  At{" "}
                  <Link
                    href="/"
                    className="font-bold text-blue underline underline-offset-2"
                  >
                    Tuitioned
                  </Link>
                  , our Academic Review Board helps maintain the quality,
                  accuracy, and clarity of the content published across our
                  platform. This includes both our educational resources and
                  blog content, so students and parents can rely on the
                  information they read on Tuitioned.
                </p>
                <p className="text-[15px] leading-relaxed text-muted">
                  Our reviewers bring subject expertise, teaching experience,
                  and a strong understanding of student learning needs. They
                  help ensure that content is accurate, easy to understand,
                  relevant, and aligned with the needs of learners and
                  families.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[22px] border-2 border-line bg-white p-5 shadow-[8px_8px_0_#16130f]">
                <div className="mb-3 flex items-center justify-between border-b-2 border-line pb-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-muted">
                    Editorial Oversight
                  </span>
                  <span className="rounded-full border border-line bg-[#FEF08A] px-2.5 py-0.5 text-[11px] font-extrabold">
                    6 Core Standards
                  </span>
                </div>
                <div className="overflow-hidden rounded-xl border-2 border-line bg-cream p-3">
                  <img
                    src="/illustrations/perso-learning.svg"
                    alt="Tuitioned Academic Review Board Standards"
                    className="block h-56 w-full object-contain"
                  />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl border border-line bg-lav2 p-2">
                    <div className="text-base font-extrabold text-ink">
                      100%
                    </div>
                    <div className="text-[10.5px] font-semibold text-muted">
                      Educator Vetted
                    </div>
                  </div>
                  <div className="rounded-xl border border-line bg-[#FFF4CC] p-2">
                    <div className="text-base font-extrabold text-ink">
                      K–12 + AP
                    </div>
                    <div className="text-[10.5px] font-semibold text-muted">
                      Scope Covered
                    </div>
                  </div>
                  <div className="rounded-xl border border-line bg-[#ECFCCB] p-2">
                    <div className="text-base font-extrabold text-ink">
                      3 Leads
                    </div>
                    <div className="text-[10.5px] font-semibold text-muted">
                      Subject Heads
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Marquee Ribbon */}
      <div className="ribbon" aria-hidden="true">
        <div>
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`}>{item}</span>
          ))}
        </div>
      </div>

      {/* Review Board Members */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[700px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Subject Experts &amp; Educators
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
              Review Board{" "}
              <span className="font-serif italic font-normal text-blue">
                Members
              </span>
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {BOARD_MEMBERS.map((member, idx) => (
              <motion.article
                key={member.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className={`flex flex-col justify-between rounded-[22px] border-2 border-line ${member.bg} p-6 shadow-[6px_6px_0_#16130f]`}
              >
                <div>
                  {/* Portrait or Editorial Crest */}
                  <div className="mb-4 flex items-center gap-4">
                    {member.photo ? (
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-line bg-white shadow-[3px_3px_0_#16130f]">
                        <img
                          src={member.photo}
                          alt={member.name}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl border-2 border-line bg-white text-2xl font-extrabold tracking-tight text-ink shadow-[3px_3px_0_#16130f]">
                        {member.initials}
                      </div>
                    )}

                    <div>
                      <span
                        className={`inline-block rounded-full border border-line ${member.badgeBg} px-2.5 py-0.5 text-[11px] font-extrabold text-ink`}
                      >
                        {member.role}
                      </span>
                      <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight text-ink">
                        {member.name}
                      </h3>
                      <div className="mt-0.5 text-xs font-bold text-muted">
                        {member.credential}
                      </div>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-ink/90">
                    {member.bio}
                  </p>
                </div>

                <div className="mt-5 rounded-xl border-2 border-line bg-white p-3.5 shadow-[2px_2px_0_#16130f]">
                  <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-blue">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Reviews</span>
                  </div>
                  <p className="mt-1 text-xs font-semibold leading-relaxed text-ink">
                    {member.reviews}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Our Review Standards */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[740px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Editorial Benchmarks
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
              Our{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Review Standards
              </span>
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
              Our Academic Review Board helps maintain the quality of
              Tuitioned’s educational resources and blog content by reviewing
              for:
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {REVIEW_STANDARDS.map((std) => {
              const Icon = std.icon;
              return (
                <div
                  key={std.num}
                  className={`rounded-[18px] border-2 border-line ${std.bg} p-5 shadow-[5px_5px_0_#16130f]`}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span
                      className={`rounded-full border border-line ${std.pill} px-2.5 py-0.5 text-xs font-extrabold text-ink`}
                    >
                      Standard {std.num}
                    </span>
                    <Icon className="h-5 w-5 text-ink" />
                  </div>
                  <h3 className="text-lg font-extrabold capitalize text-ink">
                    {std.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {std.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[20px] border-2 border-line bg-[#FEF08A] p-6 shadow-[6px_6px_0_#16130f] sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-3.5">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-line bg-white shadow-[2px_2px_0_#16130f]">
                <Award className="h-5 w-5 text-[#FF4422]" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-ink">
                  Trusted by Learners &amp; Parents Worldwide
                </h3>
                <p className="mt-1 text-sm font-medium text-ink">
                  This process helps us publish content that is accurate,
                  trustworthy, and genuinely helpful for families.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/us-curriculum"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-line bg-white px-4 py-2.5 text-sm font-bold text-ink shadow-[3px_3px_0_#16130f] transition hover:bg-lav"
              >
                <span>Browse US Curriculum</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-line bg-[#FF4422] px-4 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0_#16130f]"
              >
                <Sparkles className="h-4 w-4" />
                <span>Contact Our Team</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Footer */}
      <footer className="bg-[#111111] pb-10 text-sm text-[#aeb8b1]">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h4 className="mb-3 font-bold text-white">Tuitioned</h4>
              <p className="leading-relaxed">
                Expert-reviewed K-12 curriculum guides, academic resources, and
                1-on-1 live online tutoring across 10+ countries.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Curriculum &amp; Camps</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/us-curriculum"
                    className="underline hover:text-white"
                  >
                    US K-12 Curriculum Guide
                  </Link>
                </li>
                <li>
                  <Link
                    href="/k-12-tutoring"
                    className="underline hover:text-white"
                  >
                    K-12 Online Tutoring
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-summer-camp"
                    className="underline hover:text-white"
                  >
                    Online Summer Camps 2026
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Subjects</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/math" className="underline hover:text-white">
                    Mathematics
                  </Link>
                </li>
                <li>
                  <Link href="/science" className="underline hover:text-white">
                    Science (Physics, Chem, Bio)
                  </Link>
                </li>
                <li>
                  <Link href="/english" className="underline hover:text-white">
                    English Language Arts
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
              <h4 className="mb-3 font-bold text-white">Governance</h4>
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
                    href="/complaint-redressal"
                    className="underline hover:text-white"
                  >
                    Complaint Redressal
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
