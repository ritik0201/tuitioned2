"use client";

import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Ban,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  FileCheck2,
  Mail,
  RefreshCw,
  ShieldAlert,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const TOC_ITEMS = [
  { id: "purpose", label: "1. Purpose" },
  { id: "scope", label: "2. Scope" },
  { id: "eligibility", label: "3. Eligibility for Refunds" },
  { id: "non-refundable", label: "4. Non-Refundable Circumstances" },
  { id: "procedure", label: "5. Refund Request Procedure" },
  { id: "refund-method", label: "6. Refund Method" },
  { id: "limitations", label: "7. Limitations" },
  { id: "contact-information", label: "8. Contact Information" },
] as const;

export default function RefundPageClient() {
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
              Refund Policy
            </span>
          </nav>

          <div className="max-w-[820px]">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-line bg-gold px-3 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                <Calendar className="h-3.5 w-3.5" />
                Effective Date: 5 March 2024
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                <RefreshCw className="h-3.5 w-3.5" />
                14-Business-Day Review · Original Payment Method
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[52px]">
              Tuitioned{" "}
              <span className="font-serif italic font-normal text-blue">
                Refund Policy
              </span>
            </h1>

            {/* Quick-Glance SLA Cards */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border-2 border-line bg-white p-4 shadow-[4px_4px_0_#16130f]">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-muted">
                  <Clock className="h-4 w-4 text-[#FF4422]" />
                  <span>Submit Request</span>
                </div>
                <div className="mt-1 text-sm font-bold text-ink">
                  Within 7 calendar days (24h for trial)
                </div>
              </div>
              <div className="rounded-2xl border-2 border-line bg-lav2 p-4 shadow-[4px_4px_0_#16130f]">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-muted">
                  <FileCheck2 className="h-4 w-4 text-blue" />
                  <span>Case Review</span>
                </div>
                <div className="mt-1 text-sm font-bold text-ink">
                  Reviewed within 14 business days
                </div>
              </div>
              <div className="rounded-2xl border-2 border-line bg-[#FFF4CC] p-4 shadow-[4px_4px_0_#16130f]">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-muted">
                  <CreditCard className="h-4 w-4 text-ink" />
                  <span>Processing</span>
                </div>
                <div className="mt-1 text-sm font-bold text-ink">
                  Up to 10 business days to original method
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content with Sticky Table of Contents */}
      <main className="border-b-2 border-line bg-white py-12 lg:py-16">
        <div className="mx-auto grid w-full max-w-[1120px] gap-10 px-5 lg:grid-cols-12">
          {/* Left Sticky Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-[20px] border-2 border-line bg-cream p-5 shadow-[6px_6px_0_#16130f]">
              <div className="mb-3 flex items-center justify-between border-b-2 border-line pb-2.5">
                <span className="text-xs font-extrabold uppercase tracking-wider text-ink">
                  Policy Sections
                </span>
                <FileCheck2 className="h-4 w-4 text-blue" />
              </div>
              <nav aria-label="Refund policy sections" className="space-y-1">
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
                <Link
                  href="/complaint-redressal"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-line bg-[#FEF08A] px-3 py-2 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f] hover:bg-white"
                >
                  <span>Complaint Redressal</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Policy Body */}
          <div className="space-y-6 lg:col-span-8">
            {/* Purpose */}
            <section
              id="purpose"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f]"
            >
              <h2 className="text-2xl font-extrabold text-ink">Purpose</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/90">
                This Refund Policy (“Policy”) outlines the terms and conditions
                under which refunds will be considered for online tutoring
                services provided by Tuitioned (hereinafter referred to as
                “Tuitioned,” “we,” “us” or “our”) through our website,{" "}
                <Link
                  href="/"
                  className="font-bold text-blue underline underline-offset-2"
                >
                  tuition-ed.com
                </Link>
                . This Policy forms a legally binding agreement between
                Tuitioned, the registered tutor providing the service (“Tutor”),
                and the individual or entity purchasing the tutoring services
                (“Consumer”).
              </p>
            </section>

            {/* Scope */}
            <section
              id="scope"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2.5">
                <BookOpen className="h-5 w-5 text-blue" />
                <h2 className="text-2xl font-extrabold text-ink">Scope</h2>
              </div>
              <p className="mt-2.5 text-sm text-muted">
                This Policy applies to all online tutoring services offered by
                Tuitioned, including but not limited to:
              </p>
              <ul className="mt-3 grid gap-2 text-sm font-semibold text-ink sm:grid-cols-2">
                {[
                  "One-on-one tutoring sessions",
                  "Group tutoring sessions",
                  "Subject-specific packages",
                  "Test preparation services",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 rounded-lg border border-line/15 bg-cream px-3 py-2"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Eligibility for Refunds */}
            <section
              id="eligibility"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-[#ECFCCB] p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-[#059669]" />
                <h2 className="text-2xl font-extrabold text-ink">
                  Eligibility for Refunds
                </h2>
              </div>
              <p className="mt-2 text-sm text-ink/85">
                Tuitioned understands that unforeseen circumstances may arise.
                Refunds may be considered under the following conditions:
              </p>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl border-2 border-line bg-white p-4">
                  <h3 className="text-base font-extrabold text-ink">
                    Technical Difficulties
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    If the Consumer experiences persistent technical difficulties
                    (e.g., audio/video issues, platform malfunctions) that
                    significantly disrupt the tutoring session, and these issues
                    cannot be resolved within a reasonable timeframe, a refund
                    may be granted. The Consumer must provide documented
                    evidence of the technical issues.
                  </p>
                </div>

                <div className="rounded-xl border-2 border-line bg-white p-4">
                  <h3 className="text-base font-extrabold text-ink">
                    Tutor Unavailability
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    If a scheduled tutoring session is canceled by the Tutor due
                    to unforeseen circumstances, and a suitable replacement Tutor
                    cannot be arranged within a reasonable timeframe, a full
                    refund for the canceled session may be considered.
                  </p>
                </div>

                <div className="rounded-xl border-2 border-line bg-white p-4">
                  <h3 className="text-base font-extrabold text-ink">
                    Trial Session Dissatisfaction
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    If the Consumer is not satisfied with the initial trial
                    session, they may request a refund within{" "}
                    <strong className="text-ink">24 hours</strong> of the
                    session’s completion.
                  </p>
                </div>
              </div>
            </section>

            {/* Non-Refundable Circumstances */}
            <section
              id="non-refundable"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-lav2 p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2.5">
                <Ban className="h-5 w-5 text-[#FF4422]" />
                <h2 className="text-2xl font-extrabold text-ink">
                  Non-Refundable Circumstances
                </h2>
              </div>
              <p className="mt-2 text-sm text-ink/85">
                Refunds will generally not be granted in the following
                situations:
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border-2 border-line bg-white p-4">
                  <h3 className="text-sm font-extrabold text-ink">
                    Change of Mind
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Once the Consumer agrees to the terms of service and
                    initiates payment beyond the single trial session, refunds
                    will not be provided if the Consumer simply changes their
                    mind about the tutoring services.
                  </p>
                </div>

                <div className="rounded-xl border-2 border-line bg-white p-4">
                  <h3 className="text-sm font-extrabold text-ink">
                    Partial Session Completion
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    If a tutoring session has been partially completed, a
                    pro-rated refund will not be issued.
                  </p>
                </div>

                <div className="rounded-xl border-2 border-line bg-white p-4">
                  <h3 className="text-sm font-extrabold text-ink">
                    Consumer Caused Issues
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Refunds will not be granted for technical difficulties
                    caused by the Consumer’s equipment, internet connection, or
                    lack of familiarity with the online tutoring platform.
                  </p>
                </div>

                <div className="rounded-xl border-2 border-line bg-white p-4">
                  <h3 className="text-sm font-extrabold text-ink">
                    Missed Sessions
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    If the Consumer misses a scheduled session without providing
                    adequate notice (as outlined in the Cancellation Policy), a
                    refund will not be granted.
                  </p>
                </div>
              </div>
            </section>

            {/* Refund Request Procedure */}
            <section
              id="procedure"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]"
            >
              <h2 className="text-2xl font-extrabold text-ink">
                Refund Request Procedure
              </h2>

              <div className="mt-4 space-y-4">
                <div className="rounded-xl border-2 border-line bg-cream p-5">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="rounded-full border border-line bg-[#FEF08A] px-2.5 py-0.5 text-xs font-extrabold text-ink">
                      Step 1
                    </span>
                    <h3 className="text-lg font-extrabold text-ink">
                      Notification
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted">
                    Consumers must submit a refund request in writing to{" "}
                    <a
                      href="mailto:support@tuition-ed.com"
                      className="font-bold text-blue underline"
                    >
                      support@tuition-ed.com
                    </a>{" "}
                    (or{" "}
                    <a
                      href="mailto:contact@tuition-ed.com"
                      className="font-bold text-blue underline"
                    >
                      contact@tuition-ed.com
                    </a>
                    ) within{" "}
                    <strong className="text-ink">
                      seven (7) calendar days
                    </strong>{" "}
                    of the incident that gives rise to the request. Requests
                    must include:
                  </p>
                  <ul className="mt-2.5 space-y-1 pl-5 text-sm font-semibold text-ink list-disc">
                    <li>Consumer’s name and contact information</li>
                    <li>Tutor’s name</li>
                    <li>Date and time of the tutoring session</li>
                    <li>
                      Detailed description of the reason for the refund request
                    </li>
                    <li>
                      Any supporting documentation (e.g., screenshots, error
                      logs)
                    </li>
                  </ul>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border-2 border-line bg-lav2 p-4">
                    <span className="inline-block rounded-full border border-line bg-white px-2.5 py-0.5 text-xs font-extrabold text-ink">
                      Step 2
                    </span>
                    <h3 className="mt-2 text-base font-extrabold text-ink">
                      Review
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/85">
                      Tuitioned will review all refund requests on a
                      case-by-case basis within 14 business days of the request
                      being received. Tuitioned reserves the right to request
                      additional information or documentation to support the
                      refund request.
                    </p>
                  </div>

                  <div className="rounded-xl border-2 border-line bg-[#FFF4CC] p-4">
                    <span className="inline-block rounded-full border border-line bg-white px-2.5 py-0.5 text-xs font-extrabold text-ink">
                      Step 3
                    </span>
                    <h3 className="mt-2 text-base font-extrabold text-ink">
                      Decision
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/85">
                      Tuitioned will communicate the decision regarding the
                      refund request to the Consumer in writing. If a refund is
                      approved, the method of refund and expected timeline will
                      be provided.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Refund Method & Limitations */}
            <div className="grid gap-6 md:grid-cols-2">
              <section
                id="refund-method"
                className="scroll-mt-24 rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f]"
              >
                <div className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-ink" />
                  <h2 className="text-xl font-extrabold text-ink">
                    Refund Method
                  </h2>
                </div>
                <ul className="mt-3 space-y-2 pl-4 text-sm font-medium text-ink list-disc">
                  <li>
                    Approved refunds will be processed back to the Consumer’s
                    original payment method.
                  </li>
                  <li>
                    Refunds may take up to 10 business days to appear in the
                    Consumer’s account, depending on the financial institution.
                  </li>
                </ul>
              </section>

              <section
                id="limitations"
                className="scroll-mt-24 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]"
              >
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-[#FF4422]" />
                  <h2 className="text-xl font-extrabold text-ink">
                    Limitations
                  </h2>
                </div>
                <ul className="mt-3 space-y-2 pl-4 text-sm font-medium text-muted list-disc">
                  <li>
                    Tuitioned reserves the right to deny any refund request that
                    it deems unreasonable or fraudulent.
                  </li>
                  <li>
                    Tuitioned may modify this Refund Policy at any time. The
                    updated Policy will be posted on the tuition-ed.com website,
                    and Consumers are responsible for reviewing the Policy
                    regularly.
                  </li>
                  <li>
                    This Policy does not supersede any additional terms and
                    conditions that may be outlined in a separate agreement
                    between Tuitioned and the Consumer.
                  </li>
                </ul>
              </section>
            </div>

            {/* Contact Information */}
            <section
              id="contact-information"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-dark p-6 text-white shadow-[6px_6px_0_#16130f]"
            >
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="h-5 w-5 text-[#FEF08A]" />
                <h2 className="text-2xl font-extrabold text-[#FEF08A]">
                  Contact Information
                </h2>
              </div>
              <p className="mt-2.5 text-sm text-[#cfd7d1]">
                If you have any questions about this Refund Policy, please visit
                our Contact Us page or email our support team directly.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-line bg-[#FF4422] px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0_#fff]"
                >
                  <span>Visit Contact Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="mailto:support@tuition-ed.com"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-line bg-white px-5 py-2.5 text-sm font-bold text-ink shadow-[3px_3px_0_#FEF08A]"
                >
                  <Mail className="h-4 w-4 text-blue" />
                  <span>support@tuition-ed.com</span>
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
                Live one-to-one online tutoring across K-12 Math, Science,
                English, Languages, and international curricula.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Legal &amp; Policies</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/refund" className="underline hover:text-white">
                    Refund Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="underline hover:text-white">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="underline hover:text-white">
                    Privacy Policy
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
                  <Link href="/tutors" className="underline hover:text-white">
                    Our Tutors
                  </Link>
                </li>
                <li>
                  <Link href="/reviews" className="underline hover:text-white">
                    Tuitioned Reviews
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
                  <a
                    href="mailto:support@tuition-ed.com"
                    className="underline hover:text-white"
                  >
                    support@tuition-ed.com
                  </a>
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
