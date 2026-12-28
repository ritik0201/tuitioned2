"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Database,
  FileCheck2,
  Globe,
  Lock,
  Scale,
  Share2,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const TOC_ITEMS = [
  { id: "definitions", label: "1. Definitions" },
  { id: "ccpa-rights", label: "2. Your CCPA Rights" },
  { id: "information-collected", label: "3. Information We Collect" },
  { id: "how-we-use", label: "4. How We Use Your Information" },
  { id: "information-sharing", label: "5. Information Sharing" },
  { id: "exercising-rights", label: "6. Exercising Your Rights" },
] as const;

export default function CcpaPageClient() {
  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
      <Navbar />

      {/* Header Section */}
      <header className="border-b-2 border-line bg-cream py-12 lg:py-16">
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
              CCPA Privacy
            </span>
          </nav>

          <div className="max-w-[840px]">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-line bg-gold px-3 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                <Calendar className="h-3.5 w-3.5" />
                Effective Date: 5 March 2024
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                <ShieldCheck className="h-3.5 w-3.5" />
                California Consumer Privacy Act (CCPA)
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[52px]">
              CCPA Privacy Notice for{" "}
              <span className="font-serif italic font-normal text-blue">
                Tuitioned
              </span>
            </h1>

            <div className="mt-5 rounded-[18px] border-2 border-line bg-white p-5 shadow-[5px_5px_0_#16130f]">
              <h2 className="text-base font-extrabold text-ink">
                Understanding Your Privacy Rights
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Tuitioned is committed to transparency and respecting the
                privacy rights of California consumers as granted under the
                California Consumer Privacy Act (CCPA). This Privacy Notice aims
                to clearly explain the types of personal information we collect,
                how we use it, your choices, and the rights you have under the
                CCPA.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content with Sticky Table of Contents */}
      <main className="border-b-2 border-line bg-white py-12 lg:py-16">
        <div className="mx-auto grid w-full max-w-[1120px] gap-10 px-5 lg:grid-cols-12">
          {/* Left Sticky TOC */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-[20px] border-2 border-line bg-cream p-5 shadow-[6px_6px_0_#16130f]">
              <div className="mb-3 flex items-center justify-between border-b-2 border-line pb-2.5">
                <span className="text-xs font-extrabold uppercase tracking-wider text-ink">
                  CCPA Notice Sections
                </span>
                <FileCheck2 className="h-4 w-4 text-blue" />
              </div>
              <nav aria-label="CCPA policy sections" className="space-y-1">
                {TOC_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="block rounded-lg px-2.5 py-1.5 text-xs font-bold text-ink/85 transition hover:bg-lav hover:text-ink"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-4 space-y-2 border-t-2 border-line pt-3">
                <Link
                  href="/privacy"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-line bg-white px-3 py-2 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                >
                  <span>Full Privacy Policy</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/contact-us"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-line bg-[#FF4422] px-3 py-2 text-xs font-bold text-white shadow-[2px_2px_0_#16130f] hover:opacity-95"
                >
                  <span>Submit a CCPA Request</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Policy Clauses */}
          <div className="space-y-6 lg:col-span-8">
            {/* Definitions */}
            <section
              id="definitions"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-lav2 p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue">
                <BookOpen className="h-4 w-4" />
                <span>Key Terms</span>
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-ink">
                Definitions
              </h2>
              <div className="mt-4 space-y-3">
                <div className="rounded-xl border-2 border-line bg-white p-4 text-sm leading-relaxed text-ink">
                  <strong>“Personal Information”:</strong> Any data that can
                  reasonably be linked to you as an individual, either directly
                  or indirectly. This includes identifiers, educational
                  information, internet activity, and more.
                </div>
                <div className="rounded-xl border-2 border-line bg-white p-4 text-sm leading-relaxed text-ink">
                  <strong>“Sale”:</strong> Under the CCPA, “sale” covers the
                  sharing of personal information with third parties for
                  monetary or other valuable consideration. This definition also
                  includes certain data sharing that may be used for targeted
                  advertising.
                </div>
              </div>
            </section>

            {/* Your CCPA Rights */}
            <section
              id="ccpa-rights"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FF4422]">
                <Scale className="h-4 w-4" />
                <span>Consumer Protections</span>
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-ink">
                Your CCPA Rights
              </h2>

              <div className="mt-4 space-y-4">
                <div className="rounded-xl border-2 border-line bg-white p-4">
                  <h3 className="text-base font-extrabold text-ink">
                    1. Right to Know
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    You may request detailed information about the personal
                    information we collect, use, disclose, and potentially
                    “sell” (as defined by the CCPA). This includes:
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-ink">
                    {[
                      "Specific categories of information collected.",
                      "Sources from which we collect your information.",
                      "The business or commercial purposes for our collection or sharing.",
                      "Categories of third parties with whom we share this information.",
                      "The specific pieces of personal information we hold about you (upon verification).",
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl border-2 border-line bg-white p-4">
                    <h3 className="text-sm font-extrabold text-ink">
                      2. Right to Delete
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      You can request that we delete certain personal
                      information we have collected from you, subject to
                      specific exceptions outlined by the CCPA.
                    </p>
                  </div>
                  <div className="rounded-xl border-2 border-line bg-white p-4">
                    <h3 className="text-sm font-extrabold text-ink">
                      3. Right to Opt-Out of Sale
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      You have the right to opt-out of the “sale” of your
                      personal information as the CCPA broadly defines the term.
                    </p>
                  </div>
                  <div className="rounded-xl border-2 border-line bg-white p-4">
                    <h3 className="text-sm font-extrabold text-ink">
                      4. Right to Non-Discrimination
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      We will not treat you differently for exercising any of
                      your CCPA rights.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Information We Collect */}
            <section
              id="information-collected"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue">
                <Database className="h-4 w-4" />
                <span>Data Categories</span>
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-ink">
                Information We Collect
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                We collect various categories of personal information to
                facilitate our online tutoring services and improve the user
                experience. This information may come directly from you, be
                generated based on your activity, or obtained from third-party
                sources:
              </p>

              <div className="mt-4 space-y-2.5">
                {[
                  {
                    label: "Identifiers and Contact Information",
                    desc: "Name, email address, phone number, mailing address, IP address, student/tutor ID, payment and billing information.",
                  },
                  {
                    label: "Education-Related Information",
                    desc: "School/institution name, grade level, courses, subjects/areas needing tutoring, academic goals.",
                  },
                  {
                    label: "Internet or Network Activity",
                    desc: "Browsing activities on our website, interactions with forms and features, time spent on specific pages.",
                  },
                  {
                    label: "Profile Inferences",
                    desc: "Learning styles, preferences, strengths and weaknesses, derived from your account data and usage patterns.",
                  },
                  {
                    label: "Tutor/Student-Generated Content",
                    desc: "Session notes, feedback, assessments, communication records, materials created during tutoring sessions.",
                  },
                ].map((cat) => (
                  <div
                    key={cat.label}
                    className="rounded-xl border border-line bg-white p-4 text-sm"
                  >
                    <strong className="text-ink">{cat.label}:</strong>{" "}
                    <span className="text-muted">{cat.desc}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* How We Use Your Information */}
            <section
              id="how-we-use"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-[#ECFCCB] p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-ink">
                <Lock className="h-4 w-4" />
                <span>Purpose Limitation</span>
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-ink">
                How We Use Your Information
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  {
                    title: "Service Delivery",
                    desc: "Creating and managing accounts, matching students and tutors, scheduling and facilitating sessions, processing payments, supporting communication.",
                  },
                  {
                    title: "Service Improvement",
                    desc: "Website analytics, understanding user behavior, optimizing the platform’s design and functionality.",
                  },
                  {
                    title: "Personalization (With Consent)",
                    desc: "Tailoring recommendations, learning materials, and offers relevant to your interests, subject to your consent.",
                  },
                  {
                    title: "Security & Compliance",
                    desc: "Protecting our system from unauthorized access, fraud, and abuse; complying with legal and regulatory obligations.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border-2 border-line bg-white p-4"
                  >
                    <h3 className="text-sm font-extrabold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Information Sharing */}
            <section
              id="information-sharing"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue">
                <Share2 className="h-4 w-4" />
                <span>Limited Disclosure</span>
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-ink">
                Information Sharing
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                We share your information in limited circumstances to support
                our business operations:
              </p>
              <div className="mt-4 space-y-2.5">
                {[
                  {
                    party: "Tutors",
                    desc: "To facilitate the services they provide on our platform.",
                  },
                  {
                    party: "Service Providers",
                    desc: "Companies that assist us with payment processing, data hosting, analytics, marketing support, and other essential functions.",
                  },
                  {
                    party: "Third Parties",
                    desc: "In situations of business transfers (merger/acquisition), legal compliance, or to protect the rights and safety of Tuitioned and its users.",
                  },
                ].map((row) => (
                  <div
                    key={row.party}
                    className="rounded-xl border border-line bg-cream p-4 text-sm"
                  >
                    <strong className="text-ink">{row.party}:</strong>{" "}
                    <span className="text-muted">{row.desc}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Exercising Your Rights */}
            <section
              id="exercising-rights"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-dark p-6 text-white shadow-[6px_6px_0_#16130f]"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#A3FF66]">
                <UserCheck className="h-4 w-4" />
                <span>Request Process</span>
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-[#FEF08A]">
                Exercising Your Rights
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#cfd7d1]">
                To submit a request or contact us with questions regarding this
                Notice, please use our Contact Us portal.
              </p>

              <div className="mt-4 space-y-2.5 text-sm text-[#e4eae5]">
                <div className="rounded-xl border border-white/15 bg-white/5 p-3.5">
                  <strong className="text-white">Verification:</strong> We
                  implement procedures to verify your identity before fulfilling
                  requests to protect your data.
                </div>
                <div className="rounded-xl border border-white/15 bg-white/5 p-3.5">
                  <strong className="text-white">Authorized Agents:</strong> You
                  may appoint an authorized agent to act on your behalf; however,
                  we will require proof of your authorization.
                </div>
                <div className="rounded-xl border border-white/15 bg-white/5 p-3.5">
                  <strong className="text-white">Changes to This Notice:</strong>{" "}
                  We may revise this Notice. The “Effective Date” at the top of
                  this page indicates the latest version.
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-line bg-[#FF4422] px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0_#fff]"
                >
                  <span>Submit a CCPA Request</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="https://tuition-ed.com/contact-us/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-white/25 bg-white/10 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/20"
                >
                  <span>tuition-ed.com/contact-us</span>
                </a>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Dark Footer */}
      <footer className="bg-[#111111] pb-10 text-sm text-[#aeb8b1]">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h4 className="mb-3 font-bold text-white">Tuitioned</h4>
              <p className="leading-relaxed">
                Safe, transparent, parent-guided online K-12 tutoring across
                global curricula.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Policies &amp; Trust</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/ccpa" className="underline hover:text-white">
                    CCPA Privacy Notice
                  </Link>
                </li>
                <li>
                  <Link href="/dmca" className="underline hover:text-white">
                    DMCA Policy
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
                  <Link
                    href="/complaint-redressal"
                    className="underline hover:text-white"
                  >
                    Complaint Redressal Policy
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Resources</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/blog" className="underline hover:text-white">
                    Tuitioned Blog
                  </Link>
                </li>
                <li>
                  <Link href="/tutors" className="underline hover:text-white">
                    Our Tutors
                  </Link>
                </li>
                <li>
                  <Link href="/reviews" className="underline hover:text-white">
                    Reviews
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Support</h4>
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
            <div className="flex items-center gap-2 text-xs text-[#8f9a93]">
              <Globe className="h-3.5 w-3.5" />
              <span>© 2026 Tuitioned. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
