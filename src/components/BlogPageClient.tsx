"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ExternalLink,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";

type BlogCategory = "all" | "math" | "australia" | "curricula" | "camps";

interface BlogPost {
  title: string;
  excerpt: string;
  href: string;
  category: Exclude<BlogCategory, "all">;
  categoryLabel: string;
  readTime: string;
  bg: string;
  pillBg: string;
  relatedInternal?: { label: string; href: string };
}

const BLOG_POSTS: BlogPost[] = [
  {
    title: "What Is the Difference Between Pre-Algebra and Algebra 1?",
    excerpt:
      "Pre-Algebra is the bridge between everyday math and algebra. It reviews fractions, decimals, and negative numbers, then adds the first ...",
    href: "https://tuition-ed.com/blog/difference-between-pre-algebra-and-algebra-1/",
    category: "math",
    categoryLabel: "Mathematics",
    readTime: "6 min read",
    bg: "bg-white",
    pillBg: "bg-[#BAE6FD]",
    relatedInternal: { label: "Algebra 1 Tutors", href: "/math/algebra-1" },
  },
  {
    title: "Is NAPLAN Compulsory? Withdrawals, Exemptions and Opt-Out Rules",
    excerpt:
      "Every year, over a million Australian students in Years 3, 5, 7, and 9 sit for the National Assessment Program Literacy ...",
    href: "https://tuition-ed.com/blog/is-naplan-compulsory/",
    category: "australia",
    categoryLabel: "NAPLAN & Australia",
    readTime: "5 min read",
    bg: "bg-lav2",
    pillBg: "bg-lav",
    relatedInternal: {
      label: "Australia Tutoring",
      href: "/online-tutors-from-india-to-australia",
    },
  },
  {
    title: "2027 Guide to NAPLAN Australia | Understand the NAPLAN Test",
    excerpt:
      "In March 2026, more than 1.2 million students across roughly 9,400 Australian schools sat the same national assessment inside a ...",
    href: "https://tuition-ed.com/blog/what-is-naplan/",
    category: "australia",
    categoryLabel: "NAPLAN & Australia",
    readTime: "8 min read",
    bg: "bg-[#FFF4CC]",
    pillBg: "bg-gold",
    relatedInternal: {
      label: "Australia Tutors",
      href: "/online-tutors-from-india-to-australia",
    },
  },
  {
    title:
      "$60 US Math Tutor vs $15 Indian Math Tutor : Should I Switch to Indian Math Tutors?",
    excerpt:
      "If you are an NRI parent paying for math tutoring in the US, UK, or Canada, you have probably felt the sting of the ...",
    href: "https://tuition-ed.com/blog/indian-tutor-vs-us-tutor-should-i-switch-to-indian-tutors/",
    category: "curricula",
    categoryLabel: "Global Curricula",
    readTime: "7 min read",
    bg: "bg-[#ECFCCB]",
    pillBg: "bg-[#A3FF66]",
    relatedInternal: { label: "Online Math Tutors", href: "/math" },
  },
  {
    title: "How to Teach Fractions to Kids",
    excerpt:
      "Teaching fractions to kids can feel overwhelming for many parents. Fractions introduce new ideas such as wholes, equal parts, numerators, and denominators, ...",
    href: "https://tuition-ed.com/blog/how-to-teach-fractions-to-kids/",
    category: "math",
    categoryLabel: "Mathematics",
    readTime: "6 min read",
    bg: "bg-white",
    pillBg: "bg-[#FBCFE8]",
    relatedInternal: {
      label: "3rd & 4th Grade Math",
      href: "/k-12-tutoring/4th-grade-tutoring-online",
    },
  },
  {
    title: "What Is an Online Summer Camp?",
    excerpt:
      "An online summer camp is a camp experience that happens through the internet instead of at a physical camp location ...",
    href: "https://tuition-ed.com/blog/what-is-an-online-summer-camp/",
    category: "camps",
    categoryLabel: "Summer Camps",
    readTime: "5 min read",
    bg: "bg-[#FFF4CC]",
    pillBg: "bg-gold",
    relatedInternal: {
      label: "Summer Camps 2026",
      href: "/online-summer-camp",
    },
  },
  {
    title: "Is IGCSE British or American?",
    excerpt:
      "IGCSE is a British qualification. The University of Cambridge Local Examinations Syndicate created it in 1988, and Cambridge Assessment International ...",
    href: "https://tuition-ed.com/blog/is-igcse-british-or-american/",
    category: "curricula",
    categoryLabel: "Global Curricula",
    readTime: "5 min read",
    bg: "bg-lav2",
    pillBg: "bg-lav",
    relatedInternal: { label: "IGCSE Tutors", href: "/igcse-tutors" },
  },
  {
    title: "What is Order of Operations in Math (PEMDAS vs BODMAS Explained)",
    excerpt:
      "In this blog, we understand what order of operation is, why it exists and how PEMDAS and BODMAS help students remember ...",
    href: "https://tuition-ed.com/blog/order-of-operations-in-math/",
    category: "math",
    categoryLabel: "Mathematics",
    readTime: "6 min read",
    bg: "bg-[#ECFCCB]",
    pillBg: "bg-[#A3FF66]",
    relatedInternal: { label: "Algebra Tutors", href: "/math/algebra" },
  },
  {
    title:
      "Cuemath vs Bhanzu: Which Math Learning Platform Is Better for Kids in 2026?",
    excerpt:
      "Choosing an online math platform is not only about finding extra classes. It is about finding a learning format that ...",
    href: "https://tuition-ed.com/blog/cuemath-vs-bhanzu/",
    category: "math",
    categoryLabel: "Mathematics",
    readTime: "7 min read",
    bg: "bg-white",
    pillBg: "bg-[#BAE6FD]",
    relatedInternal: { label: "Book Free Trial", href: "/k-12-tutoring" },
  },
];

