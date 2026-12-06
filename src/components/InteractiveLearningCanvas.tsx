"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  MousePointer2,
  CheckCircle2,
  Sparkles,
  BookOpen,
} from "lucide-react";

const ACCORDION_ITEMS = [
  {
    id: "tutors",
    title: "Expert Tutors Trained in Your Syllabus",
    desc: "Our experienced tutors are not just teachers — they're mentors dedicated to your child's clarity and confidence across US, UK, Indian, Canadian, and Australian curricula.",
    cta: "Book a Free Trial",
  },
  {
    id: "tailored",
    title: "Tailored 1-on-1 Learning Plans",
    desc: "Every session adapts to your child's pace, school calendar, and strengths — building momentum without rushing or holding them back.",
    cta: "Get a Custom Plan",
  },
  {
    id: "whiteboard",
    title: "Interactive Online Whiteboard & Live Feedback",
    desc: "Students ask questions freely, solve problems step-by-step on a shared canvas, and get immediate visual explanations from their tutor in real time.",
    cta: "Preview Classroom",
  },
  {
    id: "parents",
    title: "Transparent Parent Progress Updates",
    desc: "Parents stay informed after sessions with clear feedback on topics covered, concept mastery, and next learning milestones.",
    cta: "See Parent Reviews",
  },
  {
    id: "schedule",
    title: "Flexible After-School & Weekend Scheduling",
    desc: "Zero commute from home with easy rescheduling options across 10+ global timezones whenever family schedules shift.",
    cta: "Pick Your Time Slot",
  },
] as const;

