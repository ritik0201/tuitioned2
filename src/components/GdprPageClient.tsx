"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  FileCheck2,
  Globe,
  Lock,
  Mail,
  MapPin,
  RefreshCw,
  Scale,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const TOC_ITEMS = [
  { id: "who-we-are", label: "1. Who We Are" },
  { id: "scope", label: "2. Scope of This Notice" },
  { id: "categories", label: "3. Categories of Personal Data" },
  { id: "lawful-bases", label: "4. Purposes & Lawful Bases" },
  { id: "gdpr-rights", label: "5. Your Rights Under GDPR" },
  { id: "exercise-rights", label: "6. How to Exercise Your Rights" },
  { id: "international-transfers", label: "7. International Transfers & Retention" },
  { id: "children-complaints", label: "8. Children, Complaints & Contact" },
] as const;

export default function GdprPageClient() {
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
              GDPR Compliance
            </span>
          </nav>

          <div className="max-w-[840px]">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-line bg-gold px-3 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                <Calendar className="h-3.5 w-3.5" />
                Effective Date: 5 March 2024
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                <RefreshCw className="h-3.5 w-3.5" />
                Last Updated: 26 March 2026
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[52px]">
              GDPR{" "}
              <span className="font-serif italic font-normal text-blue">
                Notice
              </span>
            </h1>

            <div className="mt-5 space-y-3 rounded-[18px] border-2 border-line bg-white p-5 shadow-[5px_5px_0_#16130f]">
              <p className="text-[15px] leading-relaxed text-ink">
                This GDPR Notice explains how Tuitioned processes personal data
                in accordance with applicable data protection laws, including
                the General Data Protection Regulation (GDPR) and, where
                applicable, the UK GDPR.
              </p>
              <p className="text-[15px] leading-relaxed text-muted">
                This page is intended to explain your rights, our lawful bases
                for processing, how to exercise your rights, and how we protect
                personal data. For broader information about the personal data
                we collect and how we use it across our services, please see
                our{" "}
                <Link
                  href="/privacy"
                  className="font-bold text-blue underline underline-offset-2"
                >
                  Privacy Policy
                </Link>
                .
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
                  GDPR Sections
                </span>
                <FileCheck2 className="h-4 w-4 text-blue" />
              </div>
              <nav aria-label="GDPR notice sections" className="space-y-1">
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
                  <span>Read Privacy Policy</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/contact-us"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-line bg-[#FF4422] px-3 py-2 text-xs font-bold text-white shadow-[2px_2px_0_#16130f] hover:opacity-95"
                >
                  <span>Submit a GDPR Request</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Policy Clauses */}
          <div className="space-y-6 lg:col-span-8">
            {/* Who We Are */}
            <section
              id="who-we-are"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-lav2 p-6 shadow-[5px_5px_0_#16130f]"
            >
              <h2 className="text-2xl font-extrabold text-ink">Who We Are</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Tuitioned (“Tuitioned,” “we,” “our,” or “us”) provides online
                tutoring services for school-age learners, including K-12
                students. For the purposes of applicable data protection law,
                the data controller is:
              </p>
              <div className="mt-3 rounded-xl border-2 border-line bg-white p-4 text-sm leading-relaxed text-ink">
                <p>
                  <strong>Tuitioned</strong>
                </p>
                <p>Sec -5, Dwarka, New Delhi, 110045</p>
                <p>
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:contact@tuition-ed.com"
                    className="font-bold text-blue underline"
                  >
                    contact@tuition-ed.com
                  </a>
                </p>
                <p>
                  <strong>Contact Page:</strong>{" "}
                  <Link
                    href="/contact-us"
                    className="font-bold text-blue underline"
                  >
                    tuition-ed.com/contact-us
                  </Link>
                </p>
              </div>
            </section>

            {/* Scope */}
            <section
              id="scope"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue">
                <ShieldCheck className="h-4 w-4" />
                <span>Coverage</span>
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-ink">
                Scope of This Notice
              </h2>
              <p className="mt-2 text-sm text-muted">
                This GDPR Notice applies to personal data processed in
                connection with:
              </p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {[
                  "Website visits",
                  "Enquiries and trial lesson requests",
                  "Parent, guardian, and student communications",
                  "Tutor matching and lesson scheduling",
                  "Service delivery and support",
                  "Billing and payment administration",
                  "Marketing communications where permitted",
                  "Analytics, cookies, and related technologies where applicable",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 rounded-xl border border-line bg-cream p-3 text-xs font-semibold text-ink"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#059669]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Categories */}
            <section
              id="categories"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue">
                <Database className="h-4 w-4" />
                <span>Data Processed</span>
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-ink">
                Categories of Personal Data We Process
              </h2>
              <p className="mt-2 text-sm text-muted">
                Depending on how you interact with Tuitioned, we may process the
                following categories of personal data:
              </p>
              <ul className="mt-4 space-y-2 text-sm text-ink">
                {[
                  "Parent or guardian identity and contact details",
                  "Student name, age, grade, curriculum, subject interests, and academic needs",
                  "Booking, scheduling, and lesson information",
                  "Account-related information",
                  "Billing, invoice, and transaction records",
                  "Communications and support requests",
                  "Educational progress notes and service records",
                  "Technical and usage data, such as IP address, browser type, device information, and website activity",
                  "Consent preferences and marketing choices",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-line bg-white p-3.5 text-sm"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-muted">
                For more detailed information about the personal data we
                collect, please refer to our{" "}
                <Link href="/privacy" className="font-bold text-blue underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </section>

            {/* Purposes and Lawful Bases */}
            <section
              id="lawful-bases"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FF4422]">
                <Scale className="h-4 w-4" />
                <span>Lawful Processing</span>
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-ink">
                Purposes and Lawful Bases for Processing
              </h2>
              <p className="mt-2 text-sm text-ink/85">
                We only process personal data where we have a lawful basis to
                do so:
              </p>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border-2 border-line bg-white p-4">
                  <h3 className="text-sm font-extrabold text-ink">
                    1. Contractual Necessity
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    Processing necessary to take steps at your request or
                    perform a contract with you:
                  </p>
                  <ul className="mt-2 space-y-1 text-xs text-ink">
                    {[
                      "Creating and managing accounts",
                      "Responding to service enquiries",
                      "Arranging trial lessons & matching tutors",
                      "Scheduling and delivering tutoring sessions",
                      "Managing lesson records, payments & invoices",
                      "Providing customer support",
                    ].map((row) => (
                      <li key={row} className="flex items-start gap-1.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
                        <span>{row}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border-2 border-line bg-white p-4">
                  <h3 className="text-sm font-extrabold text-ink">
                    2. Legitimate Interests
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    Where necessary for our legitimate interests and not
                    overridden by your rights and freedoms:
                  </p>
                  <ul className="mt-2 space-y-1 text-xs text-ink">
                    {[
                      "Improving services and user experience",
                      "Facilitating efficient tutor-student matching",
                      "Maintaining service quality & internal review",
                      "Preventing fraud, abuse, or unauthorized access",
                      "Handling disputes & enforcing terms",
                      "Business operations, website security & service updates",
                    ].map((row) => (
                      <li key={row} className="flex items-start gap-1.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
                        <span>{row}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border-2 border-line bg-white p-4">
                  <h3 className="text-sm font-extrabold text-ink">
                    3. Consent
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    Where required by law, we rely on consent (withdrawable at
                    any time without affecting prior lawful processing):
                  </p>
                  <ul className="mt-2 space-y-1 text-xs text-ink">
                    {[
                      "Sending certain marketing communications",
                      "Placing non-essential cookies or analytics",
                      "Other optional processing where consent is legally required",
                    ].map((row) => (
                      <li key={row} className="flex items-start gap-1.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#059669]" />
                        <span>{row}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border-2 border-line bg-white p-4">
                  <h3 className="text-sm font-extrabold text-ink">
                    4. Legal Obligation
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    Processing required to comply with legal and regulatory
                    duties:
                  </p>
                  <ul className="mt-2 space-y-1 text-xs text-ink">
                    {[
                      "Tax and accounting requirements",
                      "Legal reporting obligations",
                      "Responding to lawful requests from authorities",
                      "Maintaining records required by applicable law",
                    ].map((row) => (
                      <li key={row} className="flex items-start gap-1.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF4422]" />
                        <span>{row}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Your Rights Under GDPR */}
            <section
              id="gdpr-rights"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-[#ECFCCB] p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-ink">
                <UserCheck className="h-4 w-4" />
                <span>Individual Protections</span>
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-ink">
                Your Rights Under GDPR
              </h2>
              <p className="mt-2 text-sm text-ink/85">
                Subject to applicable law and legal exceptions, you may have the
                following rights regarding your personal data:
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  {
                    title: "Right of Access",
                    desc: "Request confirmation of whether we process your personal data and obtain a copy of that data.",
                  },
                  {
                    title: "Right to Rectification",
                    desc: "Ask us to correct inaccurate or incomplete personal data.",
                  },
                  {
                    title: "Right to Erasure",
                    desc: "Request deletion of your personal data in certain circumstances.",
                  },
                  {
                    title: "Right to Restriction of Processing",
                    desc: "Ask us to restrict how we process your personal data in certain situations.",
                  },
                  {
                    title: "Right to Data Portability",
                    desc: "Request a structured, commonly used, machine-readable copy and ask for transfer where feasible.",
                  },
                  {
                    title: "Right to Object",
                    desc: "Object to processing based on legitimate interests, including direct marketing where applicable.",
                  },
                  {
                    title: "Right to Withdraw Consent",
                    desc: "Where we rely on consent, withdraw it cleanly at any time.",
                  },
                  {
                    title: "Right to Lodge a Complaint",
                    desc: "Lodge a complaint with a supervisory authority if you believe your rights were violated.",
                  },
                ].map((right) => (
                  <div
                    key={right.title}
                    className="rounded-xl border-2 border-line bg-white p-4"
                  >
                    <h3 className="text-sm font-extrabold text-ink">
                      {right.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {right.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Exercise Rights, Verification & Response Time */}
            <section
              id="exercise-rights"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]"
            >
              <h2 className="text-2xl font-extrabold text-ink">
                How to Exercise Your Rights
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                To exercise any data protection rights, email{" "}
                <a
                  href="mailto:contact@tuition-ed.com"
                  className="font-bold text-blue underline"
                >
                  contact@tuition-ed.com
                </a>{" "}
                or visit our{" "}
                <Link
                  href="/contact-us"
                  className="font-bold text-blue underline"
                >
                  Contact Us
                </Link>{" "}
                page. Please clearly describe your request and include details
                needed to verify identity and locate records.
              </p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border-2 border-line bg-cream p-4">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue">
                    <Lock className="h-4 w-4" />
                    <span>Identity Verification</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    We verify your identity before processing certain requests.
                    Where an authorized parent, guardian, or representative acts
                    on someone else’s behalf, we may request evidence of
                    authority.
                  </p>
                </div>
                <div className="rounded-xl border-2 border-line bg-[#BAE6FD]/45 p-4">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-ink">
                    <Clock className="h-4 w-4" />
                    <span>Response Time</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/85">
                    We aim to respond without undue delay and, where applicable,
                    within <strong>one month</strong> of receiving your request
                    (extendable as permitted by law for complex or multiple
                    requests, with clear explanation).
                  </p>
                </div>
              </div>
            </section>

            {/* International Transfers, Retention & Automated Decisions */}
            <section
              id="international-transfers"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f]"
            >
              <h2 className="text-2xl font-extrabold text-ink">
                International Data Transfers, Retention &amp; Automation
              </h2>

              <div className="mt-4 space-y-4">
                <div className="rounded-xl border-2 border-line bg-white p-4">
                  <h3 className="text-base font-extrabold text-ink">
                    International Data Transfers
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Tuitioned may transfer personal data to service providers,
                    partners, or systems outside your country of residence using
                    appropriate legal safeguards:
                  </p>
                  <ul className="mt-2.5 grid gap-2 sm:grid-cols-2 text-xs font-semibold text-ink">
                    {[
                      "Standard Contractual Clauses",
                      "Transfers to adequacy-recognized jurisdictions",
                      "Contractual safeguards with service providers",
                      "Technical & organizational protections",
                    ].map((s) => (
                      <li
                        key={s}
                        className="flex items-center gap-2 rounded-lg border border-line bg-cream px-3 py-2"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#059669]" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border-2 border-line bg-white p-4">
                    <h3 className="text-sm font-extrabold text-ink">
                      Data Retention
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      We retain personal data only as long as necessary to
                      provide services, comply with legal obligations, resolve
                      disputes, and enforce agreements. See our Privacy Policy
                      for general retention practices.
                    </p>
                  </div>
                  <div className="rounded-xl border-2 border-line bg-white p-4">
                    <div className="flex items-center gap-1.5 text-sm font-extrabold text-ink">
                      <Cpu className="h-4 w-4 text-blue" />
                      <h3>Automated Decision-Making</h3>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      Tuitioned does not make legally significant decisions
                      about individuals based solely on automated processing,
                      including profiling, unless stated and permitted by law.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Children, Complaints & Contact */}
            <section
              id="children-complaints"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-dark p-6 text-white shadow-[6px_6px_0_#16130f]"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/15 bg-white/5 p-4">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#A3FF66]">
                    <Users className="h-4 w-4" />
                    <span>Children &amp; Guardian Involvement</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#cfd7d1]">
                    Where required, account creation, lesson bookings, payments,
                    and legally required consents for K-12 students must be
                    provided by a parent or legal guardian. Contact us promptly
                    if data was submitted without guardian involvement.
                  </p>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/5 p-4">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FEF08A]">
                    <ShieldAlert className="h-4 w-4" />
                    <span>Complaints &amp; Regulators</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#cfd7d1]">
                    Please contact us first so we can work to resolve any data
                    handling concern. You also retain the right to lodge a
                    complaint with your local supervisory authority or data
                    protection regulator.
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-white/15 pt-5">
                <h2 className="text-xl font-extrabold text-[#FEF08A]">
                  Contact Information
                </h2>
                <div className="mt-3 space-y-2 text-sm text-[#e4eae5]">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A3FF66]" />
                    <span>
                      <strong>Tuitioned</strong> — Sec -5, Dwarka, New Delhi,
                      110045
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#FEF08A]" />
                    <a
                      href="mailto:contact@tuition-ed.com"
                      className="font-bold text-white underline"
                    >
                      contact@tuition-ed.com
                    </a>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href="/contact-us"
                    className="inline-flex items-center gap-2 rounded-xl border-2 border-line bg-[#FF4422] px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0_#fff]"
                  >
                    <span>Visit Contact Page</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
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
                  <Link href="/gdpr" className="underline hover:text-white">
                    GDPR Notice
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="underline hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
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
                  <Link href="/terms" className="underline hover:text-white">
                    Terms of Service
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
                  <Link
                    href="/complaint-redressal"
                    className="underline hover:text-white"
                  >
                    Complaint Redressal Policy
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
