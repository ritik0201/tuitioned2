"use client";

import React from "react";
import { motion } from "framer-motion";

const TRUST_ITEMS = [
  "US Common Core",
  "AP & SAT Prep",
  "UK Cambridge IGCSE",
  "GCSE & A-Level",
  "CBSE & ICSE",
  "Canadian OSSD",
  "Australian ACARA",
  "VCE · HSC · ATAR",
  "NAPLAN Mastery",
  "IB Diploma & MYP",
];

export default function CurriculumMarquee() {
  return (
    <div className="overflow-hidden border-y-2 border-line bg-white py-5">
      <div className="mx-auto mb-3 max-w-[1120px] px-5 text-center text-xs font-extrabold uppercase tracking-widest text-muted">
        Curriculum-aligned 1-on-1 tutoring across 10+ countries
      </div>
      <div className="relative flex overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex w-max shrink-0 items-center gap-8 pr-8"
        >
          {[...TRUST_ITEMS, ...TRUST_ITEMS].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex shrink-0 items-center gap-2.5 text-sm font-bold tracking-tight text-ink/75"
            >
              <span className="h-2 w-2 rounded-full bg-[#FF4422]" />
              <span>{item}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