export default function InteractiveLearningCanvas() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="py-20">
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <div className="mb-10 max-w-[740px]">
          <div className="mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted">
            Online tutoring that actually works
          </div>
          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[46px]">
            Why Parents Choose Tuitioned for{" "}
            <span className="font-serif italic font-normal text-[#6b21a8]">
              Online Tutoring Services
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Column: 5-Item Interactive Accordion */}
          <div className="space-y-3 lg:col-span-6">
            {ACCORDION_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-2xl border-2 border-line transition ${
                    isOpen
                      ? "bg-white shadow-[5px_5px_0_#16130f]"
                      : "bg-white/70 hover:bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left"
                  >
                    <span className="text-[17px] font-bold text-ink">
                      {item.title}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-ink transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#FF4422]" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5">
                          <p className="mb-3.5 text-[14.5px] leading-relaxed text-muted">
                            {item.desc}
                          </p>
                          <a
                            href="#demo"
                            className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#FF4422] hover:underline underline-offset-4"
                          >
                            <span>{item.cta}</span>
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right Column: Graph-Paper Multiplayer Cursor Canvas */}
          <div className="lg:col-span-6">
            <div className="bg-graph-paper relative min-h-[430px] overflow-hidden rounded-[24px] border-2 border-line p-6 shadow-[7px_7px_0_#16130f] sm:p-8">
              {/* Top Floating Live Classroom Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="relative z-10 max-w-[270px] rounded-2xl border-2 border-line bg-white p-4 shadow-[4px_4px_0_#16130f]"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full border border-line bg-[#A3FF66] px-2 py-0.5 text-[10px] font-extrabold">
                    <Sparkles className="h-3 w-3" /> LIVE LESSON
                  </span>
                  <span className="text-[11px] font-bold text-muted">45m</span>
                </div>
                <div className="mb-2 overflow-hidden rounded-xl border-[1.5px] border-line">
                  <img
                    src="/online-tutoring.png"
                    alt="Student learning online with Tuitioned tutor"
                    className="h-28 w-full object-cover"
                  />
                </div>
                <b className="block text-sm">Quadratic Equations &amp; Graphs</b>
                <span className="text-xs text-muted">
                  Interactive whiteboard active
                </span>
              </motion.div>

              {/* Floating Curriculum Agent / Checklist Dropdown Card (Bottom-Left) */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.12 }}
                className="relative z-20 mt-4 ml-auto max-w-[260px] rounded-2xl border-2 border-line bg-white p-4 shadow-[4px_4px_0_#16130f]"
              >
                <div className="mb-2.5 flex items-center gap-2 border-b border-black/10 pb-2 text-xs font-extrabold">
                  <BookOpen className="h-4 w-4 text-[#FF4422]" />
                  <span>Personal Study Roadmap</span>
                </div>
                <ul className="space-y-2 text-xs font-semibold">
                  <li className="flex items-center justify-between rounded-lg bg-lav2/60 px-2.5 py-1.5">
                    <span>Concept Mastery Check</span>
                    <CheckCircle2 className="h-3.5 w-3.5 text-blue" />
                  </li>
                  <li className="flex items-center justify-between rounded-lg bg-[#FEF08A]/70 px-2.5 py-1.5">
                    <span>Timed Mock Practice</span>
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#FF4422]" />
                  </li>
                  <li className="flex items-center justify-between rounded-lg bg-[#BAE6FD]/60 px-2.5 py-1.5">
                    <span>Parent Weekly Summary</span>
                    <CheckCircle2 className="h-3.5 w-3.5 text-ink" />
                  </li>
                </ul>
              </motion.div>

              {/* Animated Multiplayer Cursor 1: Tutor */}
              <motion.div
                animate={{
                  x: [0, 26, 8, 0],
                  y: [0, -14, 12, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute top-10 right-8 z-30 flex items-center gap-1.5"
              >
                <MousePointer2 className="h-5 w-5 fill-[#FF4422] text-line" />
                <div className="flex items-center gap-1.5 rounded-full border-2 border-line bg-[#FF4422] py-1 pr-3 pl-1 text-xs font-bold text-white shadow-[2px_2px_0_#16130f]">
                  <img
                    src="/tutors/Dr-ALka-mishra.webp"
                    alt=""
                    className="h-5 w-5 rounded-full border border-white object-cover"
                  />
                  <span>Dr. Alka · Tutor</span>
                </div>
              </motion.div>

              {/* Animated Multiplayer Cursor 2: Student */}
              <motion.div
                animate={{
                  x: [0, -24, 14, 0],
                  y: [0, 18, -10, 0],
                }}
                transition={{
                  duration: 5.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute bottom-10 left-6 z-30 flex items-center gap-1.5"
              >
                <MousePointer2 className="h-5 w-5 fill-blue text-line" />
                <div className="flex items-center gap-1.5 rounded-full border-2 border-line bg-[#BAE6FD] py-1 pr-3 pl-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                  <img
                    src="/students/k4.webp"
                    alt=""
                    className="h-5 w-5 rounded-full border border-line object-cover"
                  />
                  <span>Aarav · Student</span>
                </div>
              </motion.div>

              {/* Animated Multiplayer Cursor 3: Parent */}
              <motion.div
                animate={{
                  x: [0, 18, -16, 0],
                  y: [0, 12, -8, 0],
                }}
                transition={{
                  duration: 6.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute top-1/2 left-8 z-30 hidden items-center gap-1.5 sm:flex"
              >
                <MousePointer2 className="h-5 w-5 fill-[#A3FF66] text-line" />
                <div className="flex items-center gap-1.5 rounded-full border-2 border-line bg-[#A3FF66] px-2.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                  <span>Parent · Progress</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Big Statistics Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="big"
        >
          <div className="num">17,938+</div>
          <p className="lead" style={{ margin: "6px auto 0" }}>
            live learning hours delivered to students in 10+ countries
          </p>
          <div className="pods">
            <div className="card lv" style={{ boxShadow: "none" }}>
              <b>4.9/5</b>
              <br />
              <small>Average parent rating</small>
            </div>
            <div className="card lv" style={{ boxShadow: "none" }}>
              <b>50+ subjects</b>
              <br />
              <small>School and enrichment</small>
            </div>
            <div className="card lv" style={{ boxShadow: "none" }}>
              <b>Free demo</b>
              <br />
              <small>No commitment to start</small>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
