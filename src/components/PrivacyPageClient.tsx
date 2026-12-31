"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Cookie,
  Database,
  ExternalLink,
  FileCheck2,
  Globe,
  Lock,
  Mail,
  MapPin,
  RefreshCw,
  Share2,
  ShieldCheck,
  UserCheck,
  Video,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const TOC_ITEMS = [
  { id: "who-we-are", label: "1. Who We Are" },
  { id: "scope", label: "2. Scope of This Policy" },
  { id: "data-collected", label: "3. Personal Data We Collect" },
  { id: "how-we-use", label: "4. How We Use Personal Data" },
  { id: "cookies", label: "5. Cookies & Analytics" },
  { id: "lesson-recordings", label: "6. Lesson Recordings" },
  { id: "data-sharing", label: "7. How We Share Personal Data" },
  { id: "transfers", label: "8. International Data Transfers" },
  { id: "retention", label: "9. Data Retention" },
  { id: "childrens-privacy", label: "10. Children’s Privacy" },
  { id: "security", label: "11. Data Security" },
  { id: "your-rights", label: "12. Your Rights" },
  { id: "third-party-changes", label: "13. Third-Party Links & Updates" },
  { id: "contact-information", label: "14. Contact Information" },
] as const;

export default function PrivacyPageClient() {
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
              Privacy Policy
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
              Privacy Policy for{" "}
              <span className="font-serif italic font-normal text-blue">
                Tuitioned
              </span>
            </h1>

            <div className="mt-5 space-y-3 rounded-[18px] border-2 border-line bg-white p-5 shadow-[5px_5px_0_#16130f]">
              <p className="text-[15px] leading-relaxed text-ink">
                Tuitioned (“Tuitioned,” “we,” “our,” or “us”) is committed to
                protecting your privacy and handling personal data in a
                transparent and responsible way.
              </p>
              <p className="text-[15px] leading-relaxed text-muted">
                This Privacy Policy explains how we collect, use, store, share,
                and protect personal data when you visit our website, request a
                trial lesson, book tutoring sessions, communicate with us, or
                otherwise use our services.
              </p>
              <p className="text-[15px] leading-relaxed text-muted">
                This Privacy Policy should be read together with our{" "}
                <Link
                  href="/gdpr"
                  className="font-bold text-blue underline underline-offset-2"
                >
                  GDPR Notice
                </Link>
                , which explains lawful bases, GDPR rights, and related
                compliance information in more detail.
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
                  Privacy Sections
                </span>
                <FileCheck2 className="h-4 w-4 text-blue" />
              </div>
              <nav aria-label="Privacy policy sections" className="space-y-1">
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
                  href="/terms"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-line bg-white px-3 py-2 text-xs font-bold text-ink shadow-[2px_2px_0_#16130f] hover:bg-lav"
                >
                  <span>Read Terms of Service</span>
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
              <div className="mt-3 rounded-xl border-2 border-line bg-white p-4 text-sm leading-relaxed text-ink">
                <p>
                  <strong>Data Controller:</strong> Tuitioned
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
              </div>
              <p className="mt-3 text-sm text-ink/85">
                If you have questions about this Privacy Policy or how we handle
                personal data, you can contact us using the details above.
              </p>
            </section>

            {/* Scope */}
            <section
              id="scope"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]"
            >
              <h2 className="text-2xl font-extrabold text-ink">
                Scope of This Policy
              </h2>
              <p className="mt-2 text-sm text-muted">
                This Privacy Policy applies to personal data collected through:
              </p>
              <ul className="mt-3 grid gap-2 text-sm font-semibold text-ink sm:grid-cols-2">
                {[
                  "Our website",
                  "Enquiry and free trial forms",
                  "Student and parent or guardian communications",
                  "Tutor matching and lesson scheduling",
                  "Tutoring service delivery",
                  "Customer support communications",
                  "Billing and payment-related interactions",
                  "Cookies, analytics, pixels, and similar technologies",
                ].map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-line/15 bg-cream px-3 py-2"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            {/* Personal Data We Collect */}
            <section
              id="data-collected"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2.5">
                <Database className="h-5 w-5 text-blue" />
                <h2 className="text-2xl font-extrabold text-ink">
                  Personal Data We Collect
                </h2>
              </div>
              <p className="mt-2 text-sm text-muted">
                Depending on how you interact with Tuitioned, we may collect the
                following categories of personal data:
              </p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border-2 border-line bg-white p-4">
                  <h3 className="text-base font-extrabold text-ink">
                    Parent or Guardian Information
                  </h3>
                  <ul className="mt-2 space-y-1 pl-4 text-sm text-muted list-disc">
                    <li>Full name</li>
                    <li>Email address</li>
                    <li>Phone number</li>
                    <li>Country or location</li>
                    <li>Communication preferences</li>
                  </ul>
                </div>

                <div className="rounded-xl border-2 border-line bg-white p-4">
                  <h3 className="text-base font-extrabold text-ink">
                    Student Information
                  </h3>
                  <ul className="mt-2 space-y-1 pl-4 text-sm text-muted list-disc">
                    <li>Student name or preferred name</li>
                    <li>Age or school grade</li>
                    <li>Subject interests</li>
                    <li>Curriculum or academic board</li>
                    <li>Learning goals and tutoring needs</li>
                    <li>Lesson availability</li>
                    <li>Progress-related information shared during delivery</li>
                  </ul>
                </div>

                <div className="rounded-xl border-2 border-line bg-white p-4">
                  <h3 className="text-base font-extrabold text-ink">
                    Account, Booking, and Service Information
                  </h3>
                  <ul className="mt-2 space-y-1 pl-4 text-sm text-muted list-disc">
                    <li>Lesson requests &amp; tutor preferences</li>
                    <li>Scheduling information &amp; session history</li>
                    <li>Support enquiries</li>
                    <li>Service notes and quality review notes</li>
                  </ul>
                </div>

                <div className="rounded-xl border-2 border-line bg-white p-4">
                  <h3 className="text-base font-extrabold text-ink">
                    Payment and Transaction Information
                  </h3>
                  <ul className="mt-2 space-y-1 pl-4 text-sm text-muted list-disc">
                    <li>Billing details &amp; invoice records</li>
                    <li>Transaction references &amp; payment status</li>
                  </ul>
                  <p className="mt-2 text-xs font-medium text-muted">
                    We use third-party payment processors to handle payments. We
                    do not describe or store payment card information as if it
                    were processed entirely by Tuitioned unless that is
                    actually the case.
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border-2 border-line bg-white p-4">
                <h3 className="text-base font-extrabold text-ink">
                  Technical and Usage Data
                </h3>
                <p className="mt-1 text-sm text-muted">
                  IP address, browser type and version, device information,
                  operating system, referral source, pages visited, time spent on
                  pages, clicks and browsing interactions, and cookie
                  identifiers and analytics data.
                </p>
              </div>
            </section>

            {/* How We Use Personal Data */}
            <section
              id="how-we-use"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]"
            >
              <h2 className="text-2xl font-extrabold text-ink">
                How We Use Personal Data
              </h2>
              <ul className="mt-3 space-y-1.5 pl-5 text-sm font-medium text-ink list-disc">
                <li>Respond to enquiries and arrange trial lessons</li>
                <li>Match students with suitable tutors</li>
                <li>Schedule and deliver tutoring sessions</li>
                <li>Manage lesson records and customer support</li>
                <li>Process billing and payments</li>
                <li>Improve our website, services, and user experience</li>
                <li>Communicate service updates and important notices</li>
                <li>Send marketing communications where permitted</li>
                <li>
                  Maintain security, prevent misuse, and protect our platform
                </li>
                <li>
                  Comply with legal, tax, accounting, and regulatory obligations
                </li>
              </ul>
              <p className="mt-3 text-sm text-muted">
                For more information about our lawful bases, please see our{" "}
                <a
                  href="https://tuition-ed.com/gdpr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-blue underline"
                >
                  GDPR Notice
                </a>{" "}
                (aligned with{" "}
                <a
                  href="https://commission.europa.eu/law/law-topic/data-protection/rules-business-and-organisations/principles-gdpr/what-information-must-be-given-individuals-whose-data-collected_en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-blue underline"
                >
                  European Commission guidance
                  <ExternalLink className="h-3 w-3" />
                </a>
                ).
              </p>
            </section>

            {/* Cookies & Lesson Recordings */}
            <div className="grid gap-6 md:grid-cols-2">
              <section
                id="cookies"
                className="scroll-mt-24 rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f]"
              >
                <div className="flex items-center gap-2">
                  <Cookie className="h-5 w-5 text-ink" />
                  <h2 className="text-xl font-extrabold text-ink">
                    Cookies, Analytics &amp; Similar Tech
                  </h2>
                </div>
                <p className="mt-2.5 text-sm text-ink/90">
                  We use cookies and similar technologies to keep the website
                  functioning, improve performance, and support communications:
                </p>
                <ul className="mt-2.5 space-y-1.5 pl-4 text-sm font-semibold text-ink list-disc">
                  <li>Google Analytics 4 (GA4) for performance insights</li>
                  <li>Meta Pixel for measuring campaign performance</li>
                  <li>Hotjar for improving website usability</li>
                </ul>
                <p className="mt-2.5 text-xs text-muted">
                  Where required by applicable law, we seek clear consent
                  before using non-essential cookies. You can manage
                  preferences through our cookie banner or settings tool where
                  available.
                </p>
              </section>

              <section
                id="lesson-recordings"
                className="scroll-mt-24 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]"
              >
                <div className="flex items-center gap-2">
                  <Video className="h-5 w-5 text-blue" />
                  <h2 className="text-xl font-extrabold text-ink">
                    Lesson Recordings
                  </h2>
                </div>
                <p className="mt-2.5 text-sm text-muted">
                  Some online lessons, meetings, or related sessions may be
                  recorded for:
                </p>
                <ul className="mt-2 space-y-1 pl-4 text-sm font-semibold text-ink list-disc">
                  <li>Quality assurance &amp; tutor training</li>
                  <li>Service improvement</li>
                  <li>Safeguarding and dispute resolution, where appropriate</li>
                </ul>
                <p className="mt-2.5 text-xs text-muted">
                  We disclose recording practices clearly and handle recordings
                  in line with{" "}
                  <a
                    href="https://ico.org.uk/for-organisations/advice-for-small-organisations/information-security/data-sharing-advice/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-blue underline"
                  >
                    ICO transparency guidance
                  </a>
                  .
                </p>
              </section>
            </div>

            {/* How We Share Personal Data */}
            <section
              id="data-sharing"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-[#ECFCCB] p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2.5">
                <Share2 className="h-5 w-5 text-ink" />
                <h2 className="text-2xl font-extrabold text-ink">
                  How We Share Personal Data
                </h2>
              </div>
              <p className="mt-2 inline-block rounded-full border border-line bg-white px-3 py-1 text-xs font-extrabold text-[#059669]">
                We do not sell personal data.
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-white p-4 text-sm">
                  <h3 className="font-extrabold text-ink">Tutors</h3>
                  <p className="mt-1 text-muted">
                    Relevant student and parent/guardian details shared as
                    needed for lesson planning, scheduling, and delivery.
                  </p>
                </div>
                <div className="rounded-xl border border-line bg-white p-4 text-sm">
                  <h3 className="font-extrabold text-ink">Service Providers</h3>
                  <p className="mt-1 text-muted">
                    Trusted providers for payment processing, hosting,
                    analytics, advertising measurement, communications,
                    scheduling, support, and infrastructure.
                  </p>
                </div>
                <div className="rounded-xl border border-line bg-white p-4 text-sm">
                  <h3 className="font-extrabold text-ink">
                    Legal &amp; Regulatory Authorities
                  </h3>
                  <p className="mt-1 text-muted">
                    Where required by law, regulation, court order, or to
                    protect our rights, users, or services.
                  </p>
                </div>
                <div className="rounded-xl border border-line bg-white p-4 text-sm">
                  <h3 className="font-extrabold text-ink">
                    Business Transfers
                  </h3>
                  <p className="mt-1 text-muted">
                    In the event of a merger, acquisition, restructuring, or
                    asset sale, subject to appropriate safeguards.
                  </p>
                </div>
              </div>
            </section>

            {/* Transfers & Retention */}
            <div className="grid gap-6 md:grid-cols-2">
              <section
                id="transfers"
                className="scroll-mt-24 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]"
              >
                <div className="flex items-center gap-2">
                  <Globe className="h-5 w-5 text-blue" />
                  <h2 className="text-xl font-extrabold text-ink">
                    International Data Transfers
                  </h2>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  Because we use service providers or systems located in
                  different countries, personal data may be transferred outside
                  your country of residence. Where required, we implement
                  appropriate transfer safeguards. Contact us for transfer
                  safeguard details.
                </p>
              </section>

              <section
                id="retention"
                className="scroll-mt-24 rounded-[20px] border-2 border-line bg-lav2 p-6 shadow-[5px_5px_0_#16130f]"
              >
                <h2 className="text-xl font-extrabold text-ink">
                  Data Retention
                </h2>
                <ul className="mt-2.5 space-y-1.5 pl-4 text-xs font-medium text-ink list-disc">
                  <li>
                    <strong>Account &amp; booking:</strong> while active and for
                    a reasonable period afterward
                  </li>
                  <li>
                    <strong>Lesson &amp; support records:</strong> for service
                    administration, QA, and disputes
                  </li>
                  <li>
                    <strong>Billing &amp; transactions:</strong> as required for
                    tax, accounting, and legal duties
                  </li>
                  <li>
                    <strong>Cookies &amp; analytics:</strong> per business need,
                    settings, and applicable law
                  </li>
                  <li>
                    <strong>Lesson recordings:</strong> only as long as needed
                    for the stated purpose
                  </li>
                </ul>
              </section>
            </div>

            {/* Children's Privacy & Data Security */}
            <div className="grid gap-6 md:grid-cols-2">
              <section
                id="childrens-privacy"
                className="scroll-mt-24 rounded-[20px] border-2 border-line bg-[#FFF4CC] p-6 shadow-[5px_5px_0_#16130f]"
              >
                <div className="flex items-center gap-2">
                  <UserCheck className="h-5 w-5 text-[#FF4422]" />
                  <h2 className="text-xl font-extrabold text-ink">
                    Children’s Privacy
                  </h2>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/90">
                  Where required, a parent or legal guardian must create the
                  account, request lessons, make payments, and provide legally
                  required consent for K-12 learners. If you believe a child has
                  provided data without required consent, contact{" "}
                  <a
                    href="mailto:contact@tuition-ed.com"
                    className="font-bold text-blue underline"
                  >
                    contact@tuition-ed.com
                  </a>
                  .
                </p>
              </section>

              <section
                id="security"
                className="scroll-mt-24 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]"
              >
                <div className="flex items-center gap-2">
                  <Lock className="h-5 w-5 text-[#059669]" />
                  <h2 className="text-xl font-extrabold text-ink">
                    Data Security
                  </h2>
                </div>
                <p className="mt-2.5 text-sm text-muted">
                  We apply technical and organizational safeguards including
                  access controls, secure hosting protections, restricted
                  internal access, staff confidentiality measures, and vendor
                  reviews.
                </p>
              </section>
            </div>

            {/* Your Rights */}
            <section
              id="your-rights"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-white p-6 shadow-[5px_5px_0_#16130f]"
            >
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-blue" />
                <h2 className="text-2xl font-extrabold text-ink">
                  Your Rights
                </h2>
              </div>
              <p className="mt-2 text-sm text-muted">
                Depending on your location and applicable law, you may have
                rights to:
              </p>
              <ul className="mt-3 grid gap-2 text-sm font-semibold text-ink sm:grid-cols-2">
                {[
                  "Access your personal data",
                  "Correct inaccurate or incomplete data",
                  "Request deletion of data",
                  "Restrict certain processing",
                  "Object to certain processing",
                  "Withdraw consent where applicable",
                  "Request data portability",
                  "Lodge a complaint with a regulator",
                ].map((right) => (
                  <li
                    key={right}
                    className="rounded-lg border border-line/15 bg-cream px-3 py-2"
                  >
                    {right}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-muted">
                For more detail on how to exercise these rights, please see our{" "}
                <a
                  href="https://tuition-ed.com/gdpr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-blue underline"
                >
                  GDPR Notice
                </a>{" "}
                or our{" "}
                <Link
                  href="/complaint-redressal"
                  className="font-bold text-blue underline"
                >
                  Complaint Redressal Policy
                </Link>
                .
              </p>
            </section>

            {/* Third-Party Links & Updates */}
            <section
              id="third-party-changes"
              className="scroll-mt-24 rounded-[20px] border-2 border-line bg-cream p-6 shadow-[5px_5px_0_#16130f]"
            >
              <h2 className="text-xl font-extrabold text-ink">
                Third-Party Links &amp; Changes to This Policy
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Our website may contain links to third-party websites or
                services. We are not responsible for the privacy practices or
                content of those third parties. We may update this Privacy Policy
                from time to time and update the Last Updated date at the top of
                this page when material changes occur.
              </p>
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
                If you have any questions about this Privacy Policy or the way
                Tuitioned handles personal data, please contact:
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
                  <Link href="/privacy" className="underline hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/gdpr" className="underline hover:text-white">
                    GDPR Notice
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
