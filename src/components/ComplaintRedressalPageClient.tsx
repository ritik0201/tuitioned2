"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  FileText,
  GraduationCap,
  Lock,
  Mail,
  MailCheck,
  RefreshCw,
  RotateCcw,
  Scale,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const MARQUEE_ITEMS = [
  "TUITIONED COMPLAINT REDRESSAL POLICY",
  "EFFECTIVE DATE: 5 MARCH 2024",
  "48-HOUR ACKNOWLEDGMENT",
  "15 BUSINESS DAYS TARGET RESOLUTION",
  "PAYMENT DISPUTES",
  "QUALITY OF SERVICE",
  "REFUND REQUESTS",
  "PRIVACY & DATA PROTECTION",
  "SENIOR ESCALATION REVIEW",
];

const SCOPE_ITEMS = [
  {
    title: "Payment Disputes",
    description:
      "Any disagreements related to billing, charges, or payments.",
    icon: CreditCard,
    cardBg: "bg-white",
    badgeBg: "bg-[#FEF08A]",
  },
  {
    title: "Quality of Service",
    description:
      "Concerns regarding the tutoring services provided, including tutor performance.",
    icon: GraduationCap,
    cardBg: "bg-lav2",
    badgeBg: "bg-lav",
  },
  {
    title: "Refund Requests",
    description: "Requests for refunds based on our refund policy.",
    icon: RotateCcw,
    cardBg: "bg-[#FFF4CC]",
    badgeBg: "bg-gold",
  },
  {
    title: "Privacy Concerns and Data Protection Issues",
    description:
      "Any issues related to the handling, protection, and use of personal information.",
    icon: ShieldCheck,
    cardBg: "bg-[#ECFCCB]",
    badgeBg: "bg-[#A3FF66]",
  },
] as const;

const SUBMISSION_STEPS = [
  {
    step: "01",
    title: "Contact Us",
    detail:
      "Submit your complaint via our dedicated email address (support@tuition-ed.com) or through the online form available on our website.",
    accent: "bg-lav",
  },
  {
    step: "02",
    title: "Provide Detailed Information",
    detail:
      "Include your name, contact details, a detailed description of the issue, and any relevant documentation that could support your complaint (e.g., receipts, email correspondence).",
    accent: "bg-[#FEF08A]",
  },
  {
    step: "03",
    title: "Submit",
    detail:
      "Once you have compiled all necessary information, submit your complaint through the chosen method.",
    accent: "bg-[#A3FF66]",
  },
] as const;

const HANDLING_PROCESS = [
  {
    step: "01",
    title: "Acknowledgment of Receipt",
    badge: "Within 48 Hours",
    description:
      "You will receive an acknowledgment of your complaint within 48 hours, confirming that we have started the review process.",
    icon: MailCheck,
    bg: "bg-white",
    pillBg: "bg-[#A3FF66]",
  },
  {
    step: "02",
    title: "Investigation",
    badge: "Thorough Review",
    description:
      "Our team will thoroughly investigate your complaint, which may involve contacting you for further information.",
    icon: Search,
    bg: "bg-lav2",
    pillBg: "bg-lav",
  },
  {
    step: "03",
    title: "Resolution",
    badge: "15 Business Days",
    description:
      "We aim to resolve complaints within 15 business days. You will be informed of the decision and any actions taken.",
    icon: CheckCircle2,
    bg: "bg-[#FFF4CC]",
    pillBg: "bg-gold",
  },
  {
    step: "04",
    title: "Timeframe",
    badge: "Progress Updates",
    description:
      "While we strive to resolve issues promptly, complex cases may require additional time. We will keep you updated on the progress.",
    icon: Clock,
    bg: "bg-white",
    pillBg: "bg-[#BAE6FD]",
  },
] as const;

