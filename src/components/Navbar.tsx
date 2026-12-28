"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Sparkles,
  BookOpen,
  Globe2,
  GraduationCap,
  ShieldCheck,
  Compass,
} from "lucide-react";

type MenuKey = "subjects" | "curricula" | "resources" | null;

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMenu = (key: Exclude<MenuKey, null>) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  return (
    <>
      <header
        className="sticky top-0 z-50 w-full border-b-2 border-line bg-white/95 text-ink backdrop-blur-md"
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="mx-auto flex h-[68px] w-full max-w-[1160px] items-center justify-between px-5">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 text-[22px] font-bold tracking-tight text-ink"
          >
            <span>
              Tuition<span className="text-[#FF4422]">ed</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            <button
              type="button"
              onMouseEnter={() => setOpenMenu("subjects")}
              onClick={() => toggleMenu("subjects")}
              className={`flex cursor-pointer items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                openMenu === "subjects" ? "bg-lav2 text-ink" : "hover:bg-black/5"
              }`}
            >
              <span>Subjects</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  openMenu === "subjects" ? "rotate-180" : ""
                }`}
              />
            </button>

            <button
              type="button"
              onMouseEnter={() => setOpenMenu("curricula")}
              onClick={() => toggleMenu("curricula")}
              className={`flex cursor-pointer items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                openMenu === "curricula" ? "bg-lav2 text-ink" : "hover:bg-black/5"
              }`}
            >
              <span>Curricula</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  openMenu === "curricula" ? "rotate-180" : ""
                }`}
              />
            </button>

            <Link
              href="/#how"
              onMouseEnter={() => setOpenMenu(null)}
              className="rounded-lg px-3 py-2 text-sm font-semibold transition hover:bg-black/5"
            >
              How it works
            </Link>

            <button
              type="button"
              onMouseEnter={() => setOpenMenu("resources")}
              onClick={() => toggleMenu("resources")}
              className={`flex cursor-pointer items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                openMenu === "resources" ? "bg-lav2 text-ink" : "hover:bg-black/5"
              }`}
            >
              <span>Explore</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  openMenu === "resources" ? "rotate-180" : ""
                }`}
              />
            </button>

            <Link
              href="/online-tutors-from-india-to-australia"
              onMouseEnter={() => setOpenMenu(null)}
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition hover:bg-black/5"
            >
              <span>Australia</span>
              <span className="rounded bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold text-ink border border-line">
                NEW
              </span>
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <Link
              href="/#tutors"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-ink/80 transition hover:text-ink"
            >
              Meet Tutors
            </Link>
            <a
              href="#demo"
              className="rounded-[10px] border-2 border-line bg-white px-3.5 py-2 text-sm font-semibold text-ink shadow-[2px_2px_0_#16130f] transition hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_#16130f]"
            >
              Free Trial
            </a>
            <a
              href="#demo"
              className="inline-flex items-center gap-1.5 rounded-[10px] border-2 border-line bg-[#FF4422] px-4 py-2 text-sm font-semibold text-white shadow-[3px_3px_0_#16130f] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f]"
            >
              <span>Book a Demo</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-lg border-2 border-line bg-cream lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Floating Animated Mega-Menu */}
        <AnimatePresence>
          {openMenu && (
            <motion.div
              key={openMenu}
              initial={{ opacity: 0, y: -8, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.99 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="absolute inset-x-0 top-full z-50 border-b-2 border-line bg-white shadow-[0_18px_40px_rgba(22,19,15,0.14)]"
            >
              <div className="mx-auto max-w-[1160px] px-5 py-7">
                {openMenu === "subjects" && (
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
                    <div>
                      <div className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-muted">
                        <BookOpen className="h-4 w-4 text-[#FF4422]" />
                        <span>Core Academics</span>
                        <span className="rounded bg-[#A3FF66] px-1.5 py-0.5 text-[10px] text-ink border border-line">
                          K-12
                        </span>
                      </div>
                      <ul className="space-y-2.5 text-sm">
                        <li>
                          <Link href="/math" onClick={() => setOpenMenu(null)} className="block rounded-lg p-2 hover:bg-cream">
                            <b className="block text-ink">Mathematics</b>
                            <span className="text-xs text-muted">Arithmetic, Algebra, Calculus &amp; Olympiad</span>
                          </Link>
                        </li>
                        <li>
                          <Link href="/science" onClick={() => setOpenMenu(null)} className="block rounded-lg p-2 hover:bg-cream">
                            <b className="block text-ink">Science</b>
                            <span className="text-xs text-muted">Physics, Chemistry &amp; Biology labs</span>
                          </Link>
                        </li>
                        <li>
                          <Link href="/english" onClick={() => setOpenMenu(null)} className="block rounded-lg p-2 hover:bg-cream">
                            <b className="block text-ink">English</b>
                            <span className="text-xs text-muted">Reading, Essay Writing &amp; Grammar</span>
                          </Link>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <div className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-muted">
                        <Sparkles className="h-4 w-4 text-blue" />
                        <span>Enrichment</span>
                      </div>
                      <ul className="space-y-2.5 text-sm">
                        <li>
                          <Link href="/#enrichment" onClick={() => setOpenMenu(null)} className="block rounded-lg p-2 hover:bg-cream">
                            <b className="block text-ink">Coding &amp; Logic</b>
                            <span className="text-xs text-muted">Programming foundations for kids</span>
                          </Link>
                        </li>
                        <li>
                          <Link href="/learn-chess" onClick={() => setOpenMenu(null)} className="block rounded-lg p-2 hover:bg-cream">
                            <b className="block text-ink">Chess &amp; Strategy</b>
                            <span className="text-xs text-muted">Critical thinking &amp; tactical focus</span>
                          </Link>
                        </li>
                        <li>
                          <Link href="/#enrichment" onClick={() => setOpenMenu(null)} className="block rounded-lg p-2 hover:bg-cream">
                            <b className="block text-ink">Languages, Music &amp; Art</b>
                            <span className="text-xs text-muted">Creative expression with live mentors</span>
                          </Link>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <div className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-muted">
                        <GraduationCap className="h-4 w-4 text-ink" />
                        <span>Grade Pathways</span>
                      </div>
                      <ul className="space-y-2.5 text-sm">
                        <li>
                          <Link href="/k-12-tutoring/kindergarten" onClick={() => setOpenMenu(null)} className="block rounded-lg p-2 hover:bg-cream">
                            <b className="block text-ink">Kindergarten &amp; Elementary</b>
                            <span className="text-xs text-muted">Phonics, number sense &amp; study habits</span>
                          </Link>
                        </li>
                        <li>
                          <a href="#grades" onClick={() => setOpenMenu(null)} className="block rounded-lg p-2 hover:bg-cream">
                            <b className="block text-ink">Middle &amp; High School</b>
                            <span className="text-xs text-muted">AP, SAT, IGCSE, Board &amp; ATAR prep</span>
                          </a>
                        </li>
                      </ul>
                    </div>

                    <div className="flex flex-col justify-between rounded-2xl border-2 border-line bg-[#BAE6FD]/50 p-4">
                      <div>
                        <span className="inline-block rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[10px] font-extrabold">
                          FREE DEMO
                        </span>
                        <h4 className="mt-2.5 text-base font-bold">
                          Not sure where to start?
                        </h4>
                        <p className="mt-1 text-xs text-muted">
                          Book a complimentary 1-on-1 assessment with a certified tutor.
                        </p>
                      </div>
                      <a
                        href="#demo"
                        onClick={() => setOpenMenu(null)}
                        className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg border-2 border-line bg-[#FF4422] px-3 py-2 text-xs font-bold text-white shadow-[2px_2px_0_#16130f]"
                      >
                        Book Free Trial <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                )}

                {openMenu === "curricula" && (
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    <div>
                      <div className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-muted">
                        <Globe2 className="h-4 w-4 text-blue" />
                        <span>Country Programs</span>
                      </div>
                      <ul className="space-y-2 text-sm">
                        <li>
                          <Link
                            href="/online-tutors-from-india-to-usa"
                            onClick={() => setOpenMenu(null)}
                            className="flex items-center justify-between rounded-lg bg-[#FEF08A]/65 p-2 border border-line hover:bg-[#FEF08A]"
                          >
                            <span>
                              <b>🇺🇸 USA Math Tutors</b> — From $8/hr · 1-on-1 Live
                            </span>
                            <span className="rounded bg-[#FF4422] px-1.5 py-0.5 text-[10px] font-bold text-white">
                              NEW
                            </span>
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/us-curriculum"
                            onClick={() => setOpenMenu(null)}
                            className="flex items-center justify-between rounded-lg bg-[#A3FF66]/50 p-2 border border-line hover:bg-[#A3FF66]"
                          >
                            <span>
                              <b>🇺🇸 US K-12 Curriculum</b> — CCSS, TEKS, B.E.S.T. &amp; SOL
                            </span>
                            <span className="rounded bg-[#FF4422] px-1.5 py-0.5 text-[10px] font-bold text-white">
                              GUIDE
                            </span>
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/online-tutors-from-india-to-uk"
                            onClick={() => setOpenMenu(null)}
                            className="flex items-center justify-between rounded-lg bg-[#BAE6FD]/60 p-2 border border-line hover:bg-[#BAE6FD]"
                          >
                            <span>
                              <b>🇬🇧 UK Curriculum</b> — Key Stages, IGCSE &amp; A-Level
                            </span>
                          </Link>
                        </li>
                        <li>
                          <Link href="/#curricula" onClick={() => setOpenMenu(null)} className="block rounded-lg p-2 hover:bg-cream">
                            <b>🇮🇳 Indian Boards</b> — CBSE, ICSE, JEE &amp; NEET
                          </Link>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <div className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-muted">
                        <Compass className="h-4 w-4 text-[#FF4422]" />
                        <span>Commonwealth &amp; International</span>
                      </div>
                      <ul className="space-y-2 text-sm">
                        <li>
                          <Link href="/#curricula" onClick={() => setOpenMenu(null)} className="block rounded-lg p-2 hover:bg-cream">
                            <b>🇨🇦 Canadian</b> — OSSD, Alberta &amp; BC EQAO
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/online-tutors-from-india-to-australia"
                            onClick={() => setOpenMenu(null)}
                            className="flex items-center justify-between rounded-lg bg-[#FEF08A]/60 p-2 border border-line hover:bg-[#FEF08A]"
                          >
                            <span>
                              <b>🇦🇺 Australia Guide</b> — VCE, HSC, NAPLAN &amp; ATAR
                            </span>
                            <span className="rounded bg-[#FF4422] px-1.5 py-0.5 text-[10px] font-bold text-white">
                              PAGE
                            </span>
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/online-math-tutors-from-india-to-uae"
                            onClick={() => setOpenMenu(null)}
                            className="flex items-center justify-between rounded-lg bg-[#A3FF66]/50 p-2 border border-line hover:bg-[#A3FF66]"
                          >
                            <span>
                              <b>🇦🇪 UAE Math Tutors</b> — 37 AED/hr · CBSE, IB, IGCSE &amp; MoE
                            </span>
                            <span className="rounded bg-[#FF4422] px-1.5 py-0.5 text-[10px] font-bold text-white">
                              NEW
                            </span>
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/online-tutors-from-india-to-uk"
                            onClick={() => setOpenMenu(null)}
                            className="flex items-center justify-between rounded-lg bg-[#BAE6FD]/60 p-2 border border-line hover:bg-[#BAE6FD]"
                          >
                            <span>
                              <b>🇬🇧 UK Students</b> — KS1–KS3, GCSE, A-Level &amp; CBSE
                            </span>
                            <span className="rounded bg-[#FF4422] px-1.5 py-0.5 text-[10px] font-bold text-white">
                              NEW
                            </span>
                          </Link>
                        </li>
                      </ul>
                    </div>

                    <div className="flex flex-col justify-between rounded-2xl border-2 border-line bg-lav2 p-4">
                      <div>
                        <b className="block text-sm">Trained in Your Child&apos;s Syllabus</b>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted">
                          Every Tuitioned mentor completes curriculum-specific
                          onboarding across 10+ countries before teaching.
                        </p>
                      </div>
                      <Link
                        href="/igcse-tutors"
                        onClick={() => setOpenMenu(null)}
                        className="mt-4 flex items-center justify-between rounded-lg border-2 border-line bg-[#A3FF66] px-3 py-2 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f] hover:bg-[#8ef74a]"
                      >
                        <span>Online IGCSE Tutors (CAIE &amp; Edexcel)</span>
                        <span className="rounded bg-[#FF4422] px-1.5 py-0.5 text-[10px] font-bold text-white">
                          NEW
                        </span>
                      </Link>
                    </div>
                  </div>
                )}

                {openMenu === "resources" && (
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    <div>
                      <div className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-muted">
                        <ShieldCheck className="h-4 w-4 text-[#FF4422]" />
                        <span>Inside Tuitioned</span>
                      </div>
                      <ul className="space-y-2 text-sm">
                        <li>
                          <Link href="/#students" onClick={() => setOpenMenu(null)} className="block rounded-lg p-2 hover:bg-cream">
                            <b>Student Showcase</b> — Learners across 10+ countries
                          </Link>
                        </li>
                        <li>
                          <Link href="/#tutors" onClick={() => setOpenMenu(null)} className="block rounded-lg p-2 hover:bg-cream">
                            <b>Meet Our Tutors</b> — Verified STEM &amp; English mentors
                          </Link>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <div className="mb-3 text-xs font-extrabold uppercase tracking-wider text-muted">
                        Parent Proof
                      </div>
                      <ul className="space-y-2 text-sm">
                        <li>
                          <Link href="/#reviews" onClick={() => setOpenMenu(null)} className="block rounded-lg p-2 hover:bg-cream">
                            <b>Parent Reviews</b> — Rated 4.9 / 5.0 on Google
                          </Link>
                        </li>
                        <li>
                          <Link href="/#benefits" onClick={() => setOpenMenu(null)} className="block rounded-lg p-2 hover:bg-cream">
                            <b>Benefits &amp; Safety</b> — 4-step tutor vetting
                          </Link>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <div className="mb-3 text-xs font-extrabold uppercase tracking-wider text-muted">
                        Questions
                      </div>
                      <ul className="space-y-2 text-sm">
                        <li>
                          <a href="#faq" onClick={() => setOpenMenu(null)} className="block rounded-lg p-2 hover:bg-cream">
                            <b>FAQ</b> — Free demo, curricula &amp; plans
                          </a>
                        </li>
                        <li>
                          <a href="#demo" onClick={() => setOpenMenu(null)} className="block rounded-lg p-2 hover:bg-cream">
                            <b>Book Demo Class</b> — Fast parent callback
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-line/15 bg-white lg:hidden"
            >
              <div className="flex flex-col gap-2 px-5 py-4 text-sm font-semibold">
                <a href="#subjects" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-cream">
                  Subjects
                </a>
                <a href="#curricula" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-cream">
                  Curricula
                </a>
                <a href="#how" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-cream">
                  How it works
                </a>
                <a href="#students" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-cream">
                  Students
                </a>
                <a href="#reviews" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-cream">
                  Reviews
                </a>
                <Link
                  href="/math"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-lg bg-[#FEF08A]/70 px-3 py-2 border border-line"
                >
                  <span>Online Math Tutor (K-12)</span>
                  <span className="rounded bg-[#FF4422] px-1.5 py-0.5 text-[10px] font-extrabold text-white border border-line">
                    NEW
                  </span>
                </Link>
                <Link
                  href="/science"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-lg bg-[#A3FF66]/55 px-3 py-2 border border-line"
                >
                  <span>Online Science Tutoring (K-12)</span>
                  <span className="rounded bg-[#FF4422] px-1.5 py-0.5 text-[10px] font-extrabold text-white border border-line">
                    NEW
                  </span>
                </Link>
                <Link
                  href="/english"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-lg bg-[#BAE6FD]/60 px-3 py-2 border border-line"
                >
                  <span>Online English Tutoring</span>
                  <span className="rounded bg-[#FF4422] px-1.5 py-0.5 text-[10px] font-extrabold text-white border border-line">
                    NEW
                  </span>
                </Link>
                <Link
                  href="/k-12-tutoring/kindergarten"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-lg bg-[#FEF08A]/70 px-3 py-2 border border-line"
                >
                  <span>Kindergarten Tutoring (Ages 4–6)</span>
                  <span className="rounded bg-[#FF4422] px-1.5 py-0.5 text-[10px] font-extrabold text-white border border-line">
                    NEW
                  </span>
                </Link>
                <Link
                  href="/us-curriculum"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-lg bg-[#A3FF66]/55 px-3 py-2 border border-line"
                >
                  <span>US K-12 Curriculum Guide</span>
                  <span className="rounded bg-[#FF4422] px-1.5 py-0.5 text-[10px] font-extrabold text-white border border-line">
                    GUIDE
                  </span>
                </Link>
                <Link
                  href="/online-tutors-from-india-to-usa"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-lg bg-[#FBCFE8]/70 px-3 py-2 border border-line"
                >
                  <span>USA Math Tutoring ($8/hr)</span>
                  <span className="rounded bg-[#FF4422] px-1.5 py-0.5 text-[10px] font-extrabold text-white border border-line">
                    NEW
                  </span>
                </Link>
                <Link
                  href="/online-tutors-from-india-to-australia"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-lg bg-[#FEF08A]/70 px-3 py-2 border border-line"
                >
                  <span>Australia Tutoring</span>
                  <span className="rounded bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold border border-line">
                    NEW
                  </span>
                </Link>
                <Link
                  href="/online-math-tutors-from-india-to-uae"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-lg bg-[#A3FF66]/50 px-3 py-2 border border-line"
                >
                  <span>UAE Math Tutoring</span>
                  <span className="rounded bg-[#FF4422] px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                    NEW
                  </span>
                </Link>
                <Link
                  href="/online-tutors-from-india-to-uk"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-lg bg-[#BAE6FD]/70 px-3 py-2 border border-line"
                >
                  <span>UK Students Tutoring</span>
                  <span className="rounded bg-[#FF4422] px-1.5 py-0.5 text-[10px] font-extrabold text-white border border-line">
                    NEW
                  </span>
                </Link>
                <Link
                  href="/igcse-tutors"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-lg bg-lav2 px-3 py-2 border border-line"
                >
                  <span>IGCSE Tutors (CAIE &amp; Edexcel)</span>
                  <span className="rounded bg-[#FF4422] px-1.5 py-0.5 text-[10px] font-extrabold text-white border border-line">
                    NEW
                  </span>
                </Link>
                <a
                  href="#demo"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-[10px] border-2 border-line bg-[#FF4422] px-4 py-2.5 text-center font-bold text-white shadow-[3px_3px_0_#16130f]"
                >
                  Book a Free Demo <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Dimmed Backdrop Overlay when Mega-Menu Open */}
      <AnimatePresence>
        {openMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setOpenMenu(null)}
            className="fixed inset-0 top-[68px] z-40 bg-black/30 backdrop-blur-[1px]"
          />
        )}
      </AnimatePresence>
    </>
  );
}
