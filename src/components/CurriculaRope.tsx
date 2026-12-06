"use client";

import React from "react";

export const CLIP_ANCHOR_Y = 98;

/**
 * Evaluates the vertical Y coordinate (in px within the rope SVG) for a
 * normalized horizontal position `t` in [0, 1] across the curricula viewport.
 */
export function getRopeY(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  const sag = 54 + 7 * Math.sin(Math.PI * clamped);

  const leftT = Math.max(-0.15, t);
  const leftLift =
    leftT < 0.28 ? 44 * Math.pow((0.28 - leftT) / 0.28, 2) : 0;

  const rightT = Math.min(1.15, t);
  const rightLift =
    rightT > 0.84 ? 44 * Math.pow((rightT - 0.84) / 0.16, 2) : 0;

  return sag - leftLift - rightLift;
}

function buildRopePath(width: number): string {
  const safeWidth = Math.max(width, 320);
  const steps = 72;
  const startX = -16;
  const endX = safeWidth + 16;
  const span = endX - startX;

  const points: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = startX + (span * i) / steps;
    const y = getRopeY(x / safeWidth);
    points.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return points.join(" ");
}

export function CurriculaOverheadRope({ width }: { width: number }) {
  const safeWidth = Math.max(width, 320);
  const pathD = buildRopePath(safeWidth);

  return (
    <svg
      className="curricula-overhead-rope"
      viewBox={`0 0 ${safeWidth} 115`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {/* Subtle suspended shadow */}
      <path
        d={pathD}
        fill="none"
        stroke="rgba(22, 19, 15, 0.15)"
        strokeWidth="10"
        strokeLinecap="round"
        transform="translate(0, 4)"
      />
      {/* Dark ink outline */}
      <path
        d={pathD}
        fill="none"
        stroke="#16130f"
        strokeWidth="10"
        strokeLinecap="round"
      />
      {/* Main warm braided rope body */}
      <path
        d={pathD}
        fill="none"
        stroke="#eab64d"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* Twisted fiber dark accent */}
      <path
        d={pathD}
        fill="none"
        stroke="#16130f"
        strokeWidth="2"
        strokeDasharray="2 8"
        strokeLinecap="round"
        opacity="0.72"
      />
      {/* Twisted fiber highlight */}
      <path
        d={pathD}
        fill="none"
        stroke="#fff7d6"
        strokeWidth="1.5"
        strokeDasharray="3 7"
        strokeDashoffset="4"
        strokeLinecap="round"
        opacity="0.9"
      />
    </svg>
  );
}

export function StationLanyardRig({ cordLength }: { cordLength: number }) {
  const safeHeight = Math.max(18, Math.round(cordLength));

  return (
    <div className="station-lanyard-rig" aria-hidden="true">
      <div
        className="lanyard-cord-assembly"
        style={{ height: `${safeHeight}px` }}
      >
        <span className="lanyard-rope-knot" />
        <span className="lanyard-vertical-cord" />
      </div>
      <div className="station-id-clip">
        <span className="id-clip-ring" />
        <span className="id-clip-clasp">
          <span className="id-clip-rivet" />
        </span>
      </div>
    </div>
  );
}