export default function ComplaintRedressalPageClient() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [category, setCategory] = useState("Payment Disputes");
  const [reference, setReference] = useState("");
  const [details, setDetails] = useState("");
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedTicket(`TED-${randomCode}`);
  };

  const resetForm = () => {
    setSubmittedTicket(null);
    setName("");
    setContact("");
    setCategory("Payment Disputes");
    setReference("");
    setDetails("");
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />

      {/* Breadcrumb & Hero Section */}
      <section className="border-b-2 border-line bg-cream py-12 lg:py-16">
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
              Complaint Redressal Policy
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="mb-4 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-line bg-gold px-3 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                  <Calendar className="h-3.5 w-3.5" />
                  Effective Date: 5 March 2024
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                  <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
                  48h Acknowledgment · 15-Day Target
                </span>
              </div>

              <h1 className="text-4xl font-bold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[54px]">
                Tuitioned{" "}
                <span className="font-serif italic font-normal text-blue">
                  Complaint Redressal
                </span>{" "}
                Policy
              </h1>

              <div className="mt-5 rounded-[18px] border-2 border-line bg-white p-5 shadow-[5px_5px_0_#16130f]">
                <div className="mb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-muted">
                  Introduction
                </div>
                <p className="text-[15px] leading-relaxed text-ink">
                  Welcome to Tuitioned (
                  <Link
                    href="/"
                    className="font-bold text-blue underline underline-offset-2"
                  >
                    tuition-ed.com
                  </Link>
                  ), where we are dedicated to providing exceptional online
                  tutoring services across the country. We understand that
                  despite our best efforts, there may be times when our services
                  might not meet your expectations. This Complaint Redressal
                  Page is designed to guide you through the process of raising
                  concerns or complaints, ensuring they are addressed promptly
                  and effectively. At Tuitioned, we value your feedback as it
                  helps us improve and serve you better.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <a
                  href="#submit-complaint"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-line bg-[#FF4422] px-5 py-3 text-sm font-bold text-white shadow-[4px_4px_0_#16130f] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#16130f]"
                >
                  <span>Submit a Complaint</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="mailto:support@tuition-ed.com"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-line bg-white px-5 py-3 text-sm font-bold text-ink shadow-[4px_4px_0_#16130f] transition hover:bg-lav"
                >
                  <Mail className="h-4 w-4 text-blue" />
                  <span>support@tuition-ed.com</span>
                </a>
              </div>

              {/* SLA Quick Stats */}
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border-2 border-line bg-white px-3.5 py-2.5 shadow-[3px_3px_0_#16130f]">
                  <div className="text-lg font-extrabold text-ink">48 Hours</div>
                  <div className="text-[11.5px] font-semibold text-muted">
                    Receipt acknowledgment
                  </div>
                </div>
                <div className="rounded-xl border-2 border-line bg-lav2 px-3.5 py-2.5 shadow-[3px_3px_0_#16130f]">
                  <div className="text-lg font-extrabold text-ink">
                    15 Bus. Days
                  </div>
                  <div className="text-[11.5px] font-semibold text-muted">
                    Target resolution window
                  </div>
                </div>
                <div className="rounded-xl border-2 border-line bg-[#FFF4CC] px-3.5 py-2.5 shadow-[3px_3px_0_#16130f]">
                  <div className="text-lg font-extrabold text-ink">
                    Senior Review
                  </div>
                  <div className="text-[11.5px] font-semibold text-muted">
                    Fair escalation committee
                  </div>
                </div>
              </div>
            </div>

            {/* Right Editorial Support Card */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="overflow-hidden rounded-[22px] border-2 border-line bg-white shadow-[8px_8px_0_#16130f]"
              >
                <div className="flex items-center justify-between border-b-2 border-line bg-lav2 px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full border border-line bg-[#FF4422]" />
                    <span className="h-2.5 w-2.5 rounded-full border border-line bg-gold" />
                    <span className="h-2.5 w-2.5 rounded-full border border-line bg-[#A3FF66]" />
                  </div>
                  <span className="rounded-full border border-line bg-white px-2.5 py-0.5 text-[10.5px] font-extrabold text-ink">
                    Tuitioned Redressal Desk
                  </span>
                </div>
                <div className="bg-cream p-3">
                  <div className="overflow-hidden rounded-xl border-2 border-line bg-cream">
                    <img
                      src="/illustrations/complaint-redressal.jpg"
                      alt="Tuitioned Complaint Redressal Support Desk"
                      className="block h-auto w-full object-cover"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between border-t-2 border-line bg-white px-4 py-3 text-xs font-bold">
                  <span className="flex items-center gap-1.5 text-ink">
                    <ShieldCheck className="h-4 w-4 text-[#059669]" />
                    Dedicated Review &amp; Resolution
                  </span>
                  <span className="rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[11px] font-extrabold">
                    #StudentFirst
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Ticker Marquee */}
      <div className="ribbon" aria-hidden="true">
        <div>
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`}>{item}</span>
          ))}
        </div>
      </div>

      {/* Scope of the Complaint Redressal Mechanism */}
      <section id="scope" className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[740px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Policy Coverage
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
              Scope of the{" "}
              <span className="font-serif italic font-normal">
                Complaint Redressal
              </span>{" "}
              Mechanism
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
              Our Complaint Redressal Mechanism is comprehensive, covering a wide
              range of issues including, but not limited to:
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {SCOPE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex items-start gap-4 rounded-[18px] border-2 border-line ${item.cardBg} p-6 shadow-[5px_5px_0_#16130f] transition hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#16130f]`}
                >
                  <div
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border-2 border-line ${item.badgeBg} shadow-[2px_2px_0_#16130f]`}
                  >
                    <Icon className="h-5 w-5 text-ink" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold tracking-tight text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How to Submit a Complaint + Interactive Form */}
      <section
        id="submit-complaint"
        className="border-b-2 border-line bg-cream py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Left: 3 Submission Steps */}
            <div className="lg:col-span-5">
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Raise a Concern
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                How to{" "}
                <span className="font-serif italic font-normal">Submit</span> a
                Complaint
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
                To ensure your complaint is addressed efficiently, please follow
                these steps:
              </p>

              <div className="mt-6 space-y-4">
                {SUBMISSION_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl border-2 border-line bg-white p-4.5 shadow-[4px_4px_0_#16130f]"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-line ${item.accent} text-xs font-extrabold text-ink shadow-[1.5px_1.5px_0_#16130f]`}
                      >
                        {item.step}
                      </span>
                      <h3 className="text-base font-extrabold text-ink">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border-2 border-line bg-lav2 p-4 shadow-[4px_4px_0_#16130f]">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-ink">
                  <Mail className="h-4 w-4 text-blue" />
                  Dedicated Support Email
                </div>
                <a
                  href="mailto:support@tuition-ed.com"
                  className="mt-1 inline-block text-base font-extrabold text-blue underline underline-offset-2"
                >
                  support@tuition-ed.com
                </a>
                <p className="mt-1 text-xs font-medium text-muted">
                  Attach receipts or email correspondence when submitting by
                  email for faster verification.
                </p>
              </div>
            </div>

            {/* Right: Online Complaint Form */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-[22px] border-2 border-line bg-white shadow-[8px_8px_0_#16130f]">
                <div className="flex items-center justify-between border-b-2 border-line bg-[#FEF08A] px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-ink" />
                    <span className="text-sm font-extrabold text-ink">
                      Online Complaint Submission Form
                    </span>
                  </div>
                  <span className="rounded-full border border-line bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
                    48h Response SLA
                  </span>
                </div>

                {submittedTicket ? (
                  <div className="p-8 text-center">
                    <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border-2 border-line bg-[#A3FF66] shadow-[3px_3px_0_#16130f]">
                      <CheckCircle2 className="h-7 w-7 text-ink" />
                    </div>
                    <h3 className="mt-4 text-2xl font-extrabold text-ink">
                      Complaint Logged ({submittedTicket})
                    </h3>
                    <p className="mx-auto mt-2 max-w-[460px] text-sm leading-relaxed text-muted">
                      Thank you, <strong className="text-ink">{name}</strong>.
                      You will receive an acknowledgment within{" "}
                      <strong className="text-ink">48 hours</strong>, and our
                      team aims to resolve your concern within{" "}
                      <strong className="text-ink">15 business days</strong>. If
                      you have receipts or screenshots to attach, please also
                      forward them to{" "}
                      <a
                        href="mailto:support@tuition-ed.com"
                        className="font-bold text-blue underline"
                      >
                        support@tuition-ed.com
                      </a>{" "}
                      quoting <strong className="text-ink">{submittedTicket}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-line bg-cream px-4 py-2.5 text-sm font-bold text-ink shadow-[3px_3px_0_#16130f] transition hover:bg-lav"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 p-6 sm:p-7">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="complaint-name"
                          className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-ink"
                        >
                          Full Name *
                        </label>
                        <input
                          id="complaint-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Parent or student name"
                          className="w-full rounded-xl border-2 border-line bg-cream px-3.5 py-2.5 text-sm font-semibold text-ink placeholder:text-muted focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="complaint-contact"
                          className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-ink"
                        >
                          Email or Phone Number *
                        </label>
                        <input
                          id="complaint-contact"
                          type="text"
                          required
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="you@example.com / +1..."
                          className="w-full rounded-xl border-2 border-line bg-cream px-3.5 py-2.5 text-sm font-semibold text-ink placeholder:text-muted focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="complaint-category"
                          className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-ink"
                        >
                          Complaint Category *
                        </label>
                        <select
                          id="complaint-category"
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full rounded-xl border-2 border-line bg-cream px-3.5 py-2.5 text-sm font-semibold text-ink focus:bg-white focus:outline-none"
                        >
                          <option value="Payment Disputes">
                            Payment Disputes
                          </option>
                          <option value="Quality of Service">
                            Quality of Service
                          </option>
                          <option value="Refund Requests">
                            Refund Requests
                          </option>
                          <option value="Privacy Concerns and Data Protection Issues">
                            Privacy Concerns &amp; Data Protection
                          </option>
                          <option value="Other Concern">Other Concern</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="complaint-ref"
                          className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-ink"
                        >
                          Receipt / Booking Ref (Optional)
                        </label>
                        <input
                          id="complaint-ref"
                          type="text"
                          value={reference}
                          onChange={(e) => setReference(e.target.value)}
                          placeholder="e.g. Receipt #INV-1042"
                          className="w-full rounded-xl border-2 border-line bg-cream px-3.5 py-2.5 text-sm font-semibold text-ink placeholder:text-muted focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="complaint-details"
                        className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-ink"
                      >
                        Detailed Description &amp; Supporting Context *
                      </label>
                      <textarea
                        id="complaint-details"
                        required
                        rows={4}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder="Describe the issue clearly along with dates, session details, or relevant email correspondence..."
                        className="w-full rounded-xl border-2 border-line bg-cream px-3.5 py-2.5 text-sm font-semibold text-ink placeholder:text-muted focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col justify-between gap-3 pt-1 sm:flex-row sm:items-center">
                      <p className="text-xs font-medium text-muted">
                        Need to attach files? Send documents to{" "}
                        <a
                          href="mailto:support@tuition-ed.com"
                          className="font-bold text-ink underline"
                        >
                          support@tuition-ed.com
                        </a>
                        .
                      </p>
                      <button
                        type="submit"
                        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-line bg-[#FF4422] px-5 py-3 text-sm font-bold text-white shadow-[4px_4px_0_#16130f] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#16130f]"
                      >
                        <Send className="h-4 w-4" />
                        <span>Submit Complaint</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complaint Handling Process */}
      <section id="process" className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Step-by-Step Resolution
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]">
                Complaint{" "}
                <span className="font-serif italic font-normal">
                  Handling Process
                </span>
              </h2>
            </div>
            <p className="max-w-[420px] text-[15px] text-muted">
              Upon receiving your complaint, we follow a structured process to
              resolve it fairly and transparently:
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HANDLING_PROCESS.map((stage) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.step}
                  className={`flex flex-col rounded-[18px] border-2 border-line ${stage.bg} p-5 shadow-[5px_5px_0_#16130f]`}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="rounded-full border-[1.5px] border-line bg-white px-2.5 py-0.5 text-xs font-extrabold text-ink shadow-[1.5px_1.5px_0_#16130f]">
                      Step {stage.step}
                    </span>
                    <span
                      className={`rounded-full border-[1.5px] border-line ${stage.pillBg} px-2.5 py-0.5 text-[10.5px] font-extrabold text-ink`}
                    >
                      {stage.badge}
                    </span>
                  </div>
                  <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl border-2 border-line bg-cream">
                    <Icon className="h-5 w-5 text-ink" />
                  </div>
                  <h3 className="text-lg font-extrabold leading-snug text-ink">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {stage.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Escalation, Legal Rights, Privacy & Updates */}
      <section className="border-b-2 border-line bg-lav2/70 py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="mb-10 max-w-[680px]">
            <div className="mb-2 text-[12px] font-extrabold uppercase tracking-widest text-muted">
              Safeguards &amp; Accountability
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Escalation, Rights &amp;{" "}
              <span className="font-serif italic font-normal">
                Data Protection
              </span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {/* Escalation Procedures */}
            <div className="rounded-[18px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]">
              <div className="mb-3 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl border-2 border-line bg-[#FF4422] text-white shadow-[2px_2px_0_#16130f]">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
                <h3 className="text-xl font-extrabold text-ink">
                  Escalation Procedures
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                If you are not satisfied with the resolution provided, you can
                request an escalation. Your complaint will be reviewed by a
                senior member of our team or a dedicated committee, who will
                reassess the issue and provide a final resolution.
              </p>
            </div>

            {/* Legal Rights and Remedies */}
            <div className="rounded-[18px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]">
              <div className="mb-3 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl border-2 border-line bg-gold text-ink shadow-[2px_2px_0_#16130f]">
                  <Scale className="h-5 w-5" />
                </span>
                <h3 className="text-xl font-extrabold text-ink">
                  Legal Rights and Remedies
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                We wish to remind you that utilizing our internal complaint
                redressal mechanism does not restrict your legal rights or
                remedies. You retain the right to seek external legal advice or
                pursue other avenues of dispute resolution at any time.
              </p>
            </div>

            {/* Data Protection and Privacy */}
            <div className="rounded-[18px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]">
              <div className="mb-3 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl border-2 border-line bg-[#A3FF66] text-ink shadow-[2px_2px_0_#16130f]">
                  <Lock className="h-5 w-5" />
                </span>
                <h3 className="text-xl font-extrabold text-ink">
                  Data Protection and Privacy
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                Your privacy is of utmost importance to us. All personal
                information provided during the complaint process will be handled
                in strict accordance with our{" "}
                <Link
                  href="/privacy"
                  className="font-bold text-blue underline underline-offset-2"
                >
                  Privacy Policy
                </Link>{" "}
                and relevant data protection laws, ensuring your data is
                protected and used appropriately.
              </p>
            </div>

            {/* Updates and Amendments */}
            <div className="rounded-[18px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]">
              <div className="mb-3 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl border-2 border-line bg-lav text-ink shadow-[2px_2px_0_#16130f]">
                  <RefreshCw className="h-5 w-5" />
                </span>
                <h3 className="text-xl font-extrabold text-ink">
                  Updates and Amendments
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                Our Complaint Redressal Policy is subject to periodic review and
                amendments. Any changes will be updated on this page and, where
                appropriate, notified to you via email or our website.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information & Conclusion Closing Band */}
      <section className="bg-graph-paper-blue relative overflow-hidden py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[920px] px-5">
          <div className="overflow-hidden rounded-[22px] border-2 border-line bg-white shadow-[10px_10px_0_#16130f]">
            <div className="flex items-center justify-between border-b-2 border-line bg-cream px-5 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full border border-line bg-[#FF4422]" />
                <span className="h-3 w-3 rounded-full border border-line bg-[#FEF08A]" />
                <span className="h-3 w-3 rounded-full border border-line bg-[#A3FF66]" />
              </div>
              <span className="rounded-md border border-line bg-white px-3 py-0.5 text-[11px] font-bold text-ink">
                Contact &amp; Commitment
              </span>
            </div>

            <div className="space-y-6 p-6 sm:p-10">
              <div className="rounded-2xl border-2 border-line bg-[#FFF4CC] p-5 shadow-[4px_4px_0_#16130f]">
                <h2 className="text-xl font-extrabold text-ink">
                  Contact Information
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  For any complaints or inquiries, contact our Complaint
                  Redressal Team via{" "}
                  <a
                    href="mailto:support@tuition-ed.com"
                    className="font-extrabold text-blue underline underline-offset-2"
                  >
                    support@tuition-ed.com
                  </a>{" "}
                  or visit our{" "}
                  <Link
                    href="/contact-us"
                    className="inline-flex items-center gap-1 font-extrabold text-blue underline underline-offset-2"
                  >
                    Contact Us page
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  .
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  Conclusion:{" "}
                  <span className="font-serif italic font-normal">
                    Our Promise to Every Family
                  </span>
                </h2>
                <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
                  At Tuitioned, we are committed to ensuring your satisfaction
                  with our services. Your feedback is invaluable to us as it
                  helps us to continually improve and provide the best possible
                  online tutoring experience. We encourage you to reach out with
                  any concerns, and we promise to address them with the
                  seriousness and attention they deserve.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-line bg-[#FF4422] px-5 py-3 text-sm font-bold text-white shadow-[4px_4px_0_#16130f] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#16130f]"
                >
                  <span>Visit Contact Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="mailto:support@tuition-ed.com"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-line bg-lav px-5 py-3 text-sm font-bold text-ink shadow-[4px_4px_0_#16130f] transition hover:bg-white"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email Support Team</span>
                </a>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-line bg-white px-5 py-3 text-sm font-bold text-ink shadow-[4px_4px_0_#16130f] transition hover:bg-cream"
                >
                  <span>Back to Home</span>
                </Link>
              </div>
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
                Live one-to-one online tutoring for K-12 students across the US,
                UK, India, Canada, Australia, and beyond.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Programs</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/math" className="underline hover:text-white">
                    Online Math Tutoring
                  </Link>
                </li>
                <li>
                  <Link href="/science" className="underline hover:text-white">
                    Online Science Tutoring
                  </Link>
                </li>
                <li>
                  <Link href="/english" className="underline hover:text-white">
                    Online English Tutoring
                  </Link>
                </li>
                <li>
                  <Link
                    href="/us-curriculum"
                    className="underline hover:text-white"
                  >
                    US K-12 Curriculum Guide
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Support</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/complaint-redressal"
                    className="underline hover:text-white"
                  >
                    Complaint Redressal Policy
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
                <li>
                  <Link href="/contact-us" className="underline hover:text-white">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Policies</h4>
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
                  <Link href="/#demo" className="underline hover:text-white">
                    Book Free Demo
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
