"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  GraduationCap,
  Languages,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import Navbar from "@/components/Navbar";

export interface TutorDetailData {
  slug: string;
  name: string;
  role: string;
  initials: string;
  photo?: string;
  bio: string;
  subjects: string[];
  experience: string;
  education: string;
  speaks: string[];
  specialization: string[];
  trialHref: string;
  rating?: string;
  reviewCountLabel?: string;
}

const REVIEWS = [
  {
    name: "Madhusudan Yadav",
    date: "2026-02-18",
    text: "This user only left a rating.",
    isRatingOnly: true,
    bg: "bg-white",
  },
  {
    name: "Deepak",
    date: "2025-12-23",
    text: "Excellent",
    isRatingOnly: false,
    bg: "bg-[#A3FF66]/30",
  },
  {
    name: "Abhishek Kesarwani",
    date: "2025-12-23",
    text: "Outstanding platform...Very innovative...Full marks to the team Tuitioned 😀",
    isRatingOnly: false,
    bg: "bg-[#BAE6FD]/35",
  },
  {
    name: "Sam Ninan",
    date: "2025-12-22",
    text: "Great place to learn with an experienced, committed and dedicated tutor.",
    isRatingOnly: false,
    bg: "bg-[#FEF08A]/50",
  },
  {
    name: "Aryan Sharan",
    date: "2025-12-22",
    text: "This user only left a rating.",
    isRatingOnly: true,
    bg: "bg-white",
  },
  {
    name: "Amar Chaudhary",
    date: "2025-11-25",
    text: "Experience teachers, amazing experience.",
    isRatingOnly: false,
    bg: "bg-[#FBCFE8]/40",
  },
  {
    name: "Himanshu Vashistha",
    date: "2025-11-24",
    text: "Superb place led by superb people.. It's fun to see how consistently they deliver strong results for their students.. Enrolling your child at TuitionEd will definitely be a cool decision you make today..",
    isRatingOnly: false,
    bg: "bg-[#a7f3d0]/40",
  },
  {
    name: "Abhishek Kumar",
    date: "2025-10-02",
    text: "Awesome team. Really loved their services and professionalism.",
    isRatingOnly: false,
    bg: "bg-lav2",
  },
  {
    name: "Harsh Prakash",
    date: "2025-05-01",
    text: "Highly recommended",
    isRatingOnly: false,
    bg: "bg-[#FEF08A]/50",
  },
  {
    name: "Pooja Sharma",
    date: "2026-01-14",
    text: "Extremely patient, explains every concept clearly, and keeps every 1-on-1 lesson interactive and confidence-building.",
    isRatingOnly: false,
    bg: "bg-white",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function TutorDetailPageClient({
  tutor,
}: {
  tutor: TutorDetailData;
}) {
  const [showAllReviews, setShowAllReviews] = useState(false);
  const visibleReviews = showAllReviews ? REVIEWS : REVIEWS.slice(0, 6);

  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
      <Navbar />

      {/* Profile Hero Header */}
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
            <Link href="/tutors" className="underline hover:text-white">
              Our Tutors
            </Link>
            <span>»</span>
            <span className="text-[#FEF08A]">{tutor.name}</span>
          </nav>

          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Left Identity & Bio */}
            <div className="lg:col-span-7">
              <div className="mb-5 flex flex-wrap items-center gap-4">
                {tutor.photo ? (
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-line bg-white shadow-[4px_4px_0_#FEF08A]">
                    <img
                      src={tutor.photo}
                      alt={tutor.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="grid h-24 w-24 shrink-0 place-items-center rounded-2xl border-2 border-line bg-lav text-3xl font-extrabold text-ink shadow-[4px_4px_0_#FEF08A]">
                    {tutor.initials}
                  </div>
                )}

                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-line bg-[#A3FF66] px-3 py-0.5 text-xs font-extrabold text-ink">
                    <Sparkles className="h-3 w-3 text-[#FF4422]" />
                    {tutor.role}
                  </span>
                  <h1 className="mt-2 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
                    {tutor.name}
                  </h1>
                </div>
              </div>

              <p className="max-w-[640px] text-[16px] leading-relaxed text-[#dce3de]">
                {tutor.bio}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={tutor.trialHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnCoral}
                >
                  <span>Book A Trial Session</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <Link href="/tutors" className={btnLav}>
                  <ArrowLeft className="h-4 w-4" />
                  <span>All Tutors</span>
                </Link>
              </div>
            </div>

            {/* Right Structured Credentials ID Card */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[22px] border-2 border-line bg-cream text-ink shadow-[7px_7px_0_#16130f]">
                <div className="flex items-center justify-between border-b-2 border-line bg-[#FEF08A] px-5 py-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-ink">
                    Verified Educator Profile
                  </span>
                  <span className="rounded-full border border-line bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
                    ⭐ {tutor.rating ?? "4.9"} / 5.0
                  </span>
                </div>

                <div className="space-y-4 p-5">
                  {/* Subjects I Teach */}
                  <div>
                    <div className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-muted">
                      <BookOpen className="h-3.5 w-3.5 text-blue" />
                      <span>Subjects I Teach</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {tutor.subjects.map((sub) => (
                        <span
                          key={sub}
                          className="rounded-full border border-line bg-white px-3 py-1 text-xs font-bold text-ink shadow-[1.5px_1.5px_0_#16130f]"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Experience & Education */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-line bg-white p-3">
                      <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-muted">
                        <Clock className="h-3.5 w-3.5 text-[#FF4422]" />
                        <span>Experience</span>
                      </div>
                      <div className="mt-1 text-base font-extrabold text-ink">
                        {tutor.experience}
                      </div>
                    </div>
                    <div className="rounded-xl border border-line bg-lav2 p-3">
                      <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-muted">
                        <GraduationCap className="h-3.5 w-3.5 text-blue" />
                        <span>Education</span>
                      </div>
                      <div className="mt-1 text-sm font-extrabold text-ink">
                        {tutor.education}
                      </div>
                    </div>
                  </div>

                  {/* Speaks */}
                  <div>
                    <div className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-muted">
                      <Languages className="h-3.5 w-3.5 text-[#059669]" />
                      <span>Speaks</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {tutor.speaks.map((lang) => (
                        <span
                          key={lang}
                          className="rounded-full border border-line bg-[#ECFCCB] px-3 py-1 text-xs font-bold text-ink"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Specialization */}
                  <div>
                    <div className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-muted">
                      <Award className="h-3.5 w-3.5 text-[#FF4422]" />
                      <span>Specialization</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {tutor.specialization.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-lg border border-line/15 bg-white px-2.5 py-1 text-xs font-semibold text-ink"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Reviews Section */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border-2 border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold">
                <ShieldCheck className="h-3.5 w-3.5 text-ink" />
                <span>Verified by Trustindex</span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Reviews{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  ⭐ {tutor.rating ?? "4.9"}
                </span>{" "}
                <span className="text-base font-bold text-muted">
                  ({tutor.reviewCountLabel ?? "Based on 120 reviews"})
                </span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowAllReviews((prev) => !prev)}
              className={btnLav}
            >
              {showAllReviews ? "Show fewer reviews" : "Load more"}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleReviews.map((review) => (
              <motion.div
                key={`${review.name}-${review.date}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                className={`flex flex-col justify-between rounded-[18px] border-2 border-line p-5 shadow-[5px_5px_0_#16130f] ${review.bg}`}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[#FF4422]">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className="h-4 w-4 fill-[#FF4422] text-[#FF4422]"
                        />
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-muted">
                      {review.date}
                    </span>
                  </div>
                  <p
                    className={`mb-4 text-[14.5px] leading-relaxed ${
                      review.isRatingOnly
                        ? "italic text-muted"
                        : "font-medium text-ink"
                    }`}
                  >
                    {review.text}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-black/10 pt-3">
                  <span className="text-sm font-bold text-ink">
                    {review.name}
                  </span>
                  <span className="text-[11px] font-bold text-muted">
                    Verified ✓
                  </span>
                </div>
              </motion.div>
            ))}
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
                Live 1-on-1 online tutoring across Languages, K-12 Math,
                Science, English, and Humanities.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Tutors &amp; Trust</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/tutors" className="underline hover:text-white">
                    All Tuitioned Tutors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/tutors/aatika-khan"
                    className="underline hover:text-white"
                  >
                    Aatika Khan (Spanish)
                  </Link>
                </li>
                <li>
                  <Link href="/reviews" className="underline hover:text-white">
                    Verified Reviews
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Explore</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/k-12-tutoring"
                    className="underline hover:text-white"
                  >
                    K-12 Tutoring
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-summer-camp"
                    className="underline hover:text-white"
                  >
                    Online Summer Camps
                  </Link>
                </li>
                <li>
                  <Link
                    href="/review-board"
                    className="underline hover:text-white"
                  >
                    Academic Review Board
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Contact &amp; Legal</h4>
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
                  <Link
                    href="/complaint-redressal"
                    className="underline hover:text-white"
                  >
                    Complaint Redressal
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="underline hover:text-white">
                    Terms of Service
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
