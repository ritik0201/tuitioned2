"use client";

import React from "react";

export interface HangingAnchor {
  x: number;
  curveY: number;
  cardTopY: number;
}

export interface HangingRigMetrics {
  width: number;
  height: number;
  curvePath: string;
  anchors: HangingAnchor[];
}

export function getOverheadCurveY(x: number, width: number): number {
  const safeW = Math.max(width, 320);
  const t = x / safeW;
  return 24 + 12 * Math.sin(t * Math.PI * 2.1 - 0.35);
}

export function buildOverheadCurvePath(width: number): string {
  const safeW = Math.max(width, 320);
  const startX = -70;
  const endX = safeW + 70;
  const steps = 72;
  const points: string[] = [];

  for (let i = 0; i <= steps; i++) {
    const x = startX + ((endX - startX) * i) / steps;
    const y = getOverheadCurveY(x, safeW);
    points.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }

  return points.join(" ");
}

export function measureHangingRig(
  track: HTMLDivElement | null,
  cards: (HTMLDivElement | null)[]
): HangingRigMetrics | null {
  if (!track || cards.length === 0) return null;

  const width = Math.max(track.scrollWidth, 320);
  const anchors: HangingAnchor[] = [];
  let maxCardTopY = 82;

  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    if (!card) return null;
    const x = card.offsetLeft + card.offsetWidth / 2;
    const cardTopY = card.offsetTop - 2;
    maxCardTopY = Math.max(maxCardTopY, cardTopY + 8);
    anchors.push({
      x,
      curveY: getOverheadCurveY(x, width),
      cardTopY,
    });
  }

  return {
    width,
    height: maxCardTopY,
    curvePath: buildOverheadCurvePath(width),
    anchors,
  };
}

export function CardHangingClasp() {
  return (
    <div
      className="pointer-events-none absolute -top-2.5 left-1/2 z-20 flex h-4 w-8 -translate-x-1/2 items-center justify-center rounded-full border-2 border-line bg-cream shadow-[1.5px_1.5px_0_#16130f]"
      aria-hidden="true"
    >
      <span className="h-2 w-2 rounded-full border-[1.5px] border-line bg-gold" />
    </div>
  );
}

export function HangingCurveSvg({
  metrics,
  visible,
}: {
  metrics: HangingRigMetrics;
  visible: boolean;
}) {
  if (!metrics.curvePath) return null;

  return (
    <svg
      className="pointer-events-none absolute left-0 top-0 z-[2] overflow-visible"
      width={metrics.width}
      height={metrics.height}
      viewBox={`0 0 ${metrics.width} ${metrics.height}`}
      aria-hidden="true"
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 0.55s ease 0.45s",
      }}
    >
      {/* Soft drop shadow for the single overhead curved line */}
      <path
        d={metrics.curvePath}
        fill="none"
        stroke="rgba(22, 19, 15, 0.14)"
        strokeWidth="6"
        strokeLinecap="round"
        transform="translate(0, 3)"
      />
      {/* Single continuous curved overhead line */}
      <path
        d={metrics.curvePath}
        fill="none"
        stroke="#16130f"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Single vertical hanging line from curve to each card clasp */}
      {metrics.anchors.map((anchor, idx) => (
        <g key={idx}>
          <line
            x1={anchor.x}
            y1={anchor.curveY}
            x2={anchor.x}
            y2={anchor.cardTopY}
            stroke="#16130f"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle
            cx={anchor.x}
            cy={anchor.curveY}
            r="4.5"
            fill="#f4c542"
            stroke="#16130f"
            strokeWidth="2"
          />
        </g>
      ))}
    </svg>
  );
}
