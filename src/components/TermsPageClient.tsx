"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Ban,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  FileCheck2,
  Gavel,
  Mail,
  MapPin,
  RefreshCw,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Video,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const TOC_ITEMS = [
  { id: "introduction", label: "1. Introduction" },
  { id: "services", label: "2. Services" },
  { id: "eligibility", label: "3. Eligibility" },
  { id: "trial-lessons", label: "4. Trial Lessons" },
  { id: "fees-payments", label: "5. Fees and Payments" },
  { id: "scheduling", label: "6. Scheduling & Cancellation" },
  { id: "refunds", label: "7. Refunds" },
  { id: "lesson-recordings", label: "8. Lesson Recordings" },
  { id: "user-conduct", label: "9. User Conduct" },
  { id: "intellectual-property", label: "10. Intellectual Property" },
  { id: "disclaimer", label: "11. Disclaimer of Warranties" },
  { id: "liability", label: "12. Limitation of Liability" },
  { id: "termination", label: "13. Termination" },
  { id: "governing-law", label: "14. Governing Law" },
  { id: "changes", label: "15. Changes to These Terms" },
  { id: "related-policies", label: "16. Related Policies" },
  { id: "contact-information", label: "17. Contact Information" },
] as const;

export default function TermsPageClient() {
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
              Terms of Service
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
                Last Updated: 26 March 2026
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[52px]">
              Terms of Service –{" "}
              <span className="font-serif italic font-normal text-blue">
                Tuitioned
              </span>{" "}
              <span className="text-2xl font-bold text-muted sm:text-3xl">
                (tuition-ed.com)
              </span>
            </h1>

            {/* Key Quick-Glance Highlights */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border-2 border-line bg-white p-4 shadow-[4px_4px_0_#16130f]">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-muted">
                  <UserCheck className="h-4 w-4 text-blue" />
                  <span>Eligibility</span>
                </div>
                <div className="mt-1 text-sm font-bold text-ink">
                  Parent/guardian booking required for students under 18
                </div>
              </div>
              <div className="rounded-2xl border-2 border-line bg-lav2 p-4 shadow-[4px_4px_0_#16130f]">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-muted">
                  <Clock className="h-4 w-4 text-[#FF4422]" />
                  <span>Rescheduling</span>
                </div>
                <div className="mt-1 text-sm font-bold text-ink">
                  24 hours&apos; notice before scheduled lesson time
                </div>
              </div>
              <div className="rounded-2xl border-2 border-line bg-[#FFF4CC] p-4 shadow-[4px_4px_0_#16130f]">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-muted">
                  <Scale className="h-4 w-4 text-ink" />
                  <span>Jurisdiction</span>
                </div>
                <div className="mt-1 text-sm font-bold text-ink">
                  Laws of India · Courts of Delhi, India
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content with Sticky Table of Contents */}
      <main className="border-b-2 border-line bg-white py-12 lg:py-16">
        <div className="mx-auto grid w-full max-w-[1120px] gap-10 px-5 lg:grid-cols-12">
          {/* Left Sticky Sidebar Navigation */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-[20px] border-2 border-line bg-cream p-5 shadow-[6px_6px_0_#16130f]">
              <div className="mb-3 flex items-center justify-between border-b-2 border-line pb-2.5">
                <span className="text-xs font-extrabold uppercase tracking-wider text-ink">
                  Table of Contents
                </span>
                <FileCheck2 className="h-4 w-4 text-blue" />
              </div>
              <nav aria-label="Terms sections" className="space-y-1">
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
              <div className="mt-4 border-t-2 border-line pt-3">
                <Link
                  href="/contact-us"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-line bg-[#FF4422] px-3 py-2 text-xs font-bold text-white shadow-[2.5px_2.5px_0_#16130f]"
                >
                  <span>Questions? Contact Us</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Policy Clauses */}
          <div className="space-y-6 lg:col-span-8">
            {/* Introduction */}
            <section
              id="introduction"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f]"
            >
              <h2 className="text-2xl font-extrabold text-ink">Introduction</h2>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink/90">
                <p>
                  These Terms of Service (“Terms”) govern your access to and use
                  of the Tuitioned website and services. By using Tuitioned,
                  requesting a trial class, booking lessons, purchasing tutoring
                  services, or otherwise interacting with our platform, you
                  agree to be bound by these Terms.
                </p>
                <p>
                  In these Terms, “Tuitioned,” “we,” “us,” and “our” refer to
                  Tuitioned. “You” refers to the parent, legal guardian,
                  student, or other user accessing or using our services.
                </p>
                <p className="font-semibold text-ink">
                  If you do not agree to these Terms, please do not use our
                  website or services.
                </p>
              </div>
            </section>

            {/* Services */}
            <section
              id="services"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2.5">
                <BookOpen className="h-5 w-5 text-blue" />
                <h2 className="text-2xl font-extrabold text-ink">Services</h2>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                Tuitioned provides online tutoring services for school-age
                learners through qualified tutors associated with the Tuitioned
                platform. Our services may include, but are not limited to:
              </p>
              <ul className="mt-3 grid gap-2 text-sm font-semibold text-ink sm:grid-cols-2">
                {[
                  "Subject-specific tutoring",
                  "Homework support",
                  "Test preparation",
                  "Academic guidance",
                  "Lesson scheduling and coordination",
                  "Trial lessons",
                  "Communication relating to tutoring services",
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
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                Tuitioned may facilitate tutor matching, lesson scheduling,
                session delivery, and payment processing as part of its
                services.
              </p>
            </section>

            {/* Eligibility */}
            <section
              id="eligibility"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-lav2 p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2.5">
                <UserCheck className="h-5 w-5 text-ink" />
                <h2 className="text-2xl font-extrabold text-ink">
                  Eligibility
                </h2>
              </div>
              <div className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-ink/90">
                <p>
                  Tuitioned’s services are intended for students and their
                  parents or legal guardians.
                </p>
                <p>
                  If the student is under 18 years of age, a parent or legal
                  guardian must request lessons, manage bookings, make payments,
                  and accept these Terms on the student’s behalf.
                </p>
                <p>
                  Tutors working through Tuitioned must meet Tuitioned’s
                  onboarding, qualification, and verification requirements.
                </p>
              </div>
            </section>

            {/* Trial Lessons */}
            <section
              id="trial-lessons"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-5 w-5 text-[#FF4422]" />
                <h2 className="text-2xl font-extrabold text-ink">
                  Trial Lessons
                </h2>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                Tuitioned may offer a complimentary or discounted trial lesson
                for eligible new users, subject to availability. Trial lessons:
              </p>
              <ul className="mt-3 space-y-2 text-sm font-medium text-ink">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
                  <span>
                    May be limited to one per student unless otherwise stated
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
                  <span>
                    May vary in duration depending on the subject or tutor
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
                  <span>Are subject to tutor availability and scheduling</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
                  <span>
                    Do not guarantee ongoing tutor availability after the trial
                  </span>
                </li>
              </ul>
              <p className="mt-3 text-[14.5px] font-semibold text-muted">
                Tuitioned reserves the right to modify, limit, or withdraw trial
                offers at any time.
              </p>
            </section>

            {/* Fees and Payments */}
            <section
              id="fees-payments"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2.5">
                <CreditCard className="h-5 w-5 text-ink" />
                <h2 className="text-2xl font-extrabold text-ink">
                  Fees and Payments
                </h2>
              </div>
              <div className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-ink/90">
                <p>
                  Fees for tutoring services, lesson packages, or other paid
                  services will be communicated before a paid lesson or plan
                  begins.
                </p>
                <p>
                  By purchasing services from Tuitioned, you agree to pay the
                  applicable fees communicated to you at the time of booking or
                  purchase.
                </p>
                <p>
                  Payments are processed through third-party payment providers
                  used by Tuitioned. Tuitioned does not guarantee uninterrupted
                  payment processing by third-party providers.
                </p>
                <p className="font-bold text-ink">Unless otherwise stated:</p>
                <ul className="space-y-1.5 pl-4 text-sm font-medium list-disc">
                  <li>
                    Fees are charged for the specific service or package
                    purchased
                  </li>
                  <li>
                    Fees are non-transferable except where Tuitioned agrees
                    otherwise in writing
                  </li>
                  <li>
                    Purchased lessons or plans apply only to the student,
                    subject, and service for which they were purchased
                  </li>
                </ul>
              </div>
            </section>

            {/* Scheduling, Rescheduling, and Cancellation */}
            <section
              id="scheduling"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2.5">
                <Clock className="h-5 w-5 text-blue" />
                <h2 className="text-2xl font-extrabold text-ink">
                  Scheduling, Rescheduling, and Cancellation
                </h2>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                Lesson scheduling is managed through Tuitioned and/or its
                approved communication channels. Users are expected to attend
                lessons on time and communicate promptly regarding scheduling
                issues.
              </p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border-2 border-line bg-cream p-4">
                  <h3 className="text-base font-extrabold text-ink">
                    Consumer Cancellation or Rescheduling
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    You may cancel or request to reschedule a lesson by giving
                    at least <strong className="text-ink">24 hours’ notice</strong>{" "}
                    before the scheduled lesson time.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    If a cancellation or rescheduling request is made with less
                    than 24 hours’ notice, Tuitioned may treat it as a late
                    cancellation or no-show, and the lesson may be charged in
                    full or deducted from the purchased lesson balance.
                  </p>
                </div>

                <div className="rounded-xl border-2 border-line bg-lav2 p-4">
                  <h3 className="text-base font-extrabold text-ink">
                    Tutor or Tuitioned Rescheduling
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    If a tutor is unavailable or Tuitioned needs to reschedule
                    a lesson for operational reasons, Tuitioned will use
                    reasonable efforts to offer:
                  </p>
                  <ul className="mt-2 space-y-1 pl-4 text-sm font-semibold text-ink list-disc">
                    <li>A replacement time</li>
                    <li>A substitute tutor</li>
                    <li>A replacement session</li>
                    <li>Another reasonable solution, depending on availability</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Refunds */}
            <section
              id="refunds"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-[#ECFCCB] p-6 shadow-[5px_5px_0_#16130f]"
            >
              <h2 className="text-2xl font-extrabold text-ink">Refunds</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border-2 border-line bg-white p-4">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#FF4422]">
                    Refunds are not issued for:
                  </h3>
                  <ul className="mt-2 space-y-1.5 pl-4 text-sm font-semibold text-ink list-disc">
                    <li>Completed lessons</li>
                    <li>Missed lessons</li>
                    <li>No-shows</li>
                    <li>Late cancellations</li>
                  </ul>
                </div>

                <div className="rounded-xl border-2 border-line bg-white p-4">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#059669]">
                    Eligible Limited Cases:
                  </h3>
                  <ul className="mt-2 space-y-1.5 pl-4 text-sm font-semibold text-ink list-disc">
                    <li>Duplicate payment</li>
                    <li>
                      Verified technical failure that prevented the lesson from
                      taking place
                    </li>
                    <li>Tutor no-show</li>
                    <li>
                      Cancellation by Tuitioned where a suitable replacement
                      could not be arranged
                    </li>
                    <li>Any case where a refund is required by applicable law</li>
                  </ul>
                </div>
              </div>
              <p className="mt-3 text-sm font-semibold text-ink">
                Where approved, refunds will generally be made to the original
                payment method within a reasonable period.
              </p>
            </section>

            {/* Lesson Recordings */}
            <section
              id="lesson-recordings"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2.5">
                <Video className="h-5 w-5 text-blue" />
                <h2 className="text-2xl font-extrabold text-ink">
                  Lesson Recordings
                </h2>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                Some lessons, meetings, or related sessions may be recorded by
                Tuitioned for purposes such as:
              </p>
              <ul className="mt-3 grid gap-2 text-sm font-semibold text-ink sm:grid-cols-2">
                {[
                  "Quality assurance",
                  "Tutor training",
                  "Service improvement",
                  "Safeguarding",
                  "Dispute resolution, where appropriate",
                ].map((purpose) => (
                  <li
                    key={purpose}
                    className="rounded-lg border border-line/15 bg-cream px-3 py-2"
                  >
                    {purpose}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                By using Tuitioned’s services, you acknowledge that session
                recording practices may apply as described in our Privacy
                Policy.
              </p>
            </section>

            {/* User Conduct */}
            <section
              id="user-conduct"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-[#059669]" />
                <h2 className="text-2xl font-extrabold text-ink">
                  User Conduct
                </h2>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                All users must act respectfully and professionally when using
                Tuitioned’s services. You agree not to:
              </p>
              <ul className="mt-3 space-y-1.5 pl-5 text-sm font-medium text-ink list-disc">
                <li>
                  Engage in abusive, threatening, discriminatory, or harassing
                  conduct
                </li>
                <li>Share unlawful, harmful, or inappropriate content</li>
                <li>Misuse the platform or interfere with lesson delivery</li>
                <li>Impersonate another person</li>
                <li>
                  Attempt unauthorized access to Tuitioned systems or accounts
                </li>
                <li>Use the services for unlawful purposes</li>
              </ul>
              <p className="mt-3 text-sm font-semibold text-ink">
                Tuitioned may suspend or terminate access to its services where
                these Terms are violated.
              </p>
            </section>

            {/* Intellectual Property */}
            <section
              id="intellectual-property"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-lav2 p-6 shadow-[5px_5px_0_#16130f]"
            >
              <h2 className="text-2xl font-extrabold text-ink">
                Intellectual Property
              </h2>
              <div className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-ink/90">
                <p>
                  All website content, branding, text, graphics, logos, and
                  other materials made available by Tuitioned are owned by or
                  licensed to Tuitioned and are protected by applicable
                  intellectual property laws.
                </p>
                <p>
                  You may not reproduce, distribute, modify, publish, or
                  commercially exploit Tuitioned’s content without prior written
                  permission.
                </p>
                <p>
                  Tutor-created lesson materials remain subject to the rights of
                  the tutor and/or Tuitioned, as applicable, and may only be
                  used for personal educational purposes unless otherwise
                  agreed.
                </p>
              </div>
            </section>

            {/* Disclaimer of Warranties & Limitation of Liability */}
            <div className="grid gap-6 md:grid-cols-2">
              <section
                id="disclaimer"
                className="scroll-mt-24 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]"
              >
                <div className="flex items-center gap-2">
                  <ShieldAlert className="h-5 w-5 text-[#FF4422]" />
                  <h2 className="text-xl font-extrabold text-ink">
                    Disclaimer of Warranties
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Tuitioned’s services are provided on an “as is” and “as
                  available” basis. While we aim to provide reliable and
                  high-quality tutoring services, Tuitioned does not guarantee:
                </p>
                <ul className="mt-2.5 space-y-1.5 pl-4 text-sm font-medium text-ink list-disc">
                  <li>Specific academic results</li>
                  <li>Uninterrupted availability of the website or services</li>
                  <li>Availability of any specific tutor</li>
                  <li>Error-free operation at all times</li>
                </ul>
              </section>

              <section
                id="liability"
                className="scroll-mt-24 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]"
              >
                <div className="flex items-center gap-2">
                  <Scale className="h-5 w-5 text-blue" />
                  <h2 className="text-xl font-extrabold text-ink">
                    Limitation of Liability
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  To the fullest extent permitted by law, Tuitioned shall not be
                  liable for any indirect, incidental, special, consequential,
                  or punitive damages arising out of or relating to the use of
                  its website or services.
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  Tuitioned’s total liability for any claim relating to paid
                  services will not exceed the amount paid by you for the
                  specific service giving rise to the claim, except where
                  liability cannot be excluded or limited under applicable law.
                </p>
              </section>
            </div>

            {/* Termination & Governing Law */}
            <div className="grid gap-6 md:grid-cols-2">
              <section
                id="termination"
                className="scroll-mt-24 rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f]"
              >
                <div className="flex items-center gap-2">
                  <Ban className="h-5 w-5 text-[#FF4422]" />
                  <h2 className="text-xl font-extrabold text-ink">
                    Termination
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink/90">
                  Tuitioned may suspend, restrict, or terminate access to its
                  website or services at its discretion where:
                </p>
                <ul className="mt-2 space-y-1 pl-4 text-sm font-semibold text-ink list-disc">
                  <li>These Terms are violated</li>
                  <li>Misuse or abuse is suspected</li>
                  <li>Payment obligations are not met</li>
                  <li>Continued service is not reasonably possible</li>
                </ul>
                <p className="mt-2.5 text-xs font-medium text-muted">
                  You may stop using Tuitioned’s services at any time, but any
                  outstanding payment obligations and applicable cancellation
                  terms will still apply.
                </p>
              </section>

              <section
                id="governing-law"
                className="scroll-mt-24 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]"
              >
                <div className="flex items-center gap-2">
                  <Gavel className="h-5 w-5 text-ink" />
                  <h2 className="text-xl font-extrabold text-ink">
                    Governing Law and Dispute Resolution
                  </h2>
                </div>
                <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
                  <p>
                    These Terms are governed by the{" "}
                    <strong className="text-ink">laws of India</strong>.
                  </p>
                  <p>
                    Any disputes arising out of or relating to these Terms or
                    the use of Tuitioned’s services shall be subject to the
                    jurisdiction of the courts of{" "}
                    <strong className="text-ink">Delhi, India</strong>, unless
                    otherwise required by applicable law.
                  </p>
                  <p>
                    Before initiating formal legal proceedings, both parties
                    are encouraged to try to resolve disputes through good-faith
                    communication.
                  </p>
                </div>
              </section>
            </div>

            {/* Changes to These Terms & Related Policies */}
            <section
              id="changes"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f]"
            >
              <h2 className="text-xl font-extrabold text-ink">
                Changes to These Terms
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
                Tuitioned may update these Terms from time to time. When we make
                material changes, we will update the “Last Updated” date on this
                page. Continued use of our website or services after such
                updates constitutes acceptance of the revised Terms.
              </p>
            </section>

            <section
              id="related-policies"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]"
            >
              <h2 className="text-xl font-extrabold text-ink">
                Related Policies
              </h2>
              <p className="mt-2 text-sm text-muted">
                Your use of Tuitioned is also subject to our related policies,
                including our:
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href="/privacy"
                  className="inline-flex items-center gap-1.5 rounded-xl border-2 border-line bg-lav px-4 py-2 text-xs font-extrabold text-ink shadow-[2.5px_2.5px_0_#16130f] transition hover:-translate-y-0.5"
                >
                  <span>Privacy Policy</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/refund"
                  className="inline-flex items-center gap-1.5 rounded-xl border-2 border-line bg-white px-4 py-2 text-xs font-extrabold text-ink shadow-[2.5px_2.5px_0_#16130f] transition hover:-translate-y-0.5"
                >
                  <span>Refund Policy</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href="https://tuition-ed.com/gdpr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border-2 border-line bg-[#FEF08A] px-4 py-2 text-xs font-extrabold text-ink shadow-[2.5px_2.5px_0_#16130f] transition hover:-translate-y-0.5"
                >
                  <span>GDPR</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/complaint-redressal"
                  className="inline-flex items-center gap-1.5 rounded-xl border-2 border-line bg-[#A3FF66] px-4 py-2 text-xs font-extrabold text-ink shadow-[2.5px_2.5px_0_#16130f] transition hover:-translate-y-0.5"
                >
                  <span>Complaint Redressal Policy</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </section>

            {/* Contact Information */}
            <section
              id="contact-information"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-dark p-6 text-white shadow-[6px_6px_0_#16130f]"
            >
              <h2 className="text-2xl font-extrabold text-[#FEF08A]">
                Contact Information
              </h2>
              <p className="mt-2 text-sm text-[#cfd7d1]">
                If you have any questions about these Terms, please contact:
              </p>
              <div className="mt-4 space-y-2.5 text-sm">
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
                    className="font-bold text-white underline underline-offset-2"
                  >
                    contact@tuition-ed.com
                  </a>
                </div>
              </div>
              <div className="mt-5">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-line bg-[#FF4422] px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0_#fff]"
                >
                  <span>Visit Contact Page</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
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
                Live one-to-one online K-12 tutoring across US, UK, India,
                Canada, Australia, and UAE curricula.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Legal &amp; Trust</h4>
              <ul className="space-y-2 text-xs">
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
                  <Link href="/reviews" className="underline hover:text-white">
                    Tuitioned Reviews
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Contact</h4>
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
                    href="mailto:contact@tuition-ed.com"
                    className="underline hover:text-white"
                  >
                    contact@tuition-ed.com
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
