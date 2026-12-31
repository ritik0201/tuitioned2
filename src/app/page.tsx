"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import CountryCarousel from "@/components/CountryCarousel";
import StudentCarousel from "@/components/StudentCarousel";
import Navbar from "@/components/Navbar";
import HeroSceneVisual from "@/components/HeroSceneVisual";
import CurriculumMarquee from "@/components/CurriculumMarquee";
import GradeRoleTabs from "@/components/GradeRoleTabs";
import InteractiveLearningCanvas from "@/components/InteractiveLearningCanvas";
import TrustGridFrame from "@/components/TrustGridFrame";
import ClosingDocCTA from "@/components/ClosingDocCTA";

export default function Home() {
  const [openFaqs, setOpenFaqs] = useState<number[]>([0]);
  const [showAllReviews, setShowAllReviews] = useState<boolean>(false);
  const [expandedReviews, setExpandedReviews] = useState<number[]>([]);

  // Pinned scroll animation state
  const heroRef = useRef<HTMLDivElement>(null);
  const [heroScrollProgress, setHeroScrollProgress] = useState<number>(0);

  useEffect(() => {
    let ticking = false;
    const updateScrollProgress = () => {
      // Hero scroll progress
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const totalScrollable = rect.height - window.innerHeight;
        if (totalScrollable > 0) {
          const currentScroll = -rect.top;
          const progress = Math.min(Math.max(currentScroll / totalScrollable, 0), 1);
          setHeroScrollProgress(progress);
        }
      }
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScrollProgress();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateScrollProgress);

    updateScrollProgress();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateScrollProgress);
    };
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaqs((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const toggleExpandedReview = (index: number) => {
    setExpandedReviews((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const reviews = [
    {
      name: "Madhusudan Yadav",
      date: "2026-02-18",
      text: "This user only left a rating.",
      ratingOnly: true,
      stars: 5,
    },
    {
      name: "Deepak",
      date: "2025-12-23",
      text: "Excellent",
      ratingOnly: false,
      stars: 5,
    },
    {
      name: "Abhishek Kesarwani",
      date: "2025-12-23",
      text: "Outstanding platform...Very innovative...Full marks to the team Tuitioned 😀",
      ratingOnly: false,
      stars: 5,
    },
    {
      name: "Sam Ninan",
      date: "2025-12-22",
      text: "Great place to learn with an experienced, committed and dedicated tutor.",
      ratingOnly: false,
      stars: 5,
    },
    {
      name: "Aryan Sharan",
      date: "2025-12-22",
      text: "This user only left a rating.",
      ratingOnly: true,
      stars: 5,
    },
    {
      name: "Amar Chaudhary",
      date: "2025-11-25",
      text: "Experience teachers, amazing experience.",
      ratingOnly: false,
      stars: 5,
    },
    {
      name: "Himanshu Vashistha",
      date: "2025-11-24",
      text: "Superb place led by superb people.. It's fun to see how consistently they deliver strong results for their students.. Enrolling your child at TuitionEd will definitely be a cool decision you make today..",
      ratingOnly: false,
      stars: 5,
    },
    {
      name: "Abhishek Kumar",
      date: "2025-10-02",
      text: "Awesome team. Really loved their services and professionalism.",
      ratingOnly: false,
      stars: 5,
    },
    {
      name: "Harsh Prakash",
      date: "2025-05-01",
      text: "Highly recommended",
      ratingOnly: false,
      stars: 5,
    },
    {
      name: "Pooja Sharma",
      date: "2026-01-14",
      text: "Tuitioned has been a game-changer for my daughter's Math confidence. Her tutor is extremely patient, explains every step clearly, and keeps the classes interactive!",
      ratingOnly: false,
      stars: 5,
    },
    {
      name: "Rohit Verma",
      date: "2025-11-12",
      text: "Very disciplined and committed faculty. The personalized attention and regular feedback to parents have really helped my son excel in his school exams.",
      ratingOnly: false,
      stars: 5,
    },
    {
      name: "Neha Gupta",
      date: "2025-09-18",
      text: "Great tutoring experience. The one-on-one attention made a huge difference in my child's confidence and problem-solving skills.",
      ratingOnly: false,
      stars: 5,
    },
  ];

  const visibleReviews = showAllReviews ? reviews : reviews.slice(0, 8);

  const faqs = [
    {
      q: "How can I enrol in Tuitioned's free demo class?",
      a: "Fill in the form below or use any “Book a free session” button. We'll contact you to schedule the class.",
    },
    {
      q: "Are there any additional fees after the demo?",
      a: "The demo is free. Pricing for regular classes is shared after you choose a plan.",
    },
    {
      q: "Does Tuitioned cover international curricula?",
      a: "Yes — US, UK (Cambridge/IGCSE), Indian (CBSE/ICSE), Canadian and Australian.",
    },
    {
      q: "How can I contact the support team?",
      a: "Reach us through the contact details in the footer or the chat widget on the site.",
    },
  ];

  // Calculate scroll animation values
  const introProgress = Math.min(heroScrollProgress / 0.45, 1);
  const introOpacity = Math.max(1 - introProgress * 1.6, 0);
  const introTranslateY = -introProgress * 90;
  const introScale = 1 - introProgress * 0.06;

  const previewProgress = Math.min(Math.max((heroScrollProgress - 0.12) / 0.72, 0), 1);
  const previewOpacity = Math.min(previewProgress * 2, 1);
  const previewScale = 0.88 + previewProgress * 0.12;
  const previewTranslateY = (1 - previewProgress) * 120;

  return (
    <>
      {/* Sticky Navbar with Animated Mega-Menu */}
      <Navbar />

      {/* Pinned Scroll Hero Section */}
      <div className="hero-scroll-wrapper" ref={heroRef} id="home">
        <div className="hero-sticky-frame">
          {/* Stage 1: Headline, Description, CTAs & Stats + Auto-Cycling Collage */}
          <div
            className="hero-intro-stage"
            style={{
              opacity: introOpacity,
              transform: `translateY(${introTranslateY}px) scale(${introScale})`,
              pointerEvents: heroScrollProgress > 0.4 ? "none" : "auto",
            }}
          >
            <div className="wrap hero-intro-wrap">
              <div className="hero-intro-copy">
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]"
                >
                  <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                    NEW
                  </span>
                  <span>K-12 online tutoring from India · 10+ Countries</span>
                  <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
                </motion.span>
                <motion.h1
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.06 }}
                >
                  Start learning with a{" "}
                  <span className="serif">live online tutor.</span>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.12 }}
                >
                  Tuitioned focuses on one-to-one live tutoring for Kindergarten
                  through Grade 12 — expert tutors, personalized plans and regular
                  live classes for students across the world.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.18 }}
                  className="cta"
                >
                  <Link
                    className="group inline-flex items-center gap-2 rounded-[10px] border-2 border-line bg-[#FF4422] px-5.5 py-3 text-[15px] font-semibold text-white shadow-[3px_3px_0_#16130f] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f]"
                    href="#demo"
                  >
                    <span>Book a free demo</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link className="btn lav" href="#how">
                    See how it works
                  </Link>
                </motion.div>
                <div className="stats">
                  <div>
                    <b>4.9/5</b>
                    <small>Parent rating</small>
                  </div>
                  <div>
                    <b>17,938+</b>
                    <small>Hours delivered</small>
                  </div>
                  <div>
                    <b>315+</b>
                    <small>Expert tutors</small>
                  </div>
                  <div>
                    <b>50+</b>
                    <small>Subjects</small>
                  </div>
                  <div>
                    <b>10</b>
                    <small>Countries served</small>
                  </div>
                </div>
              </div>

              <HeroSceneVisual />
            </div>
          </div>

          {/* Stage 2: Revealed Live Virtual Classroom Window (Clean, Minimal, Professional) */}
          <div
            className="hero-preview-stage"
            style={{
              opacity: previewOpacity,
              transform: `translateY(${previewTranslateY}px) scale(${previewScale})`,
              pointerEvents: heroScrollProgress < 0.2 ? "none" : "auto",
            }}
          >
            <div className="classroom-wrapper-box">
              {/* Classroom Window */}
              <div className="classroom-window">
                {/* Classroom Top Bar */}
                <div className="classroom-top-bar">
                  <div className="traffic-lights">
                    <span className="traffic-light red"></span>
                    <span className="traffic-light yellow"></span>
                    <span className="traffic-light green"></span>
                  </div>
                  <div className="classroom-session-info">
                    <span className="live-status-dot"></span>
                    <span className="session-title">Tuitioned Live 1-on-1</span>
                    <span className="session-divider">&bull;</span>
                    <span className="session-subject">Grade 9 Mathematics</span>
                  </div>
                  <div className="session-meta">
                    <span className="session-time">⏱ 24:18</span>
                    <span className="hd-tag">1080p HD</span>
                  </div>
                </div>

                {/* Classroom Body */}
                <div className="classroom-body">
                  {/* Left Column: Video Feeds */}
                  <div className="classroom-video-strip">
                    {/* Tutor Feed */}
                    <div className="stream-tile tutor-tile">
                      <img
                        src="/tutors/Dr-ALka-mishra.webp"
                        alt="Dr. Alka Mishra"
                        className="stream-avatar-img"
                      />
                      <div className="stream-overlay">
                        <div className="stream-user">
                          <b>Dr. Alka Mishra</b>
                          <span>Senior STEM Mentor &bull; PhD</span>
                        </div>
                        <div className="stream-mic-badge live" title="Speaking">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
                            <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                            <line x1="12" x2="12" y1="19" y2="22"/>
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Student Feed (Authentic Student Photo Crop) */}
                    <div className="stream-tile student-tile">
                      <div className="student-stream-bg"></div>
                      <div className="stream-overlay">
                        <div className="stream-user">
                          <b>Aarav S.</b>
                          <span>Grade 9 &bull; California</span>
                        </div>
                        <div className="stream-mic-badge" title="Microphone Active">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
                            <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                            <line x1="12" x2="12" y1="19" y2="22"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Clean Whiteboard */}
                  <div className="classroom-whiteboard">
                    {/* Whiteboard Top Toolbar */}
                    <div className="wb-tool-ribbon">
                      <div className="wb-tools">
                        <button type="button" className="wb-tool active" title="Pointer Tool">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="3 3 10.07 19.97 12.58 12.58 19.97 10.07 3 3"/>
                          </svg>
                        </button>
                        <button type="button" className="wb-tool" title="Pen Tool">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
                          </svg>
                        </button>
                        <button type="button" className="wb-tool" title="Highlighter">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m9 11-6 6v3h3l6-6"/>
                            <path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/>
                          </svg>
                        </button>
                        <button type="button" className="wb-tool" title="Shapes">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <rect width="18" height="18" x="3" y="3" rx="2"/>
                          </svg>
                        </button>
                        <button type="button" className="wb-tool" title="Text">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="4 7 4 4 20 4 20 7"/>
                            <line x1="9" x2="15" y1="20" y2="20"/>
                            <line x1="12" x2="12" y1="4" y2="20"/>
                          </svg>
                        </button>
                      </div>
                      <div className="wb-status-sync">
                        <span className="wb-sync-dot"></span>
                        <span>Interactive Whiteboard</span>
                      </div>
                    </div>

                    {/* Clean Collaborative Canvas Area */}
                    <div className="wb-canvas-area">
                      {/* Topic Pill */}
                      <div className="wb-topic-header">
                        <span className="wb-topic-pill">Pythagorean Theorem</span>
                        <span className="wb-grade-pill">Concept Mastery</span>
                      </div>

                      {/* Clean Minimal Math Visual: Right Triangle & Calculation */}
                      <div className="wb-interactive-stage">
                        <div className="wb-triangle-diagram">
                          <svg viewBox="0 0 190 140" className="triangle-svg">
                            {/* Grid/Axes subtle */}
                            <path d="M 30,115 L 160,115 L 30,25 Z" fill="rgba(217, 201, 255, 0.22)" stroke="#16130f" strokeWidth="2.2" strokeLinejoin="round" />
                            {/* Right Angle Box */}
                            <path d="M 30,97 L 48,97 L 48,115" fill="none" stroke="#16130f" strokeWidth="1.8" />
                            {/* Labels */}
                            <text x="14" y="75" fill="#16130f" fontSize="12" fontWeight="700" fontFamily="sans-serif">a = 3</text>
                            <text x="88" y="132" fill="#16130f" fontSize="12" fontWeight="700" fontFamily="sans-serif">b = 4</text>
                            <text x="105" y="62" fill="#1f4fff" fontSize="13" fontWeight="800" fontFamily="sans-serif">c = 5</text>
                          </svg>
                        </div>

                        <div className="wb-math-solution">
                          <div className="formula-box">
                            <div className="formula-line header-f">a² + b² = c²</div>
                            <div className="formula-line calc-f">3² + 4² = 9 + 16 = 25</div>
                            <div className="formula-line result-f">
                              <span>c = √25 = <b>5</b></span>
                              <span className="check-badge">Verified</span>
                            </div>
                          </div>

                          {/* Authentic Tutor Sticky Feedback Note */}
                          <div className="wb-sticky-note">
                            <div className="sticky-pin"></div>
                            <p>&ldquo;Spot on, Aarav! 3-4-5 is a fundamental triple. Let&apos;s apply this to the next coordinate problem.&rdquo;</p>
                            <span className="sticky-author">&mdash; Dr. Alka</span>
                          </div>
                        </div>
                      </div>

                      {/* Multiplayer Cursors (Authentic Collaborative Detail) */}
                      <div className="wb-live-cursor cursor-tutor" style={{ left: "38%", top: "35%" }}>
                        <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                          <path d="M0 0L5.5 13.5L8 8.8L13.5 7L0 0Z" fill="#7c3aed" stroke="#fff" strokeWidth="1.2"/>
                        </svg>
                        <span className="cursor-label">Dr. Alka</span>
                      </div>

                      <div className="wb-live-cursor cursor-student" style={{ left: "82%", top: "54%" }}>
                        <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                          <path d="M0 0L5.5 13.5L8 8.8L13.5 7L0 0Z" fill="#1f4fff" stroke="#fff" strokeWidth="1.2"/>
                        </svg>
                        <span className="cursor-label">Aarav</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Classroom Bottom Toolbar (Clean & Professional SVG controls) */}
                <div className="classroom-bottom-bar">
                  <div className="call-controls">
                    <button type="button" className="call-btn active" title="Microphone (On)">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
                        <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                        <line x1="12" x2="12" y1="19" y2="22"/>
                      </svg>
                    </button>
                    <button type="button" className="call-btn active" title="Camera (On)">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m22 8-6 4 6 4V8Z"/>
                        <rect width="14" height="12" x="2" y="6" rx="2" ry="2"/>
                      </svg>
                    </button>
                    <button type="button" className="call-btn" title="Share Screen">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <rect width="20" height="14" x="2" y="3" rx="2"/>
                        <line x1="8" x2="16" y1="21" y2="21"/>
                        <line x1="12" x2="12" y1="17" y2="21"/>
                      </svg>
                    </button>
                    <button type="button" className="call-btn" title="Whiteboard Mode">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
                      </svg>
                    </button>
                  </div>

                  <div className="classroom-cta-pill">
                    <span className="cta-hint-text">1-on-1 tutoring tailored to each student</span>
                    <Link href="#demo" className="btn sm">
                      Book Free Demo →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll Progress Hint Bar */}
          <div className="hero-scroll-indicator">
            <span className="scroll-arrow">↓</span>
            <span>
              {heroScrollProgress < 0.2
                ? "Scroll down to preview live classroom"
                : heroScrollProgress < 0.85
                  ? `Previewing Live Tutoring (${Math.round(heroScrollProgress * 100)}%)`
                  : "Keep scrolling to explore subjects"}
            </span>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${Math.round(heroScrollProgress * 100)}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Infinite Curriculum & Trust Marquee */}
      <CurriculumMarquee />

      {/* Subjects Section */}
      <section id="subjects" className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wider text-muted">
            K-12 Academic Subjects We Tutor
          </div>
          <h2 className="mb-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[48px]">
            What we <span className="font-serif italic font-normal">teach.</span>
          </h2>
          <p className="max-w-[600px] text-[17px] text-muted">
            Tuitioned tutors every subject from Kindergarten through Grade 12,
            with core focus on Math, Science and English.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col rounded-[18px] border-2 border-line bg-[#A3FF66]/35 p-6 shadow-[5px_5px_0_#16130f] transition-shadow hover:shadow-[8px_8px_0_#16130f]"
            >
              <div className="mb-4 flex h-[190px] w-full items-center justify-center overflow-hidden rounded-xl border-2 border-line bg-white p-3 shadow-[3px_3px_0_#16130f]">
                <img
                  src="/illustrations/mathematics-animate.svg"
                  alt="Mathematics Tutoring"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="my-1 flex items-center gap-2.5">
                <div className="grid h-9 w-9 place-items-center rounded-xl border-2 border-line bg-[#A3FF66] text-lg">∑</div>
                <h3 className="text-[21px] font-bold">Math</h3>
              </div>
              <p className="mt-2.5 mb-4 text-[15px] text-muted">
                Build strong number sense, problem-solving and exam confidence
                from early arithmetic to advanced topics.
              </p>
              <div className="mt-auto flex items-center justify-between pt-2">
                <Link
                  className="inline-flex items-center gap-1.5 rounded-[10px] border-2 border-line bg-[#FF4422] px-3.5 py-1.5 text-[13px] font-semibold text-white shadow-[3px_3px_0_#16130f]"
                  href="#demo"
                >
                  <span>Book a free session</span>
                </Link>
                <ArrowRight className="h-5 w-5 text-ink transition-transform duration-200 group-hover:translate-x-1.5" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col rounded-[18px] border-2 border-line bg-[#BAE6FD]/45 p-6 shadow-[5px_5px_0_#16130f] transition-shadow hover:shadow-[8px_8px_0_#16130f]"
            >
              <div className="mb-4 flex h-[190px] w-full items-center justify-center overflow-hidden rounded-xl border-2 border-line bg-white p-3 shadow-[3px_3px_0_#16130f]">
                <img
                  src="/illustrations/chemistry-lab-animate.svg"
                  alt="Science and Chemistry Tutoring"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="my-1 flex items-center gap-2.5">
                <div className="grid h-9 w-9 place-items-center rounded-xl border-2 border-line bg-[#BAE6FD] text-lg">⚗</div>
                <h3 className="text-[21px] font-bold">Science</h3>
              </div>
              <p className="mt-2.5 mb-4 text-[15px] text-muted">
                Physics, Chemistry and Biology taught through concepts,
                experiments and real-world examples.
              </p>
              <div className="mt-auto flex items-center justify-between pt-2">
                <Link
                  className="inline-flex items-center gap-1.5 rounded-[10px] border-2 border-line bg-[#FF4422] px-3.5 py-1.5 text-[13px] font-semibold text-white shadow-[3px_3px_0_#16130f]"
                  href="#demo"
                >
                  <span>Book a free session</span>
                </Link>
                <ArrowRight className="h-5 w-5 text-ink transition-transform duration-200 group-hover:translate-x-1.5" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.16 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col rounded-[18px] border-2 border-line bg-[#FBCFE8]/45 p-6 shadow-[5px_5px_0_#16130f] transition-shadow hover:shadow-[8px_8px_0_#16130f]"
            >
              <div className="mb-4 flex h-[190px] w-full items-center justify-center overflow-hidden rounded-xl border-2 border-line bg-white p-3 shadow-[3px_3px_0_#16130f]">
                <img
                  src="/illustrations/english-teacher-animate.svg"
                  alt="English Tutoring"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="my-1 flex items-center gap-2.5">
                <div className="grid h-9 w-9 place-items-center rounded-xl border-2 border-line bg-[#FBCFE8] text-lg">✎</div>
                <h3 className="text-[21px] font-bold">English</h3>
              </div>
              <p className="mt-2.5 mb-4 text-[15px] text-muted">
                Reading, writing, grammar and communication skills that grow
                with every grade.
              </p>
              <div className="mt-auto flex items-center justify-between pt-2">
                <Link
                  className="inline-flex items-center gap-1.5 rounded-[10px] border-2 border-line bg-[#FF4422] px-3.5 py-1.5 text-[13px] font-semibold text-white shadow-[3px_3px_0_#16130f]"
                  href="#demo"
                >
                  <span>Book a free session</span>
                </Link>
                <ArrowRight className="h-5 w-5 text-ink transition-transform duration-200 group-hover:translate-x-1.5" />
              </div>
            </motion.div>
          </div>

          <GradeRoleTabs />
        </div>
      </section>

      {/* Ribbon Marquee */}
      <div className="ribbon" aria-hidden="true">
        <div>
          <span>LIVE 1-ON-1 TUTORS</span>
          <span>K-12</span>
          <span>50+ SUBJECTS</span>
          <span>10+ COUNTRIES</span>
          <span>FREE DEMO CLASS</span>
          <span>TUTORS FROM INDIA</span>
          <span>LIVE 1-ON-1 TUTORS</span>
          <span>K-12</span>
          <span>50+ SUBJECTS</span>
          <span>10+ COUNTRIES</span>
          <span>FREE DEMO CLASS</span>
          <span>TUTORS FROM INDIA</span>
        </div>
      </div>

      {/* International Curricula Carousel (Student-ID Card Style) */}
      <CountryCarousel />

      {/* How it Works Section (4-Column Pastel Feature Grid with Hover Arrows) */}
      <section id="how" className="border-y-2 border-line bg-white py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wider text-muted">
            How Tuitioned&apos;s Live Online Tutoring Works
          </div>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="mb-0 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[48px]">
              Four steps to your first{" "}
              <span className="font-serif italic font-normal">live class.</span>
            </h2>
            <Link
              href="#demo"
              className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-line bg-dark px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0_#16130f] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f]"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Step 1 - Lime */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col rounded-[18px] border-2 border-line bg-[#A3FF66]/45 p-6 shadow-[5px_5px_0_#16130f] transition-shadow hover:shadow-[8px_8px_0_#16130f]"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="grid h-9 w-9 place-items-center rounded-full border-2 border-line bg-[#A3FF66] text-base font-bold shadow-[2px_2px_0_#16130f]">1</div>
                <span className="rounded-full border-[1.5px] border-line bg-white px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">Step 01</span>
              </div>
              <div className="mb-3.5 flex h-40 w-full items-center justify-center overflow-hidden rounded-xl border-2 border-line bg-white p-2.5 shadow-[2px_2px_0_#16130f]">
                <img
                  src="/illustrations/kids-studying-from-home-animate.svg"
                  alt="Book a free session"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-1 mb-2 text-lg font-bold">Book a free session</h3>
              <p className="mb-4 text-sm text-muted">
                Pick a time for a free demo class that suits your family.
              </p>
              <div className="mt-auto flex justify-end">
                <ArrowRight className="h-5 w-5 text-ink transition-transform duration-200 group-hover:translate-x-1.5" />
              </div>
            </motion.div>

            {/* Step 2 - Pink */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: 0.06 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col rounded-[18px] border-2 border-line bg-[#FBCFE8]/55 p-6 shadow-[5px_5px_0_#16130f] transition-shadow hover:shadow-[8px_8px_0_#16130f]"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="grid h-9 w-9 place-items-center rounded-full border-2 border-line bg-[#FBCFE8] text-base font-bold shadow-[2px_2px_0_#16130f]">2</div>
                <span className="rounded-full border-[1.5px] border-line bg-white px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">Step 02</span>
              </div>
              <div className="mb-3.5 flex h-40 w-full items-center justify-center overflow-hidden rounded-xl border-2 border-line bg-white p-2.5 shadow-[2px_2px_0_#16130f]">
                <img
                  src="/illustrations/meet-tutor.svg"
                  alt="Meet the tutor"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-1 mb-2 text-lg font-bold">Meet the tutor</h3>
              <p className="mb-4 text-sm text-muted">
                Try a class and see how the tutor teaches and connects with your
                child.
              </p>
              <div className="mt-auto flex justify-end">
                <ArrowRight className="h-5 w-5 text-ink transition-transform duration-200 group-hover:translate-x-1.5" />
              </div>
            </motion.div>

            {/* Step 3 - Sky Blue */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: 0.12 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col rounded-[18px] border-2 border-line bg-[#BAE6FD]/55 p-6 shadow-[5px_5px_0_#16130f] transition-shadow hover:shadow-[8px_8px_0_#16130f]"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="grid h-9 w-9 place-items-center rounded-full border-2 border-line bg-[#BAE6FD] text-base font-bold shadow-[2px_2px_0_#16130f]">3</div>
                <span className="rounded-full border-[1.5px] border-line bg-white px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">Step 03</span>
              </div>
              <div className="mb-3.5 flex h-40 w-full items-center justify-center overflow-hidden rounded-xl border-2 border-line bg-white p-2.5 shadow-[2px_2px_0_#16130f]">
                <img
                  src="/illustrations/perso-learning.svg"
                  alt="Personalized learning plan"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-1 mb-2 text-lg font-bold">Personalized learning plan</h3>
              <p className="mb-4 text-sm text-muted">
                Get a plan built around your child&apos;s goals, grade and
                curriculum.
              </p>
              <div className="mt-auto flex justify-end">
                <ArrowRight className="h-5 w-5 text-ink transition-transform duration-200 group-hover:translate-x-1.5" />
              </div>
            </motion.div>

            {/* Step 4 - Yellow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: 0.18 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col rounded-[18px] border-2 border-line bg-[#FEF08A]/65 p-6 shadow-[5px_5px_0_#16130f] transition-shadow hover:shadow-[8px_8px_0_#16130f]"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="grid h-9 w-9 place-items-center rounded-full border-2 border-line bg-[#FEF08A] text-base font-bold shadow-[2px_2px_0_#16130f]">4</div>
                <span className="rounded-full border-[1.5px] border-line bg-white px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">Step 04</span>
              </div>
              <div className="mb-3.5 flex h-40 w-full items-center justify-center overflow-hidden rounded-xl border-2 border-line bg-white p-2.5 shadow-[2px_2px_0_#16130f]">
                <img
                  src="/illustrations/daily-class.svg"
                  alt="Regular live classes"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-1 mb-2 text-lg font-bold">Regular live classes</h3>
              <p className="mb-4 text-sm text-muted">
                Learn on a steady schedule, with progress shared with parents.
              </p>
              <div className="mt-auto flex justify-end">
                <ArrowRight className="h-5 w-5 text-ink transition-transform duration-200 group-hover:translate-x-1.5" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tutors Section */}
      <section id="tutors" className="py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-2.5 text-[13px] font-semibold text-muted">
            Learn from the best tutors from India
          </div>
          <h2 className="mb-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[48px]">
            Meet our <span className="font-serif italic font-normal">tutors.</span>
          </h2>
          <p className="max-w-[600px] text-[17px] text-muted">
            Our tutors are experienced educators trained in interactive,
            student-first teaching.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="overflow-hidden rounded-[18px] border-2 border-line bg-white shadow-[5px_5px_0_#16130f] transition hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#16130f]">
              <div className="relative flex h-[240px] items-center justify-center overflow-hidden border-b-2 border-line bg-lav2">
                <img
                  src="/tutors/amrit-tutor.webp"
                  alt="Amrit - Math & Science Tutor"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="px-5 py-4.5">
                <h3 className="mb-1 text-xl font-bold">Amrit</h3>
                <small className="text-sm font-medium text-muted">Math &amp; Science tutor</small>
              </div>
            </div>
            <div className="overflow-hidden rounded-[18px] border-2 border-line bg-white shadow-[5px_5px_0_#16130f] transition hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#16130f]">
              <div className="relative flex h-[240px] items-center justify-center overflow-hidden border-b-2 border-line bg-lav2">
                <img
                  src="/tutors/Dr-ALka-mishra.webp"
                  alt="Dr. Alka Mishra - English Tutor"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="px-5 py-4.5">
                <h3 className="mb-1 text-xl font-bold">Dr. Alka Mishra</h3>
                <small className="text-sm font-medium text-muted">English tutor</small>
              </div>
            </div>
            <div className="overflow-hidden rounded-[18px] border-2 border-line bg-white shadow-[5px_5px_0_#16130f] transition hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#16130f]">
              <div className="relative flex h-[240px] items-center justify-center overflow-hidden border-b-2 border-line bg-lav2">
                <img
                  src="/tutors/Rakshit-tutor.webp"
                  alt="Rakshit - Math Tutor"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="px-5 py-4.5">
                <h3 className="mb-1 text-xl font-bold">Rakshit</h3>
                <small className="text-sm font-medium text-muted">Math tutor</small>
              </div>
            </div>
          </div>
          <p className="mt-7">
            <Link
              className="inline-block rounded-[10px] border-2 border-line bg-blue px-5.5 py-3 text-[15px] font-semibold text-white shadow-[3px_3px_0_#16130f] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f]"
              href="#demo"
            >
              Book a free session
            </Link>
          </p>
        </div>
      </section>

      {/* Student Showcase Carousel (Alternating Up/Down Entrance + Pinned Ride) */}
      <StudentCarousel />

      {/* Enrichment Programs */}
      <section id="enrichment" className="border-y-2 border-line bg-lav2 py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <h2 className="mb-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[48px]">
            Enrichment <span className="font-serif italic font-normal">programs.</span>
          </h2>
          <p className="max-w-[600px] text-[17px] text-muted">
            Beyond school subjects, Tuitioned offers programs that build skills
            for life.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {/* Coding - Lime */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col rounded-[18px] border-2 border-line bg-white p-5 shadow-[5px_5px_0_#16130f] transition-shadow hover:shadow-[8px_8px_0_#16130f]"
            >
              <div className="mb-3.5 flex h-[140px] w-full items-center justify-center overflow-hidden rounded-xl border-2 border-line bg-[#A3FF66]/45 p-2.5 shadow-[2px_2px_0_#16130f]">
                <img
                  src="/enrichment/coding.svg"
                  alt="Coding for Kids"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-1 mb-1.5 text-[19px] font-bold">Coding</h3>
              <p className="mb-4 text-sm text-muted">Logic and programming for young minds.</p>
              <Link href="/online-coding-tutors" className="mt-auto inline-flex items-center gap-1 text-xs font-bold text-[#FF4422]">
                <span>Learn More</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>

            {/* Languages - Sky */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: 0.05 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col rounded-[18px] border-2 border-line bg-white p-5 shadow-[5px_5px_0_#16130f] transition-shadow hover:shadow-[8px_8px_0_#16130f]"
            >
              <div className="mb-3.5 flex h-[140px] w-full items-center justify-center overflow-hidden rounded-xl border-2 border-line bg-[#BAE6FD]/55 p-2.5 shadow-[2px_2px_0_#16130f]">
                <img
                  src="/enrichment/learning-languages.svg"
                  alt="Language Learning"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-1 mb-1.5 text-[19px] font-bold">Languages</h3>
              <p className="mb-4 text-sm text-muted">Learn a new language live with expert instructors.</p>
              <a href="#demo" className="mt-auto inline-flex items-center gap-1 text-xs font-bold text-[#FF4422]">
                <span>Learn More</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>

            {/* Music - Yellow */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: 0.1 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col rounded-[18px] border-2 border-line bg-white p-5 shadow-[5px_5px_0_#16130f] transition-shadow hover:shadow-[8px_8px_0_#16130f]"
            >
              <div className="mb-3.5 flex h-[140px] w-full items-center justify-center overflow-hidden rounded-xl border-2 border-line bg-[#FEF08A]/65 p-2.5 shadow-[2px_2px_0_#16130f]">
                <img
                  src="/enrichment/music.svg"
                  alt="Music Theory & Instruments"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-1 mb-1.5 text-[19px] font-bold">Music</h3>
              <p className="mb-4 text-sm text-muted">Instruments, vocal training and music theory.</p>
              <Link href="/musical-instrument-courses" className="mt-auto inline-flex items-center gap-1 text-xs font-bold text-[#FF4422]">
                <span>Learn More</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>

            {/* Art & creative writing - Pink */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: 0.15 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col rounded-[18px] border-2 border-line bg-white p-5 shadow-[5px_5px_0_#16130f] transition-shadow hover:shadow-[8px_8px_0_#16130f]"
            >
              <div className="mb-3.5 flex h-[140px] w-full items-center justify-center overflow-hidden rounded-xl border-2 border-line bg-[#FBCFE8]/65 p-2.5 shadow-[2px_2px_0_#16130f]">
                <img
                  src="/enrichment/art.svg"
                  alt="Art & Creative Writing"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-1 mb-1.5 text-[19px] font-bold">Art &amp; creative writing</h3>
              <p className="mb-4 text-sm text-muted">Express ideas, drawing and storytelling with confidence.</p>
              <Link href="/art-and-craft-courses" className="mt-auto inline-flex items-center gap-1 text-xs font-bold text-[#FF4422]">
                <span>Learn More</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>

            {/* Chess - Mint */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: 0.2 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col rounded-[18px] border-2 border-line bg-white p-5 shadow-[5px_5px_0_#16130f] transition-shadow hover:shadow-[8px_8px_0_#16130f]"
            >
              <div className="mb-3.5 flex h-[140px] w-full items-center justify-center overflow-hidden rounded-xl border-2 border-line bg-[#a7f3d0]/60 p-2.5 shadow-[2px_2px_0_#16130f]">
                <img
                  src="/enrichment/chess.svg"
                  alt="Chess Strategy"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-1 mb-1.5 text-[19px] font-bold">Chess</h3>
              <p className="mb-4 text-sm text-muted">Critical thinking, tactical strategy and focus.</p>
              <Link href="/learn-chess" className="mt-auto inline-flex items-center gap-1 text-xs font-bold text-[#FF4422]">
                <span>Learn More</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why parents choose Tuitioned (Interactive Accordion + Multiplayer Cursor Canvas) */}
      <InteractiveLearningCanvas />

      {/* Testimonials / Reviews */}
      <section
        id="reviews"
        style={{ background: "#fff", borderBlock: "2px solid var(--line)" }}
      >
        <div className="wrap">
          <div className="eyebrow center">Verified Student &amp; Parent Feedback</div>
          <h2 className="center">
            What Parents and Students <span className="serif">Say.</span>
          </h2>
          <p className="lead center" style={{ marginBottom: "34px" }}>
            Real reviews from families experiencing one-on-one live learning with Tuitioned.
          </p>

          {/* Trust Bar */}
          <div className="reviews-trust-bar">
            <div className="trust-badge">
              <span className="stars">★★★★★</span>
              <span>
                <b>4.9 / 5.0</b> based on genuine Google Reviews
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
              <span className="trustindex-tag">
                <span style={{ color: "#16a34a", fontSize: "14px", fontWeight: "bold" }}>✓</span> Verified by Trustindex
              </span>
              <a
                className="btn sm"
                href="https://www.google.com/search?client=ms-android-oneplus-rvo3&sca_esv=e2485b36b985eeef&sxsrf=AHTn8zr6AJiaeBaFymCeJrgA0wTCnPzBvQ:1743438937011&q=tuitioned+reviews&uds=ABqPDvzfgzKyzVNpwfX4tV-zYjhJu_Na1GavQLu-hNUqFeQU5quApz_5c9d89sJUpg-enMCro95nC8kzXRDUlcjAbOTj2h2H96Qzf9lsYCzhgqJzIPAtKYh3PT5TKeJADm_yPrw-naKKMuiTuAv9VmRPTHUt3ApjMnfF7RetHHeFs6DeDe72E4ctzmQiyFEygOmJ_dXFj3dZU9dLF0aNP0FCcPfF0Ev6doqVJcW_d57T88fl-sVZqKcpoqo9m2HASGx7X_y1jIrusU4Q3m7vWqtnSB1G93e9aIS2Z5voI9u4n6dQeTSPrLyC3D3zavXchTOka_Hnzg2hJi5bVjnRZ_YzN8S1QFhfDKcytdRxsjg27r8wXgvTM8MeDKDJe6J_3iH8fDtmGXk4&si=APYL9bs7Hg2KMLB-4tSoTdxuOx8BdRvHbByC_AuVpNyh0x2KzehpdM_chDpuGNz__cRSvPzRm_B9mmbLWxWPhliRnwTs_krrOnFbKTJuMheQvR82ZFSr02RQEy38GUh2H5G9ii2KkLbW&sa=X&sqi=2&ved=2ahUKEwitx5yU4LSMAxUvZ_UHHc8NGmUQk8gLegQIGBAB&ictx=1#ebo=1%20"
                target="_blank"
                rel="noopener noreferrer"
              >
                Read All Reviews ↗
              </a>
            </div>
          </div>

          {/* Asymmetric Bento Stats + Reviews Grid */}
          <div className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-2xl border-2 border-line bg-[#A3FF66] p-5 shadow-[4px_4px_0_#16130f]"
            >
              <div className="text-3xl font-extrabold">17,938+</div>
              <div className="mt-1 text-xs font-bold uppercase tracking-wider text-ink/80">
                Live hours taught
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.06 }}
              className="rounded-2xl border-2 border-line bg-[#BAE6FD] p-5 shadow-[4px_4px_0_#16130f]"
            >
              <div className="text-3xl font-extrabold">315+</div>
              <div className="mt-1 text-xs font-bold uppercase tracking-wider text-ink/80">
                B.Ed &amp; M.Ed Tutors
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.12 }}
              className="rounded-2xl border-2 border-line bg-[#FEF08A] p-5 shadow-[4px_4px_0_#16130f]"
            >
              <div className="text-3xl font-extrabold">4.9 / 5.0</div>
              <div className="mt-1 text-xs font-bold uppercase tracking-wider text-ink/80">
                Verified parent rating
              </div>
            </motion.div>
          </div>

          <div className="grid g3">
            {visibleReviews.map((review, index) => {
              const isLong = review.text.length > 130;
              const isExpanded = expandedReviews.includes(index);
              const displayText =
                isLong && !isExpanded
                  ? review.text.slice(0, 120) + "..."
                  : review.text;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: (index % 4) * 0.05 }}
                  className={`card card-review ${index % 2 === 1 ? "lv" : ""}`}
                >
                  <div>
                    <div className="review-header">
                      <span className="review-stars">★★★★★</span>
                      <span className="review-date">{review.date}</span>
                    </div>
                    <p
                      className={`review-body ${review.ratingOnly ? "rating-only" : ""
                        }`}
                    >
                      {review.ratingOnly ? (
                        <>⭐ {review.text}</>
                      ) : (
                        <>
                          “{displayText}”
                          {isLong && (
                            <button
                              type="button"
                              className="read-more-btn"
                              onClick={() => toggleExpandedReview(index)}
                            >
                              {isExpanded ? "Read less" : "Read more"}
                            </button>
                          )}
                        </>
                      )}
                    </p>
                  </div>

                  <div className="review-author">
                    <div className="author-avatar">{review.name.charAt(0)}</div>
                    <div>
                      <div className="author-name">
                        <span>{review.name}</span>
                        <span className="verified-icon" title="Verified Customer">
                          ✓
                        </span>
                      </div>
                      <small style={{ color: "var(--muted)", fontSize: "11.5px" }}>
                        Verified Google Review
                      </small>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "14px",
              marginTop: "36px",
              flexWrap: "wrap",
            }}
          >
            <button
              className="btn lav"
              type="button"
              onClick={() => setShowAllReviews(!showAllReviews)}
            >
              {showAllReviews ? "Show less" : "Load more reviews"}
            </button>
            <a
              className="btn"
              href="https://www.google.com/search?client=ms-android-oneplus-rvo3&sca_esv=e2485b36b985eeef&sxsrf=AHTn8zr6AJiaeBaFymCeJrgA0wTCnPzBvQ:1743438937011&q=tuitioned+reviews&uds=ABqPDvzfgzKyzVNpwfX4tV-zYjhJu_Na1GavQLu-hNUqFeQU5quApz_5c9d89sJUpg-enMCro95nC8kzXRDUlcjAbOTj2h2H96Qzf9lsYCzhgqJzIPAtKYh3PT5TKeJADm_yPrw-naKKMuiTuAv9VmRPTHUt3ApjMnfF7RetHHeFs6DeDe72E4ctzmQiyFEygOmJ_dXFj3dZU9dLF0aNP0FCcPfF0Ev6doqVJcW_d57T88fl-sVZqKcpoqo9m2HASGx7X_y1jIrusU4Q3m7vWqtnSB1G93e9aIS2Z5voI9u4n6dQeTSPrLyC3D3zavXchTOka_Hnzg2hJi5bVjnRZ_YzN8S1QFhfDKcytdRxsjg27r8wXgvTM8MeDKDJe6J_3iH8fDtmGXk4&si=APYL9bs7Hg2KMLB-4tSoTdxuOx8BdRvHbByC_AuVpNyh0x2KzehpdM_chDpuGNz__cRSvPzRm_B9mmbLWxWPhliRnwTs_krrOnFbKTJuMheQvR82ZFSr02RQEy38GUh2H5G9ii2KkLbW&sa=X&sqi=2&ved=2ahUKEwitx5yU4LSMAxUvZ_UHHc8NGmUQk8gLegQIGBAB&ictx=1#ebo=1%20"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read All Reviews on Google ↗
            </a>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits">
        <div className="wrap center">
          <div className="eyebrow">Comprehensive Educational Advantage</div>
          <h2>
            Benefits of Online Tutoring Services{" "}
            <span className="serif">from India.</span>
          </h2>

          {/* Pixelated Mint-Green Trust & Security / Quality Framed Card */}
          <TrustGridFrame />

          {/* 4 Core Pillars */}
          <div className="benefits-grid" style={{ textAlign: "left" }}>
            {/* Pillar 1 */}
            <div className="card card-benefit lv">
              <div className="benefit-header">
                <div className="ico" style={{ width: "40px", height: "40px", fontSize: "20px" }}>🕒</div>
                <span className="benefit-num">Pillar 01</span>
              </div>
              <h3>1. Flexibility and Convenience</h3>
              <p>
                The flexibility of online tutoring services is one of its main
                benefits. Students can take classes from their comfort at any
                time based on their convenience. It is simpler to manage
                academics and other responsibilities when you have this
                flexibility. Additionally, students may study from the comfort of
                their homes via online tutoring service, which saves time and
                lowers stress by eliminating the need for travel.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="card card-benefit">
              <div className="benefit-header">
                <div className="ico" style={{ width: "40px", height: "40px", fontSize: "20px" }}>🌍</div>
                <span className="benefit-num">Pillar 02</span>
              </div>
              <h3>2. Access to a Wide Range of Expert Tutors</h3>
              <p>
                Students can access a worldwide pool of online teachers through
                online tuition. Students can find subject-matter experts due to
                this access. This is relevant whether you&apos;re seeking guidance
                with challenging arithmetic, picking up a new language, or
                getting ready for exams.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="card card-benefit">
              <div className="benefit-header">
                <div className="ico" style={{ width: "40px", height: "40px", fontSize: "20px" }}>🎯</div>
                <span className="benefit-num">Pillar 03</span>
              </div>
              <h3>3. Personalized Learning Experience</h3>
              <p>
                A unique advantage of online tutoring platforms is their ability
                to provide individualized, one-on-one teaching. Tutors can
                modify their course plans and materials to fit each student&apos;s
                unique learning style and speed. This customized strategy builds
                on strengths while addressing specific weaknesses. Students also
                get tailored coaching with rapid feedback.
              </p>
            </div>

            {/* Pillar 4 */}
            <div className="card card-benefit lv">
              <div className="benefit-header">
                <div className="ico" style={{ width: "40px", height: "40px", fontSize: "20px" }}>💰</div>
                <span className="benefit-num">Pillar 04</span>
              </div>
              <h3>4. Cost-Effectiveness</h3>
              <p>
                Compared to traditional in-person tutoring, online tutoring
                prices can be more affordable. Online tutoring services can
                provide affordable rates as they eliminate the requirement for a
                physical classroom and the expense of commuting. Furthermore, a
                multitude of platforms offer free materials, trial sessions, and
                flexible payment alternatives, rendering high-quality education
                accessible to a wider spectrum of learners.
              </p>
            </div>
          </div>

          {/* Why Choose Tuitioned Spotlight Card */}
          {/* <div className="benefits-spotlight">
            <span className="tag" style={{ color: "var(--ink)", marginBottom: "16px" }}>
              India&apos;s Premier Tutoring Platform
            </span>
            <h3>
              Why Choose Tuitioned for the Best Online Tutoring Services in India?
            </h3>
            <p style={{ color: "#d1d5db", fontSize: "15px", lineHeight: "1.65", maxWidth: "900px" }}>
              Tuitioned stands out as an excellent option for online tuition
              because it has expert tutors from STEM institutes with a
              tailored, student-centered approach. Whether you need assistance
              with academic topics, preparation for standardized tests, or
              specialized learning, Tuitioned provides online tuition classes
              aimed at meeting different needs. The platform links students with
              very skilled and knowledgeable teachers who are dedicated to
              assisting each student to build a solid academic foundation
              through online classes.
            </p>

            <div className="benefits-spotlight-pods">
              <div className="spotlight-pod">
                <h4>Convenience of Home Study</h4>
                <p>
                  Study from home with the freedom to schedule classes at times
                  that suit your schedule, saving the trouble and cost of daily commuting.
                </p>
              </div>
              <div className="spotlight-pod">
                <h4>Interactive &amp; Engaging</h4>
                <p>
                  Active participation emphasized through real-time whiteboards,
                  two-way discussions, and engaging teaching approaches.
                </p>
              </div>
              <div className="spotlight-pod">
                <h4>Affordable &amp; Trustworthy</h4>
                <p>
                  Accessible pricing choices that put student success first &mdash;
                  reputable, trustworthy, and proven across 10+ countries.
                </p>
              </div>
            </div>

            <div className="spotlight-cta-row">
              <div>
                <b style={{ color: "#fff", fontSize: "16px", display: "block" }}>
                  Ready to experience the Tuitioned advantage?
                </b>
                <small style={{ color: "#9ca3af" }}>
                  Online tutoring has become a very effective tool. Enroll now in
                  a 1-on-1 tutoring session!
                </small>
              </div>
              <Link className="btn" href="#demo" style={{ whiteSpace: "nowrap" }}>
                Enroll now in 1-on-1 Session
              </Link>
            </div>
          </div> */}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="pt-0 pb-20">
        <div className="mx-auto w-full max-w-[1120px] px-5 text-center">
          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[48px]">
            A few answers before you <span className="font-serif italic font-normal">book.</span>
          </h2>
          <div className="mx-auto mt-9 max-w-[760px] space-y-3 text-left">
            {faqs.map((faq, index) => {
              const isOpen = openFaqs.includes(index);
              return (
                <div key={index} className="overflow-hidden rounded-[14px] border-2 border-line bg-white shadow-[3px_3px_0_#16130f] transition">
                  <button
                    onClick={() => toggleFaq(index)}
                    type="button"
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-3.5 px-5 py-4 text-left text-base font-semibold text-ink"
                  >
                    <span>{faq.q}</span>
                    <i
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-line text-base not-italic leading-none transition ${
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
                        <div className="px-5 pb-4.5 text-[15px] text-muted">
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

      {/* Collaborative Document Closing CTA */}
      <ClosingDocCTA />

      {/* Dark Multi-Column Footer */}
      <footer className="bg-[#111111] pb-10 text-sm text-[#aeb8b1]">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="grid grid-cols-1 gap-8 border-t border-[#2a332e] py-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h4 className="mb-3 font-bold text-white">Tuitioned</h4>
              <p className="leading-relaxed">
                Live one-to-one online tutoring for K-12 students, taught by
                expert tutors from India.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Subjects</h4>
              <ul className="space-y-2">
                <li>Math</li>
                <li>Science</li>
                <li>English</li>
                <li>Coding &amp; Enrichment</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Curricula</h4>
              <ul className="space-y-2">
                <li>US Common Core &amp; AP</li>
                <li>UK Cambridge &amp; IGCSE</li>
                <li>Indian CBSE &amp; ICSE</li>
                <li>Canadian OSSD</li>
                <li>
                  <Link
                    href="/online-tutors-from-india-to-australia"
                    className="underline hover:text-white"
                  >
                    Australian Curriculum
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-math-tutors-from-india-to-uae"
                    className="underline hover:text-white"
                  >
                    UAE Math Tutoring
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Company</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/tutors" className="hover:text-white">
                    Tutors
                  </Link>
                </li>
                <li>
                  <Link href="/reviews" className="hover:text-white">
                    Reviews
                  </Link>
                </li>
                <li><a href="#faq" className="hover:text-white">FAQ</a></li>
                <li><a href="#demo" className="hover:text-white">Book Free Demo</a></li>
                <li>
                  <Link href="/online-coding-tutors" className="hover:text-white">
                    Coding Courses
                  </Link>
                </li>
                <li>
                  <Link href="/online-language-tutors" className="hover:text-white">
                    Language Courses
                  </Link>
                </li>
                <li>
                  <Link href="/art-and-craft-courses" className="hover:text-white">
                    Art &amp; Crafts Courses
                  </Link>
                </li>
                <li>
                  <Link href="/learn-chess" className="hover:text-white">
                    Chess Coaching
                  </Link>
                </li>
                <li>
                  <Link href="/learn-drums" className="hover:text-white">
                    Drums Course
                  </Link>
                </li>
                <li>
                  <Link href="/learn-flute" className="hover:text-white">
                    Flute Course
                  </Link>
                </li>
                <li>
                  <Link href="/learn-guitar" className="hover:text-white">
                    Guitar Course
                  </Link>
                </li>
                <li>
                  <Link href="/learn-keyboard" className="hover:text-white">
                    Keyboard Course
                  </Link>
                </li>
                <li>
                  <Link href="/learn-violin" className="hover:text-white">
                    Violin Course
                  </Link>
                </li>
                <li>
                  <Link href="/online-summer-camp" className="hover:text-white">
                    Online Summer Camps
                  </Link>
                </li>
                <li>
                  <Link href="/review-board" className="hover:text-white">
                    Academic Review Board
                  </Link>
                </li>
                <li>
                  <Link href="/contact-us" className="hover:text-white">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/complaint-redressal" className="hover:text-white">
                    Complaint Redressal
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-white">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-white">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/ccpa" className="hover:text-white">
                    CCPA Privacy
                  </Link>
                </li>
                <li>
                  <Link href="/dmca" className="hover:text-white">
                    DMCA Policy
                  </Link>
                </li>
                <li>
                  <Link href="/gdpr" className="hover:text-white">
                    GDPR Notice
                  </Link>
                </li>
                <li>
                  <Link href="/ccpa" className="hover:text-white">
                    CCPA Privacy
                  </Link>
                </li>
                <li>
                  <Link href="/dmca" className="hover:text-white">
                    DMCA Policy
                  </Link>
                </li>
                <li>
                  <Link href="/gdpr" className="hover:text-white">
                    GDPR Notice
                  </Link>
                </li>
                <li>
                  <Link href="/refund" className="hover:text-white">
                    Refund Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-4 border-t border-[#2a332e] pt-6 sm:flex-row sm:items-end">
            <div className="text-[clamp(38px,8vw,88px)] font-bold leading-none tracking-[-0.04em] text-white">
              Tuition<span className="font-serif italic font-normal text-[#FF4422]">ed.</span>
            </div>
            <div className="text-xs text-[#8f9a93]">
              © 2026 Tuitioned. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Live K12 Online Tutoring Services | Book Private Tutors For Kids",
            headline: "Start learning with a live online tutor.",
            description:
              "Our online tutoring services provide live lessons for K12 grades. Tuitioned's expert Indian tutors teach math, science, english, language and other subjects at affordable cost to USA and other countries.",
            url: "https://tuition-ed.com/",
            inLanguage: "en-US",
            isPartOf: {
              "@type": "WebSite",
              name: "Tuitioned",
              url: "https://tuition-ed.com/",
            },
            about: {
              "@type": "EducationalOrganization",
              name: "Tuitioned",
              url: "https://tuition-ed.com/",
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://tuition-ed.com/",
              },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.a,
              },
            })),
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: "Tuitioned Interactive 1-on-1 Live Online Classroom",
            description:
              "Live, interactive one-to-one K-12 online tutoring lessons with whiteboard collaboration and personalized plans from Tuitioned.",
            thumbnailUrl: "https://tuition-ed.com/online-tutoring.png",
            uploadDate: "2024-03-05T00:00:00+00:00",
            publisher: {
              "@type": "EducationalOrganization",
              name: "Tuitioned",
              url: "https://tuition-ed.com/",
            },
          }),
        }}
      />
    </>
  );
}
