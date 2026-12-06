"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, TrendingUp, Clock, Award, Globe } from "lucide-react";

const HERO_SCENES = [
  {
    id: "scene-lime",
    gridColor: "#A3FF66",
    accentShape: "#FBCFE8",
    pillBg: "#FFFFFF",
    statTitle: "17,938+ live hours",
    statSub: "delivered 1-on-1 globally",
    badgeValue: "4.9/5",
    badgeLabel: "Parent Rating",
    cursorName: "Live Math Tutor",
    cursorColor: "#FF4422",
  },
  {
    id: "scene-pink",
    gridColor: "#FBCFE8",
    accentShape: "#FEF08A",
    pillBg: "#FFFFFF",
    statTitle: "315+ verified mentors",
    statSub: "B.Ed & M.Ed certified",
    badgeValue: "3x",
    badgeLabel: "Confidence Gain",
    cursorName: "English Mentor",
    cursorColor: "#1f4fff",
  },
  {
    id: "scene-sky",
    gridColor: "#BAE6FD",
    accentShape: "#A3FF66",
    pillBg: "#FFFFFF",
    statTitle: "50+ K-12 subjects",
    statSub: "US · UK · India · CA · AU",
    badgeValue: "10+",
    badgeLabel: "Countries Served",
    cursorName: "STEM Coach",
    cursorColor: "#7c3aed",
  },
] as const;

export default function HeroSceneVisual() {
  const [sceneIndex, setSceneIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, 4000);
    return () => window.clearInterval(id);
  }, []);

  const scene = HERO_SCENES[sceneIndex];

  return (
    <div className="hero-character-stage relative select-none" aria-hidden="true">
      {/* Auto-cycling Jasper-style Pixel-Grid & Geometric Collage Behind the Walking Student */}
      <AnimatePresence mode="wait">
        <motion.div
          key={scene.id}
          initial={{ opacity: 0, scale: 0.92, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: -12 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-x-[-28px] inset-y-[10px] -z-10"
        >
          {/* Pixel-Grid Backdrop Block */}
          <div
            className="absolute inset-4 rounded-2xl border-2 border-white/20"
            style={{
              backgroundColor: scene.gridColor,
              backgroundImage:
                "linear-gradient(to right, rgba(22,19,15,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,19,15,0.12) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
              opacity: 0.92,
            }}
          />

          {/* Pop-Art Geometric Accent Circle / Blocks */}
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [0, 6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-3 right-1 h-16 w-16 rounded-full border-2 border-line shadow-[3px_3px_0_#16130f]"
            style={{ backgroundColor: scene.accentShape }}
          />

          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-8 -right-4 h-12 w-12 rounded-xl border-2 border-line bg-[#FF4422] shadow-[3px_3px_0_#16130f]"
          />

          {/* Floating Metric Card (Top-Left) */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.12, duration: 0.4 }}
            className="absolute -left-10 top-6 z-20 max-w-[185px] rounded-xl border-2 border-line bg-white px-3 py-2.5 text-ink shadow-[4px_4px_0_#16130f]"
          >
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-[#FF4422]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{scene.statTitle}</span>
            </div>
            <div className="mt-0.5 text-[11px] font-medium text-muted">
              {scene.statSub}
            </div>
          </motion.div>

          {/* Floating Big Stat Tile (Right) */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="absolute -right-6 top-1/2 z-20 -translate-y-1/2 rounded-xl border-2 border-line bg-[#FEF08A] px-3.5 py-2.5 text-ink shadow-[4px_4px_0_#16130f]"
          >
            <div className="flex items-center gap-1.5">
              {sceneIndex === 0 ? (
                <Award className="h-4 w-4 text-[#FF4422]" />
              ) : sceneIndex === 1 ? (
                <TrendingUp className="h-4 w-4 text-blue" />
              ) : (
                <Globe className="h-4 w-4 text-ink" />
              )}
              <b className="text-xl font-extrabold leading-none">
                {scene.badgeValue}
              </b>
            </div>
            <div className="mt-1 text-[10.5px] font-bold uppercase tracking-wider text-ink/80">
              {scene.badgeLabel}
            </div>
          </motion.div>

          {/* Animated Multiplayer Cursor Pill */}
          <motion.div
            animate={{ x: [0, 10, -4, 0], y: [0, -6, 4, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-2 -left-4 z-30 flex items-center gap-1.5 rounded-full border-2 border-line px-2.5 py-1 text-[11px] font-bold text-white shadow-[2px_2px_0_#16130f]"
            style={{ backgroundColor: scene.cursorColor }}
          >
            <Clock className="h-3 w-3" />
            <span>{scene.cursorName}</span>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Original Animated Walking Lego Student Character */}
      <img
        src="/animations/hero-student.webp"
        alt=""
        className="hero-character-img relative z-10"
      />
      <div className="hero-character-shadow relative z-10" />
    </div>
  );
}
