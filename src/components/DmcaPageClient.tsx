"use client";

import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  FileCheck2,
  FileWarning,
  Globe,
  Info,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const TOC_ITEMS = [
  { id: "content-ownership", label: "1. Content Ownership" },
  { id: "preventing-misuse", label: "2. Preventing Unauthorized Use" },
  { id: "takedown-notices", label: "3. DMCA Takedown Notices" },
  { id: "consequences", label: "4. Infringement Consequences" },
  { id: "important-reminders", label: "5. Important Reminders" },
  { id: "contact-dmca", label: "6. Contact Us" },
] as const;

export default function DmcaPageClient() {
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
              DMCA Policy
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
                Digital Millennium Copyright Act (DMCA)
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[52px]">
              DMCA Policy for Tuitioned{" "}
              <span className="font-serif italic font-normal text-blue">
                (tuition-ed.com)
              </span>
            </h1>

            <div className="mt-5 rounded-[18px] border-2 border-line bg-white p-5 shadow-[5px_5px_0_#16130f]">
              <h2 className="text-base font-extrabold text-ink">
                Our Commitment to Protecting Intellectual Property
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Tuitioned (“Tuitioned,” “we,” “us,” or “our”) is dedicated to
                upholding the intellectual property rights of our tutors,
                students, and all content creators using our online tuition
                platform. We recognize that the original educational content
                developed by our tutors is the cornerstone of the valuable
                service we provide. This DMCA Policy outlines our commitment to
                protecting that content and our procedures for handling
                allegations of copyright infringement in accordance with the
                Digital Millennium Copyright Act (DMCA).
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
                  DMCA Policy Sections
                </span>
                <FileCheck2 className="h-4 w-4 text-blue" />
              </div>
              <nav aria-label="DMCA policy sections" className="space-y-1">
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
                  href="/terms"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-line bg-white px-3 py-2 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                >
                  <span>Terms of Service</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href="mailto:contact@tuition-ed.com"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-line bg-[#FF4422] px-3 py-2 text-xs font-bold text-white shadow-[2px_2px_0_#16130f] hover:opacity-95"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Send DMCA Notice</span>
                </a>
              </div>
            </div>
          </aside>

          {/* Policy Clauses */}
          <div className="space-y-6 lg:col-span-8">
            {/* Understanding Content Ownership */}
            <section
              id="content-ownership"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-lav2 p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue">
                <BookOpen className="h-4 w-4" />
                <span>Ownership Rights</span>
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-ink">
                Understanding Content Ownership on Tuitioned
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Our intellectual property framework clearly defines ownership
                across materials authored and shared during sessions:
              </p>

              <div className="mt-4 space-y-3">
                {[
                  {
                    title: "Tutor-Authored Materials",
                    desc: "Tutors retain full copyright ownership of any original lesson plans, videos, worksheets, assessments, and other educational materials they create and upload to the Tuitioned platform.",
                  },
                  {
                    title: "Student-Generated Work",
                    desc: "Students generally retain copyright ownership of the original work they produce within the context of their tutoring sessions (e.g., essays, projects, problem sets).",
                  },
                  {
                    title: "Tuitioned’s Limited License",
                    desc: "To facilitate the delivery of our tutoring services, both tutors and students grant Tuitioned a limited, non-exclusive license to display, distribute, and reproduce their content as necessary to provide the contracted tutoring sessions.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border-2 border-line bg-white p-4 text-sm leading-relaxed text-ink"
                  >
                    <strong>{item.title}:</strong>{" "}
                    <span className="text-muted">{item.desc}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Preventing Unauthorized Content Use */}
            <section
              id="preventing-misuse"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FF4422]">
                <Lock className="h-4 w-4" />
                <span>Proactive Safeguards</span>
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-ink">
                Preventing Unauthorized Content Use
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Tuitioned takes the following proactive measures to deter the
                unauthorized copying, distribution, or misuse of content found
                on our site:
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  {
                    title: "Watermarking",
                    desc: "Tutor-generated materials may have subtle watermarks or digital signatures embedded to identify their origin.",
                  },
                  {
                    title: "Technical Restrictions",
                    desc: "We may implement technical safeguards, such as disabling right-click saving or copy-pasting functionalities, in specific areas of tuition-ed.com.",
                  },
                  {
                    title: "Terms of Service",
                    desc: "Both our tutor and student Terms of Service agreements explicitly prohibit the unauthorized redistribution, sharing, or sale of any content obtained through the Tuitioned platform.",
                  },
                  {
                    title: "Educational Efforts",
                    desc: "We regularly educate our users on the importance of respecting intellectual property and the potential consequences of copyright infringement.",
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

            {/* DMCA Compliance and Takedown Notices */}
            <section
              id="takedown-notices"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue">
                <FileWarning className="h-4 w-4" />
                <span>Takedown Requirements</span>
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-ink">
                DMCA Compliance and Takedown Notices
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                We strictly adhere to the Digital Millennium Copyright Act
                (DMCA) in handling alleged copyright infringements. If you
                believe your copyright-protected work has been made available on
                tuition-ed.com without your authorization, please submit a DMCA
                takedown notice containing <strong>ALL</strong> of the following
                information to our Designated DMCA Agent:
              </p>

              <ul className="mt-4 space-y-2.5">
                {[
                  {
                    title: "Detailed identification",
                    desc: "Describe the specific copyrighted work(s) you believe are being infringed, including URLs or sufficient details to locate the material on tuition-ed.com.",
                  },
                  {
                    title: "Proof of Ownership",
                    desc: "Provide evidence demonstrating your copyright ownership, such as registration certificates or creation dates.",
                  },
                  {
                    title: "Your Contact Information",
                    desc: "Full name, address, telephone number, and email address.",
                  },
                  {
                    title: "Statements of Good Faith and Accuracy",
                    desc: "Statements affirming your good faith belief that the use is unauthorized and that the information provided in the notice is accurate.",
                  },
                  {
                    title: "Authorized Signature",
                    desc: "Your electronic or physical signature (or an authorized representative’s signature).",
                  },
                ].map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-2.5 rounded-xl border border-line bg-white p-4 text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                    <div>
                      <strong className="text-ink">{item.title}:</strong>{" "}
                      <span className="text-muted">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-line bg-[#FEF08A] p-4">
                <div className="text-sm font-bold text-ink">
                  Send takedown notices to:{" "}
                  <span className="font-extrabold">contact[at]tuition-ed.com</span>
                </div>
                <a
                  href="mailto:contact@tuition-ed.com"
                  className="inline-flex items-center gap-1.5 rounded-lg border-2 border-line bg-white px-3.5 py-1.5 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                >
                  <Mail className="h-3.5 w-3.5 text-[#FF4422]" />
                  <span>contact@tuition-ed.com</span>
                </a>
              </div>
            </section>

            {/* Consequences of Copyright Infringement */}
            <section
              id="consequences"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FF4422]">
                <AlertTriangle className="h-4 w-4" />
                <span>Enforcement</span>
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-ink">
                Consequences of Copyright Infringement
              </h2>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  {
                    title: "Content Removal",
                    desc: "We will expeditiously remove or disable access to content that is the subject of a valid DMCA notice.",
                    bg: "bg-[#FFF4CC]",
                  },
                  {
                    title: "Account Termination",
                    desc: "Users who repeatedly violate our terms of service or engage in copyright infringement may have their accounts terminated.",
                    bg: "bg-cream",
                  },
                  {
                    title: "Legal Liability",
                    desc: "Individuals or entities who knowingly misrepresent copyright infringement may be subject to legal liability.",
                    bg: "bg-[#BAE6FD]/45",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className={`rounded-xl border-2 border-line ${item.bg} p-4`}
                  >
                    <h3 className="text-sm font-extrabold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink/85">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Important Reminders */}
            <section
              id="important-reminders"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-[#ECFCCB] p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-ink">
                <Info className="h-4 w-4" />
                <span>Platform Context</span>
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-ink">
                Important Reminders
              </h2>

              <div className="mt-4 space-y-2.5">
                {[
                  {
                    title: "Tuitioned as a Facilitator",
                    desc: "Tuitioned serves as a platform connecting tutors and students. We cannot guarantee the absolute originality of all user-uploaded content.",
                  },
                  {
                    title: "Third-Party Rights",
                    desc: "Tutors must ensure they have the necessary rights to use any third-party materials (images, videos, texts, etc.) they incorporate into their lessons on tuition-ed.com.",
                  },
                  {
                    title: "Fair Use Guidance",
                    desc: "Tuitioned encourages tutors to familiarize themselves with fair use principles for limited educational use of copyrighted materials.",
                  },
                ].map((row) => (
                  <div
                    key={row.title}
                    className="rounded-xl border border-line bg-white p-4 text-sm"
                  >
                    <strong className="text-ink">{row.title}:</strong>{" "}
                    <span className="text-muted">{row.desc}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Contact Us */}
            <section
              id="contact-dmca"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-dark p-6 text-white shadow-[6px_6px_0_#16130f]"
            >
              <h2 className="text-2xl font-extrabold text-[#FEF08A]">
                Contact Us
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#cfd7d1]">
                For any questions or concerns regarding copyright, intellectual
                property, or this DMCA policy, please reach out through our
                Contact page. Tuitioned values the creativity of our tutors and
                strives to create a respectful environment where their
                intellectual property rights are protected.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-line bg-[#FF4422] px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0_#fff]"
                >
                  <span>Visit Contact Page</span>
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
                  <Link href="/dmca" className="underline hover:text-white">
                    DMCA Policy
                  </Link>
                </li>
                <li>
                  <Link href="/ccpa" className="underline hover:text-white">
                    CCPA Privacy Notice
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
