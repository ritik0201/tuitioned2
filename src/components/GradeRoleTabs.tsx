"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MousePointer2, Sparkles, CheckCircle2 } from "lucide-react";

const GRADE_TABS = [
  {
    id: "p0",
    label: "Kindergarten",
    badge: "Ages 4–6 · Play-Based",
    title: "Kindergarten tutoring",
    desc: "Our youngest learners get a warm, play-based start with phonics, early numeracy, storytelling and fine-motor activities — all with a patient live tutor.",
    gridBg: "#A3FF66",
    pillAccent: "#FBCFE8",
    photo: "/students/k1.webp",
    taskTitle: "Phonics & Number Sense",
    taskStat: "25-min interactive games",
    cursorOne: "Kindergarten Mentor",
    cursorTwo: "Parent Observer",
  },
  {
    id: "p1",
    label: "Elementary",
    badge: "Grades 1–5 · Core Habits",
    title: "Elementary tutoring",
    desc: "Grades 1–5: strengthen reading fluency, multiplication, writing structure and science curiosity while building steady study habits.",
    gridBg: "#BAE6FD",
    pillAccent: "#FEF08A",
    photo: "/students/k2.webp",
    taskTitle: "Fractions & Reading Lab",
    taskStat: "+2x homework confidence",
    cursorOne: "Primary Math Tutor",
    cursorTwo: "Grade 4 Learner",
  },
  {
    id: "p2",
    label: "Middle School",
    badge: "Grades 6–8 · Foundations",
    title: "Middle school tutoring",
    desc: "Grades 6–8: build depth in pre-algebra, geometry, essays and core sciences ahead of higher grades.",
    gridBg: "#FBCFE8",
    pillAccent: "#A3FF66",
    photo: "/students/k9.webp",
    taskTitle: "Pre-Algebra & Essay Prep",
    taskStat: "Weekly concept check-ins",
    cursorOne: "STEM Specialist",
    cursorTwo: "Parent Report",
  },
  {
    id: "p3",
    label: "High School",
    badge: "Grades 9–12 · Exams & ATAR",
    title: "High school tutoring",
    desc: "Grades 9–12: targeted coaching for Calculus, Physics, Chemistry, Biology, English and major board or AP / SAT / IGCSE / ATAR exams.",
    gridBg: "#FEF08A",
    pillAccent: "#BAE6FD",
    photo: "/students/k5.webp",
    taskTitle: "AP · IGCSE · VCE / HSC",
    taskStat: "Past-paper exam drills",
    cursorOne: "Senior Subject Lead",
    cursorTwo: "Exam Coach",
  },
] as const;

export default function GradeRoleTabs() {
  const [activeId, setActiveId] = useState<string>("p0");
  const active = GRADE_TABS.find((t) => t.id === activeId) ?? GRADE_TABS[0];

  return (
    <div id="grades" className="mt-16">
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="mb-2 text-[13px] font-semibold text-muted uppercase tracking-wider">
            Built for Every Stage
          </div>
          <h2 className="mb-0 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
            Tutoring for every{" "}
            <span className="font-serif italic font-normal">grade level.</span>
          </h2>
        </div>

        {/* Lime-Green Pill Tab Switcher with layoutId Spring */}
        <div
          className="inline-flex flex-wrap gap-1.5 rounded-full border-2 border-line bg-white p-1.5 shadow-[4px_4px_0_#16130f]"
          role="tablist"
          aria-label="Grade Levels"
        >
          {GRADE_TABS.map((tab) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(tab.id)}
                className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  isActive ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="gradeTabPill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full border-[1.5px] border-line bg-[#A3FF66]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Showcase Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 14, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.99 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[24px] border-2 border-line bg-white p-6 shadow-[6px_6px_0_#16130f] sm:p-8 lg:grid-cols-12"
        >
          {/* Left Text Details */}
          <div className="lg:col-span-6">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-lav2 px-3 py-1 text-xs font-bold text-ink">
              <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              {active.badge}
            </span>
            <h3 className="mb-3 text-2xl font-bold sm:text-3xl">
              {active.title}
            </h3>
            <p className="mb-6 text-base leading-relaxed text-muted">
              {active.desc}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#demo"
                className="group inline-flex items-center gap-2 rounded-[10px] border-2 border-line bg-[#FF4422] px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0_#16130f] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f]"
              >
                <span>Book {active.label} Demo</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink">
                <CheckCircle2 className="h-4 w-4 text-blue" />
                1-on-1 Dedicated Mentor
              </span>
            </div>
          </div>

          {/* Right Pastel Pixel-Grid Showcase + Student Portrait + Cursors */}
          <div className="relative lg:col-span-6">
            <div
              className="relative flex min-h-[250px] items-center justify-center overflow-hidden rounded-2xl border-2 border-line p-6"
              style={{
                backgroundColor: active.gridBg,
                backgroundImage:
                  "linear-gradient(to right, rgba(22,19,15,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,19,15,0.12) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
            >
              {/* Floating Task Card */}
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="relative z-10 mr-4 hidden max-w-[190px] rounded-xl border-2 border-line bg-white p-3 shadow-[4px_4px_0_#16130f] sm:block"
              >
                <div className="mb-1 text-[10px] font-extrabold uppercase tracking-wider text-[#FF4422]">
                  Live Session Plan
                </div>
                <div className="text-sm font-bold leading-snug text-ink">
                  {active.taskTitle}
                </div>
                <div className="mt-1.5 inline-block rounded-full border border-line bg-cream px-2 py-0.5 text-[11px] font-semibold text-ink">
                  {active.taskStat}
                </div>
              </motion.div>

              {/* Student Portrait */}
              <div className="relative z-10 h-44 w-36 overflow-hidden rounded-2xl border-2 border-line bg-white shadow-[5px_5px_0_#16130f]">
                <img
                  src={active.photo}
                  alt={active.title}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              {/* Animated Cursor 1 */}
              <motion.div
                animate={{ x: [0, 10, -4, 0], y: [0, -7, 3, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-3 left-3 z-20 flex items-center gap-1 rounded-full border-[1.5px] border-line bg-white px-2.5 py-1 text-[11px] font-bold shadow-[2px_2px_0_#16130f]"
              >
                <MousePointer2 className="h-3.5 w-3.5 fill-[#FF4422] text-[#FF4422]" />
                <span>{active.cursorOne}</span>
              </motion.div>

              {/* Animated Cursor 2 */}
              <motion.div
                animate={{ x: [0, -9, 6, 0], y: [0, 5, -5, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-3 right-3 z-20 flex items-center gap-1 rounded-full border-[1.5px] border-line px-2.5 py-1 text-[11px] font-bold text-ink shadow-[2px_2px_0_#16130f]"
                style={{ backgroundColor: active.pillAccent }}
              >
                <MousePointer2 className="h-3.5 w-3.5 fill-blue text-blue" />
                <span>{active.cursorTwo}</span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
