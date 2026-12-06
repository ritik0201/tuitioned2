"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowRight } from "lucide-react";

export default function TrustGridFrame() {
  return (
    <div className="relative mx-auto my-8 max-w-[920px] px-4 py-8 sm:px-10 sm:py-10">
      {/* Layered Pixelated Mint-Green Grid Border (Jasper Trust Section Aesthetic) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div
          className="absolute inset-x-4 inset-y-2 rounded-3xl border-2 border-[#16130f]/20"
          style={{
            backgroundColor: "#d1fae5",
            backgroundImage:
              "linear-gradient(to right, rgba(16,185,129,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.22) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />
        {/* Pixelated Mint Corner Blocks */}
        <div className="absolute -top-1 left-10 h-6 w-14 bg-[#A3FF66] border border-line/20" />
        <div className="absolute top-8 -left-1 h-12 w-6 bg-[#6ee7b7] border border-line/20" />
        <div className="absolute -bottom-1 right-12 h-6 w-16 bg-[#A3FF66] border border-line/20" />
        <div className="absolute bottom-8 -right-1 h-12 w-6 bg-[#6ee7b7] border border-line/20" />
      </motion.div>

      {/* Centered White Trust & Quality Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, delay: 0.08 }}
        className="relative z-10 rounded-2xl border-2 border-line bg-white px-6 py-8 text-center shadow-[6px_6px_0_#16130f] sm:px-10"
      >
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#A3FF66] px-3 py-1 text-xs font-extrabold text-ink">
          <ShieldCheck className="h-4 w-4" />
          Vetted Educators &amp; Safe Online Learning
        </span>
        <h3 className="mx-auto max-w-[660px] text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
          4-step screened tutors,{" "}
          <span className="font-serif italic font-normal text-blue">
            verified curriculum quality
          </span>
        </h3>
        <p className="mx-auto mt-3 max-w-[700px] text-[15px] leading-relaxed text-muted">
          In the realm of education, online tuition gives families safe,
          structured 1-on-1 access to subject-matter experts from anywhere —
          backed by credential verification, demo teaching evaluations, and
          ongoing quality reviews.
        </p>
        <div className="mt-5 flex justify-center">
          <a
            href="#demo"
            className="group inline-flex items-center gap-2 rounded-[10px] border-2 border-line bg-dark px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0_#16130f] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f]"
          >
            <span>Book Your Free Trial</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </motion.div>
    </div>
  );
}
