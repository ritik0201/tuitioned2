"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  GraduationCap,
  Layers,
  ShieldCheck,
  Sparkles,
  Star,
  UserCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const MARQUEE_ITEMS = [
  "TUITIONED REVIEWS · 4.9 / 5.0",
  "VERIFIED BY TRUSTINDEX",
  "PARENT TESTIMONIALS & STUDENT FEEDBACK",
  "17,000+ HOURS OF LIVE 1-ON-1 TUTORING",
  "K–12 MATH · SCIENCE · ENGLISH · CODING · TEST PREP",
  "TRUSTED BY FAMILIES IN 10+ COUNTRIES",
];

const ALL_REVIEWS = [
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
    text: "Tuitioned has been a game-changer for my daughter's Math confidence. Her tutor is extremely patient, explains every step clearly, and keeps the classes interactive!",
    isRatingOnly: false,
    bg: "bg-white",
  },
  {
    name: "Rohit Verma",
    date: "2025-11-12",
    text: "Very disciplined and committed faculty. The personalized attention and regular feedback to parents have really helped my son excel in his school exams.",
    isRatingOnly: false,
    bg: "bg-[#BAE6FD]/35",
  },
  {
    name: "Neha Gupta",
    date: "2025-09-18",
    text: "Great tutoring experience. The one-on-one attention made a huge difference in my child's confidence and problem-solving skills.",
    isRatingOnly: false,
    bg: "bg-lav2",
  },
] as const;

const WHY_FAMILIES_CHOOSE = [
  {
    title: "Personalized 1-on-1 Attention",
    desc: "Tuitioned offers live one-to-one sessions so tutors can adapt the pace, teaching style, and lesson structure to the student’s needs. That means more questions answered, more focused practice, and less chance of a student being left behind in a group setting.",
    icon: UserCheck,
    bg: "bg-white",
    badge: "bg-[#A3FF66]",
  },
  {
    title: "Curriculum-Aligned Tutoring",
    desc: "Tuitioned supports students studying under major international curriculums, including US, UK/GCSE, Canadian, and Australian systems. Lessons are designed to match school-level expectations so students get support that feels relevant to what they are learning in class.",
    icon: Globe,
    bg: "bg-lav2",
    badge: "bg-lav",
  },
  {
    title: "Experienced STEM Tutors",
    desc: "Tuitioned positions its tutoring model around highly qualified STEM educators who teach students globally through live online sessions.",
    icon: GraduationCap,
    bg: "bg-[#FFF4CC]",
    badge: "bg-gold",
  },
  {
    title: "Flexible Support Across Grades and Subjects",
    desc: "From kindergarten through grade 12, Tuitioned offers academic support in Math, Science, English, and Test preparation along with enrichment programs. This makes it easier for families to stay with one platform as a child’s needs evolve.",
    icon: Layers,
    bg: "bg-[#ECFCCB]",
    badge: "bg-[#BAE6FD]",
  },
] as const;

const REVIEWS_FAQS = [
  {
    q: "Who are Tuitioned classes for?",
    a: "Tuitioned provides live tutoring for K–12 students, including support across kindergarten, elementary, middle school, and high school levels.",
  },
  {
    q: "What subjects does Tuitioned offer?",
    a: "We offer live 1-on-1 support across K–12 Mathematics (including Algebra 1, Algebra 2, Geometry, and Calculus), Sciences (Physics, Chemistry, Biology), English Language Arts, IGCSE & AP test preparation, Coding, Chess, Languages, Art, and Music.",
  },
  {
    q: "Do you support international students?",
    a: "Yes. Tuitioned works with families across 10+ countries — including the USA, UK, UAE, Canada, Australia, and India — aligning lessons to US Common Core, TEKS, UK Cambridge/IGCSE, CBSE, ICSE, Canadian OSSD, and Australian ACARA standards.",
  },
  {
    q: "Can I try a class before enrolling?",
    a: "Yes! Every family can book a free live 1-on-1 demo session to meet their tutor, experience our digital whiteboards, and get a personalized learning plan before enrolling.",
  },
] as const;

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

