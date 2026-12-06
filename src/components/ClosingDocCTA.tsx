"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MousePointer2, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";

export default function ClosingDocCTA() {
  const [parentName, setParentName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="demo"
      className="bg-graph-paper-blue relative overflow-hidden border-t-2 border-line py-20 sm:py-24"
    >
      {/* Floating Pop-Art Shapes on Graph Paper */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 4, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 hidden h-48 w-48 rounded-full border-2 border-line bg-[#FF4422] opacity-90 shadow-[6px_6px_0_#16130f] md:block"
      />
      <motion.div
        animate={{ y: [0, 10, 0], rotate: [0, -4, 0] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -bottom-10 hidden h-48 w-56 rounded-2xl border-2 border-line bg-[#A3FF66] opacity-95 shadow-[6px_6px_0_#16130f] md:block"
      />

      <div className="relative z-10 mx-auto w-full max-w-[820px] px-5">
        {/* Centered Mock Document / Browser Window */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[22px] border-2 border-line bg-white shadow-[10px_10px_0_#16130f]"
        >
          {/* Browser / Document Top Bar */}
          <div className="flex items-center justify-between border-b-2 border-line bg-cream px-4 py-3">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full border border-line bg-[#FF4422]" />
              <span className="h-3 w-3 rounded-full border border-line bg-[#FEF08A]" />
              <span className="h-3 w-3 rounded-full border border-line bg-[#A3FF66]" />
            </div>
            <div className="rounded-md border border-line bg-white px-3 py-0.5 text-[11px] font-bold text-ink">
              Tuitioned Free Demo Session
            </div>
            <div className="hidden items-center gap-1.5 sm:flex">
              <span className="rounded-full border border-line bg-lav px-2 py-0.5 text-[10px] font-extrabold">
                1-on-1 Live
              </span>
            </div>
          </div>

          {/* Document Body */}
          <div className="relative px-6 py-10 text-center sm:px-12 sm:py-12">
            {/* Animated Multiplayer Cursors inside the Document */}
            <motion.div
              animate={{ x: [0, 14, -6, 0], y: [0, -8, 4, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
              className="pointer-events-none absolute top-5 left-6 hidden items-center gap-1 sm:flex"
            >
              <MousePointer2 className="h-4 w-4 fill-[#FF4422] text-line" />
              <span className="rounded-full border border-line bg-[#FBCFE8] px-2.5 py-0.5 text-[11px] font-bold text-ink shadow-[2px_2px_0_#16130f]">
                STEM Mentor
              </span>
            </motion.div>

            <motion.div
              animate={{ x: [0, -14, 8, 0], y: [0, 6, -6, 0] }}
              transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
              className="pointer-events-none absolute right-8 bottom-5 hidden items-center gap-1 sm:flex"
            >
              <MousePointer2 className="h-4 w-4 fill-[#A3FF66] text-line" />
              <span className="rounded-full border border-line bg-[#A3FF66] px-2.5 py-0.5 text-[11px] font-bold text-ink shadow-[2px_2px_0_#16130f]">
                Parent Trial
              </span>
            </motion.div>

            <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-[#FEF08A] px-3 py-1 text-xs font-extrabold text-ink">
              <Sparkles className="h-3.5 w-3.5 text-[#FF4422]" />
              Complimentary 1-on-1 Trial Class
            </span>

            <h2 className="mx-auto max-w-[600px] text-3xl font-bold leading-[1.12] tracking-tight text-ink sm:text-5xl">
              Start learning with{" "}
              <span className="inline-block bg-[#FF4422] px-2.5 py-0.5 text-white">
                Tuitioned
              </span>{" "}
              <span className="font-serif italic font-normal">today</span>
            </h2>

            <p className="mx-auto mt-3.5 max-w-[500px] text-[15.5px] text-muted">
              Share your details and we&apos;ll match your child with an expert
              tutor for a free live demo class.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-7 flex max-w-[600px] flex-col gap-3 sm:flex-row"
            >
              <input
                placeholder="Parent's name"
                aria-label="Parent's name"
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                required
                className="flex-1 rounded-[10px] border-2 border-line bg-cream px-4 py-3 text-sm font-semibold text-ink placeholder:text-muted focus:bg-white focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email address"
                aria-label="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 rounded-[10px] border-2 border-line bg-cream px-4 py-3 text-sm font-semibold text-ink placeholder:text-muted focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-[10px] border-2 border-line bg-[#FF4422] px-5 py-3 text-sm font-bold text-white shadow-[3px_3px_0_#16130f] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#16130f]"
              >
                {submitted ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Request Sent</span>
                  </>
                ) : (
                  <>
                    <span>Book Free Demo</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
