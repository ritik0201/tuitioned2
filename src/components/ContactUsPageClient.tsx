"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Share2,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const MARQUEE_ITEMS = [
  "LET'S TALK AT TUITIONED",
  "INDIA OFFICE · DWARKA, DELHI",
  "US OFFICE · 1178 BROADWAY, NEW YORK, NY 10001",
  "EMAIL · CONTACT@TUITION-ED.COM",
  "CALL · +91 9211493190",
  "LIVE 1-ON-1 K-12 ONLINE TUTORING",
];

const SOCIAL_CHANNELS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    bg: "bg-[#FBCFE8]",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    bg: "bg-[#BAE6FD]",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    bg: "bg-lav",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/",
    bg: "bg-[#FEF08A]",
  },
] as const;

export default function ContactUsPageClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />

      {/* Breadcrumb + Contact Hub Hero */}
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
              Contact Us
            </span>
          </nav>

          {/* Page Header */}
          <div className="max-w-[760px]">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
                Support &amp; Parent Admissions
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-line bg-white px-3 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f]">
                <Globe className="h-3.5 w-3.5 text-blue" />
                India &amp; US Offices
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[54px]">
              Let&apos;s Talk:{" "}
              <span className="font-serif italic font-normal text-blue">
                Drop Us a Line
              </span>{" "}
              at Tuitioned
            </h1>

            <p className="mt-3.5 max-w-[620px] text-[15.5px] leading-relaxed text-muted">
              Have questions about 1-on-1 K-12 tutoring, curriculum matching,
              free trial classes, or scheduling across time zones? Reach out to
              our team directly using the details or form below.
            </p>
          </div>

          {/* Two-Column Contact Grid */}
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
            {/* Left Column: Address, Email Us, Call Us, Social Media */}
            <div className="space-y-4 lg:col-span-5">
              {/* Address Card */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="rounded-[18px] border-2 border-line bg-white p-5 shadow-[5px_5px_0_#16130f]"
              >
                <div className="flex items-start gap-3.5">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-line bg-gold shadow-[2px_2px_0_#16130f]">
                    <MapPin className="h-5 w-5 text-ink" />
                  </div>
                  <div className="space-y-2.5">
                    <h2 className="text-lg font-extrabold tracking-tight text-ink">
                      Address
                    </h2>
                    <div className="rounded-xl border border-line/15 bg-cream px-3 py-2 text-sm leading-relaxed text-ink">
                      <span className="font-extrabold">India office :</span>{" "}
                      Dwarka, Delhi
                    </div>
                    <div className="rounded-xl border border-line/15 bg-cream px-3 py-2 text-sm leading-relaxed text-ink">
                      <span className="font-extrabold">US office :</span> 1178
                      Broadway, 3rd Floor #3154 New York, NY, United States,
                      10001
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Email Us Card */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.06 }}
                className="rounded-[18px] border-2 border-line bg-lav2 p-5 shadow-[5px_5px_0_#16130f]"
              >
                <div className="flex items-start gap-3.5">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-line bg-lav shadow-[2px_2px_0_#16130f]">
                    <Mail className="h-5 w-5 text-ink" />
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold tracking-tight text-ink">
                      Email Us
                    </h2>
                    <p className="mt-1 text-sm font-medium text-muted">
                      Email us at -{" "}
                      <a
                        href="mailto:contact@tuition-ed.com"
                        className="font-extrabold text-blue underline underline-offset-2"
                      >
                        contact@tuition-ed.com
                      </a>
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Call Us Card */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.12 }}
                className="rounded-[18px] border-2 border-line bg-[#FFF4CC] p-5 shadow-[5px_5px_0_#16130f]"
              >
                <div className="flex items-start gap-3.5">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-line bg-white shadow-[2px_2px_0_#16130f]">
                    <Phone className="h-5 w-5 text-ink" />
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold tracking-tight text-ink">
                      Call Us
                    </h2>
                    <p className="mt-1 text-sm font-medium text-muted">
                      Call us at -{" "}
                      <a
                        href="tel:+919211493190"
                        className="font-extrabold text-ink underline decoration-2 underline-offset-2 hover:text-blue"
                      >
                        +91 9211493190
                      </a>
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Social Media Card */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.18 }}
                className="rounded-[18px] border-2 border-line bg-[#ECFCCB] p-5 shadow-[5px_5px_0_#16130f]"
              >
                <div className="flex items-start gap-3.5">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-line bg-[#A3FF66] shadow-[2px_2px_0_#16130f]">
                    <Share2 className="h-5 w-5 text-ink" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-lg font-extrabold tracking-tight text-ink">
                      Social Media
                    </h2>
                    <p className="mt-1 text-sm font-medium text-muted">
                      Follow us on -
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {SOCIAL_CHANNELS.map((social) => (
                        <a
                          key={social.name}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line ${social.bg} px-3 py-1 text-xs font-extrabold text-ink shadow-[2px_2px_0_#16130f] transition hover:-translate-y-0.5`}
                        >
                          <span>{social.name}</span>
                          <ArrowRight className="h-3 w-3" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Neo-Brutalist Browser-Window Contact Form */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08 }}
                className="overflow-hidden rounded-[22px] border-2 border-line bg-white shadow-[8px_8px_0_#16130f]"
              >
                <div className="flex items-center justify-between border-b-2 border-line bg-lav2 px-5 py-3.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-full border border-line bg-[#FF4422]" />
                    <span className="h-3 w-3 rounded-full border border-line bg-gold" />
                    <span className="h-3 w-3 rounded-full border border-line bg-[#A3FF66]" />
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-0.5 text-[11px] font-extrabold text-ink">
                    <MessageSquare className="h-3.5 w-3.5 text-blue" />
                    <span>Send a Message</span>
                  </div>
                </div>

                {submitted ? (
                  <div className="p-8 text-center sm:p-10">
                    <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border-2 border-line bg-[#A3FF66] shadow-[3px_3px_0_#16130f]">
                      <CheckCircle2 className="h-7 w-7 text-ink" />
                    </div>
                    <h3 className="mt-4 text-2xl font-extrabold text-ink">
                      Message Received!
                    </h3>
                    <p className="mx-auto mt-2 max-w-[440px] text-sm leading-relaxed text-muted">
                      Thanks for writing in,{" "}
                      <strong className="text-ink">{name}</strong>. Our student
                      support team will reply to{" "}
                      <strong className="text-ink">{email}</strong> or call you
                      at <strong className="text-ink">{phone}</strong> shortly.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-line bg-cream px-4 py-2.5 text-sm font-bold text-ink shadow-[3px_3px_0_#16130f] transition hover:bg-lav"
                      >
                        Send Another Message
                      </button>
                      <Link
                        href="/#demo"
                        className="inline-flex items-center gap-2 rounded-xl border-2 border-line bg-[#FF4422] px-4 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0_#16130f]"
                      >
                        Book Free Demo →
                      </Link>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-8">
                    <div>
                      <h2 className="text-2xl font-extrabold tracking-tight text-ink">
                        Drop Us a Line
                      </h2>
                      <p className="mt-1 text-sm text-muted">
                        Fill out the form below and our academic counselors will
                        get back to you.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-ink"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-xl border-2 border-line bg-cream px-4 py-3 text-sm font-semibold text-ink placeholder:text-muted focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-ink"
                        >
                          Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border-2 border-line bg-cream px-4 py-3 text-sm font-semibold text-ink placeholder:text-muted focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-ink"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 9211493190"
                          className="w-full rounded-xl border-2 border-line bg-cream px-4 py-3 text-sm font-semibold text-ink placeholder:text-muted focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="mb-1.5 flex items-center justify-between">
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-extrabold uppercase tracking-wider text-ink"
                        >
                          Message *
                        </label>
                        <span className="rounded-full border border-line bg-cream px-2 py-0.5 text-[11px] font-extrabold text-muted">
                          {message.length} / 180
                        </span>
                      </div>
                      <textarea
                        id="contact-message"
                        required
                        maxLength={180}
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your child's grade, subject, or question..."
                        className="w-full rounded-xl border-2 border-line bg-cream px-4 py-3 text-sm font-semibold text-ink placeholder:text-muted focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col justify-between gap-3 pt-1 sm:flex-row sm:items-center">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
                        <Clock className="h-3.5 w-3.5 text-blue" />
                        Fast response across EST, PST &amp; IST time zones
                      </span>
                      <button
                        type="submit"
                        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-line bg-[#FF4422] px-6 py-3 text-sm font-bold text-white shadow-[4px_4px_0_#16130f] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#16130f]"
                      >
                        <Send className="h-4 w-4" />
                        <span>Submit</span>
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Ticker Ribbon */}
      <div className="ribbon" aria-hidden="true">
        <div>
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`}>{item}</span>
          ))}
        </div>
      </div>

      {/* Offices & Support Highlight Section */}
      <section className="border-b-2 border-line bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1120px] px-5">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="text-[12px] font-extrabold uppercase tracking-widest text-muted">
                Two Offices · Global Online Tutoring
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                Connecting families worldwide with{" "}
                <span className="font-serif italic font-normal">
                  dedicated educators.
                </span>
              </h2>
              <p className="text-[15px] leading-relaxed text-muted">
                Whether you are looking to book a complimentary K-12 demo
                session, ask about curriculum alignment, or speak with our
                support desk, our teams in India and the United States are here
                to help.
              </p>

              <div className="grid gap-4 pt-2 sm:grid-cols-2">
                <div className="rounded-2xl border-2 border-line bg-cream p-4.5 shadow-[4px_4px_0_#16130f]">
                  <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-ink">
                    <Building2 className="h-4 w-4 text-[#FF4422]" />
                    <span>India Office</span>
                  </div>
                  <p className="text-sm font-bold text-ink">Dwarka, Delhi</p>
                  <p className="mt-1 text-xs text-muted">
                    Tutor Operations &amp; Academic Coordination
                  </p>
                </div>

                <div className="rounded-2xl border-2 border-line bg-lav2 p-4.5 shadow-[4px_4px_0_#16130f]">
                  <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-ink">
                    <Building2 className="h-4 w-4 text-blue" />
                    <span>US Office</span>
                  </div>
                  <p className="text-sm font-bold text-ink">
                    1178 Broadway, 3rd Floor #3154, New York, NY 10001
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    US Student Support &amp; Curriculum Partnerships
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[22px] border-2 border-line bg-[#FFF4CC] p-4 shadow-[7px_7px_0_#16130f]">
                <div className="overflow-hidden rounded-xl border-2 border-line bg-cream">
                  <img
                    src="/illustrations/meet-tutor.svg"
                    alt="Meet your Tuitioned advisor"
                    className="block h-auto w-full object-cover"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                  <span className="text-xs font-extrabold text-ink">
                    Looking to resolve a service concern?
                  </span>
                  <Link
                    href="/complaint-redressal"
                    className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-line bg-white px-3 py-1 text-xs font-extrabold text-ink shadow-[1.5px_1.5px_0_#16130f] transition hover:bg-lav"
                  >
                    <span>Complaint Redressal</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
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
                Live one-to-one online tutoring for K-12 students across the US,
                UK, India, Canada, Australia, and beyond.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-white">Contact</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a
                    href="mailto:contact@tuition-ed.com"
                    className="underline hover:text-white"
                  >
                    contact@tuition-ed.com
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+919211493190"
                    className="underline hover:text-white"
                  >
                    +91 9211493190
                  </a>
                </li>
                <li>India: Dwarka, Delhi</li>
                <li>US: 1178 Broadway, NY 10001</li>
              </ul>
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
              <h4 className="mb-3 font-bold text-white">Support &amp; Trust</h4>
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