const btnLav =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-lav text-ink shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function ReviewsPageClient() {
  const [filter, setFilter] = useState<"all" | "written">("all");
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [openFaqs, setOpenFaqs] = useState<number[]>([0]);

  const filteredReviews =
    filter === "written"
      ? ALL_REVIEWS.filter((r) => !r.isRatingOnly)
      : ALL_REVIEWS;
  const visibleReviews = showAllReviews
    ? filteredReviews
    : filteredReviews.slice(0, 9);

  const toggleFaq = (index: number) => {
    setOpenFaqs((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
      <Navbar />

      {/* Dark Hero Section */}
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
            <span className="text-[#FEF08A]">Reviews</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  4.9 / 5 TRUSTINDEX
                </span>
                <span>Parent Testimonials &amp; Student Feedback</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[54px]">
                Tuitioned{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Reviews
                </span>
              </h1>

              <p className="mt-4 max-w-[630px] text-[16px] leading-relaxed text-[#cfd7d1]">
                Choosing the right tutor is a big decision. At Tuitioned, we
                help K–12 students learn with live 1-on-1 online tutoring
                designed around their grade level, subject needs, and school
                curriculum. Families trust us because our classes are
                personalized, structured, and built to support real academic
                progress.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="https://tuition-ed.com/book-a-free-trial/?course_name=math"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnCoral}
                >
                  <span>Book A Free DEMO Session</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#reviews-grid" className={btnLav}>
                  Read Verified Reviews
                </a>
              </div>
            </div>

            {/* Right Rating Summary Card */}
            <div className="lg:col-span-5">
              <div className="rounded-[22px] border-2 border-line bg-cream p-6 text-ink shadow-[7px_7px_0_#16130f]">
                <div className="flex items-center justify-between border-b-2 border-line pb-4">
                  <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-muted">
                      Parent Satisfaction
                    </div>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="text-4xl font-extrabold text-ink">
                        4.9
                      </span>
                      <span className="text-sm font-bold text-muted">/ 5.0</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 rounded-full border-2 border-line bg-[#FEF08A] px-3 py-1.5 shadow-[2px_2px_0_#16130f]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="h-4 w-4 fill-[#FF4422] text-[#FF4422]"
                      />
                    ))}
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm font-bold text-ink">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]" />
                    <span>Verified by Trustindex</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]" />
                    <span>17,000+ live tutoring hours delivered</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]" />
                    <span>Trusted across US, UK, UAE, Canada &amp; Australia</span>
                  </li>
                </ul>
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

      {/* Trustindex Verified Reviews Grid */}
      <section
        id="reviews-grid"
        className="border-b-2 border-line bg-white py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border-2 border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold">
                <ShieldCheck className="h-3.5 w-3.5 text-ink" />
                <span>Verified by Trustindex</span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Parent Testimonials &amp;{" "}
                <span className="font-serif italic font-normal text-[#FF4422]">
                  Student Feedback
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setFilter("all")}
                className={`cursor-pointer rounded-full border-2 border-line px-3.5 py-1.5 text-xs font-extrabold transition ${
                  filter === "all"
                    ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                    : "bg-cream text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                }`}
              >
                All Reviews ({ALL_REVIEWS.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter("written")}
                className={`cursor-pointer rounded-full border-2 border-line px-3.5 py-1.5 text-xs font-extrabold transition ${
                  filter === "written"
                    ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                    : "bg-cream text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                }`}
              >
                Written Feedback
              </button>
            </div>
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
                  <div className="mb-3 flex items-center justify-between gap-2">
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
                    Verified by Trustindex
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredReviews.length > 9 && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setShowAllReviews((prev) => !prev)}
                className={btnLav}
              >
                {showAllReviews ? "Show fewer reviews" : "Load more"}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Student Success Starts With the Right Learning Environment */}
      <section className="border-b-2 border-line bg-cream py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                How Tutoring Makes a Difference
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                Student Success Starts With the{" "}
                <span className="font-serif italic font-normal text-blue">
                  Right Learning Environment
                </span>
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-muted">
                A good tutoring experience is not only about finishing
                homework. It is about helping students understand concepts
                clearly, practice with confidence, and feel comfortable asking
                questions. Tuitioned’s learning model is built around live
                interaction, guided practice, and lessons tailored to the
                student’s level, subject, and academic goals.
              </p>
              <p className="mt-3.5 text-[15.5px] leading-relaxed text-muted">
                Parents often look for signs that tutoring is actually making a
                difference. Those signs can include better consistency, stronger
                understanding of school topics, improved class participation,
                more confidence during tests, and less frustration during study
                time. Tuitioned’s 1-on-1 structure is designed to support that
                kind of progress.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[22px] border-2 border-line bg-white p-5 shadow-[7px_7px_0_#16130f]">
                <img
                  src="/illustrations/daily-class.svg"
                  alt="Live 1-on-1 Tutoring Environment"
                  className="block h-64 w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Families Choose Tuitioned */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[700px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Trusted Worldwide
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Why Families{" "}
              <span className="font-serif italic font-normal text-[#FF4422]">
                Choose Tuitioned
              </span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {WHY_FAMILIES_CHOOSE.map((item) => {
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

      {/* Ready to Get Started + FAQ */}
      <section className="border-b-2 border-line bg-lav2/60 py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[820px] px-5">
          <div className="text-center">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Parent Questions
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Frequently Asked{" "}
              <span className="font-serif italic font-normal">Questions</span>
            </h2>
          </div>

          <div className="mt-9 space-y-3">
            {REVIEWS_FAQS.map((faq, index) => {
              const isOpen = openFaqs.includes(index);
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-[14px] border-2 border-line bg-white shadow-[3px_3px_0_#16130f]"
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
                        isOpen ? "rotate-45 bg-[#A3FF66]" : "bg-cream"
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

      {/* Ready to Get Started Closing CTA */}
      <section className="bg-graph-paper-blue py-16">
        <div className="mx-auto w-full max-w-[820px] px-5 text-center">
          <div className="rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Ready to Get{" "}
              <span className="font-serif italic font-normal text-blue">
                Started?
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-[520px] text-[15.5px] text-muted">
              Book a free trial class and explore personalized learning support
              for your child.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3.5">
              <a
                href="https://tuition-ed.com/book-a-free-trial/?course_name=math"
                target="_blank"
                rel="noopener noreferrer"
                className={btnCoral}
              >
                <span>Book A Free DEMO Session</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <Link href="/contact-us" className={btnLav}>
                Contact Us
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
                Live 1-on-1 online tuition from India across Math, Science,
                English, Coding, and international K-12 curricula.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Online Tutoring</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/math" className="underline hover:text-white">
                    Online Math Tutors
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
              <h4 className="mb-3 font-bold text-white">Grades &amp; Camps</h4>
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
                    href="/us-curriculum"
                    className="underline hover:text-white"
                  >
                    US Curriculum Guide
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
              <h4 className="mb-3 font-bold text-white">Trust &amp; Support</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/reviews" className="underline hover:text-white">
                    Tuitioned Reviews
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