const CATEGORY_TABS = [
  { id: "all", label: "All Latest Posts (9)" },
  { id: "math", label: "Mathematics" },
  { id: "australia", label: "NAPLAN & Australia" },
  { id: "curricula", label: "Global Curricula" },
  { id: "camps", label: "Summer Camps" },
] as const;

const MARQUEE_ITEMS = [
  "TUITIONED BLOG · LATEST ARTICLES",
  "PRE-ALGEBRA VS ALGEBRA 1",
  "NAPLAN AUSTRALIA 2027 GUIDE",
  "IGCSE · PEMDAS VS BODMAS",
  "HOW TO TEACH FRACTIONS TO KIDS",
  "ONLINE SUMMER CAMPS 2026",
  "REVIEWED BY OUR ACADEMIC REVIEW BOARD",
];

const btnCoral =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-5 py-3 rounded-[10px] border-2 border-line bg-[#FF4422] text-white shadow-[3px_3px_0_#16130f] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f] transition-all cursor-pointer text-center";

export default function BlogPageClient() {
  const [activeCat, setActiveCat] = useState<BlogCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activePage, setActivePage] = useState(1);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCat = activeCat === "all" || post.category === activeCat;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [activeCat, searchQuery]);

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
            <span className="text-[#FEF08A]">Blog</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-line bg-white px-3.5 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f]">
                <span className="rounded border border-line bg-[#A3FF66] px-1.5 py-0.5 text-[10px] font-extrabold">
                  ARTICLES
                </span>
                <span>Latest Posts · Curriculum, Math &amp; Exam Guides</span>
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              </div>

              <h1 className="text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                Tuitioned{" "}
                <span className="font-serif italic font-normal text-[#FEF08A]">
                  Blog
                </span>
              </h1>
              <p className="mt-3 max-w-[600px] text-[16px] leading-relaxed text-[#cfd7d1]">
                Practical K-12 math explainers, global curriculum comparisons,
                NAPLAN &amp; IGCSE prep guides, and parenting insights vetted by
                our educators.
              </p>
            </div>

            <Link
              href="/review-board"
              className="inline-flex items-center gap-2 self-start rounded-2xl border-2 border-line bg-lav px-4 py-2.5 text-xs font-extrabold text-ink shadow-[4px_4px_0_#16130f] transition hover:-translate-y-0.5 lg:self-auto"
            >
              <ShieldCheck className="h-4 w-4 text-blue" />
              <span>Reviewed by our Academic Review Board →</span>
            </Link>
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

      {/* Articles Grid */}
      <main className="border-b-2 border-line bg-cream py-14 lg:py-18">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          {/* Search + Filters */}
          <div className="mb-8 rounded-[20px] border-2 border-line bg-white p-5 shadow-[5px_5px_0_#16130f]">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1 lg:max-w-[360px]">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles (Algebra, NAPLAN, IGCSE...)"
                  aria-label="Search blog articles"
                  className="w-full rounded-xl border-2 border-line bg-cream py-2.5 pr-4 pl-10 text-sm font-semibold text-ink placeholder:text-muted focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {CATEGORY_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveCat(tab.id)}
                    className={`cursor-pointer rounded-full border-2 border-line px-3.5 py-1.5 text-xs font-extrabold transition ${
                      activeCat === tab.id
                        ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                        : "bg-cream text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink">
              Latest Posts
            </h2>
            <span className="rounded-full border border-line bg-white px-3 py-1 text-xs font-bold text-muted">
              Showing {filteredPosts.length}{" "}
              {filteredPosts.length === 1 ? "article" : "articles"}
            </span>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="rounded-[20px] border-2 border-line bg-white p-10 text-center shadow-[5px_5px_0_#16130f]">
              <p className="text-base font-bold text-ink">
                No articles matched &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCat("all");
                }}
                className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-line bg-lav px-4 py-2 text-sm font-bold text-ink shadow-[3px_3px_0_#16130f]"
              >
                Show All Articles
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post) => (
                <article
                  key={post.href}
                  className={`flex flex-col justify-between rounded-[20px] border-2 border-line ${post.bg} p-6 shadow-[5px_5px_0_#16130f] transition hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#16130f]`}
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full border border-line ${post.pillBg} px-2.5 py-0.5 text-[11px] font-extrabold text-ink`}
                      >
                        {post.categoryLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-muted">
                        <Calendar className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold leading-snug tracking-tight text-ink">
                      <a
                        href={post.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-blue hover:underline"
                      >
                        {post.title}
                      </a>
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-black/10 pt-3.5">
                    <a
                      href={post.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-blue underline underline-offset-2"
                    >
                      <span>Read Article</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>

                    {post.relatedInternal && (
                      <Link
                        href={post.relatedInternal.href}
                        className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-2.5 py-0.5 text-[11px] font-bold text-ink hover:bg-cream"
                      >
                        <BookOpen className="h-3 w-3 text-[#FF4422]" />
                        <span>{post.relatedInternal.label}</span>
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Pagination Strip (1 2 3 4 5 › ») */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {[1, 2, 3, 4, 5].map((num) => (
              <a
                key={num}
                href={
                  num === 1
                    ? "#tutor-top"
                    : `https://tuition-ed.com/blog/page/${num}/`
                }
                target={num === 1 ? undefined : "_blank"}
                rel={num === 1 ? undefined : "noopener noreferrer"}
                onClick={(e) => {
                  if (num === 1) {
                    e.preventDefault();
                    setActivePage(1);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
                className={`grid h-9 w-9 place-items-center rounded-xl border-2 border-line text-xs font-extrabold transition ${
                  activePage === num
                    ? "bg-ink text-white shadow-[2px_2px_0_#1f4fff]"
                    : "bg-white text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                }`}
              >
                {num}
              </a>
            ))}
            <a
              href="https://tuition-ed.com/blog/page/2/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Next blog page"
              className="grid h-9 w-9 place-items-center rounded-xl border-2 border-line bg-white text-sm font-extrabold text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
            >
              ›
            </a>
            <a
              href="https://tuition-ed.com/blog/page/5/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Last blog page"
              className="grid h-9 w-9 place-items-center rounded-xl border-2 border-line bg-white text-sm font-extrabold text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
            >
              »
            </a>
          </div>
        </div>
      </main>

      {/* Limited Time Offer CTA */}
      <section className="bg-graph-paper-blue py-16">
        <div className="mx-auto w-full max-w-[820px] px-5 text-center">
          <div className="rounded-[22px] border-2 border-line bg-white p-8 shadow-[8px_8px_0_#16130f] sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
              <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              Limited Time Offer
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Enjoy a Free Trial on{" "}
              <span className="font-serif italic font-normal text-blue">
                Online Classes
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-[500px] text-[15.5px] font-medium text-muted">
              Offer expiring soon — experience personalized 1-on-1 live classes
              with an expert Tuitioned tutor.
            </p>
            <div className="mt-6 flex justify-center">
              <a
                href="https://new.tuition-ed.com/get-a-free-trial"
                target="_blank"
                rel="noopener noreferrer"
                className={btnCoral}
              >
                <span>Claim Your Free Trial</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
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
                Live one-to-one online K-12 tutoring and educator-reviewed study
                guides for students worldwide.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Explore Guides</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/blog" className="underline hover:text-white">
                    Tuitioned Blog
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
                    href="/igcse-tutors"
                    className="underline hover:text-white"
                  >
                    IGCSE Tutoring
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
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Subjects &amp; Faculty</h4>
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
                  <Link href="/tutors" className="underline hover:text-white">
                    Our Tutors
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
              <h4 className="mb-3 font-bold text-white">Trust &amp; Legal</h4>
              <ul className="space-y-2 text-xs">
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
