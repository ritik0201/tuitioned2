"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  CardHangingClasp,
  HangingCurveSvg,
  type HangingRigMetrics,
  measureHangingRig,
} from "@/components/HangingCurveSvg";

const STUDENT_CARDS = [
  { id: "01", src: "/students/k1.webp", accent: "lav" },
  { id: "02", src: "/students/k2.webp", accent: "gold" },
  { id: "03", src: "/students/k3.webp", accent: "white" },
  { id: "04", src: "/students/k9.webp", accent: "lav" },
  { id: "05", src: "/students/k8.webp", accent: "gold" },
  { id: "06", src: "/students/k6.webp", accent: "white" },
  { id: "07", src: "/students/k5.webp", accent: "lav" },
  { id: "08", src: "/students/k7.webp", accent: "gold" },
  { id: "09", src: "/students/k4.webp", accent: "white" },
] as const;

export default function StudentCarousel() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [hasEntered, setHasEntered] = useState(false);
  const [carouselFormed, setCarouselFormed] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [trackOffsetX, setTrackOffsetX] = useState(0);
  const [glideMode, setGlideMode] = useState<"auto" | "scrub">("auto");
  const [rigMetrics, setRigMetrics] = useState<HangingRigMetrics>({
    width: 2200,
    height: 110,
    curvePath: "",
    anchors: [],
  });

  const activeIndexRef = useRef(0);
  const latestOffsetRef = useRef(0);
  const lastManualScrollYRef = useRef<number | null>(null);
  const isPausedByUserRef = useRef(false);
  const pauseTimerRef = useRef<number | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startOffset: number;
    moved: boolean;
  }>({ active: false, startX: 0, startOffset: 0, moved: false });

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    latestOffsetRef.current = trackOffsetX;
  }, [trackOffsetX]);

  const pauseAutoGlide = useCallback(() => {
    isPausedByUserRef.current = true;
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
    }
    pauseTimerRef.current = window.setTimeout(() => {
      isPausedByUserRef.current = false;
      pauseTimerRef.current = null;
    }, 5500);
  }, []);

  useEffect(() => {
    return () => {
      if (pauseTimerRef.current !== null) {
        window.clearTimeout(pauseTimerRef.current);
      }
    };
  }, []);

  const updateRigMetrics = useCallback(() => {
    const measured = measureHangingRig(
      trackRef.current,
      cardRefs.current.slice(0, STUDENT_CARDS.length)
    );
    if (measured) {
      setRigMetrics(measured);
    }
  }, []);

  const computeMaxScroll = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return 0;

    const styles = window.getComputedStyle(viewport);
    const padLeft = parseFloat(styles.paddingLeft) || 0;
    const padRight = parseFloat(styles.paddingRight) || 0;
    const innerWidth = Math.max(viewport.clientWidth - padLeft - padRight, 260);
    return Math.max(0, track.scrollWidth - innerWidth);
  }, []);

  const getOffsetForIndex = useCallback(
    (index: number) => {
      const maxScroll = computeMaxScroll();
      if (maxScroll <= 0) return 0;
      const ratio = index / Math.max(STUDENT_CARDS.length - 1, 1);
      return ratio * maxScroll;
    },
    [computeMaxScroll]
  );

  // Trigger entrance animation & track visibility
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsInView(entry.isIntersecting);
          if (entry.isIntersecting) {
            setHasEntered(true);
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  // Wait for alternating entrance cards to settle before showing the hanging curve
  useEffect(() => {
    if (!hasEntered) return;
    const formTimer = window.setTimeout(() => {
      setCarouselFormed(true);
    }, 1150);
    return () => window.clearTimeout(formTimer);
  }, [hasEntered]);

  // Smooth auto-glide when in view and idle on desktop
  useEffect(() => {
    if (!carouselFormed || !isInView || isHovered || isDragging) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      if (window.innerWidth <= 900) return;
      if (isPausedByUserRef.current) return;

      const next = (activeIndexRef.current + 1) % STUDENT_CARDS.length;
      setGlideMode("auto");
      setActiveIndex(next);
      setTrackOffsetX(getOffsetForIndex(next));
    }, 3400);

    return () => window.clearInterval(timer);
  }, [carouselFormed, getOffsetForIndex, isDragging, isHovered, isInView]);

  // Sync horizontal glide with vertical pinned scroll & window resize
  useEffect(() => {
    let ticking = false;

    const updateOnScroll = () => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const rect = wrapper.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      if (rect.top <= vh * 0.6 && rect.bottom >= vh * 0.25) {
        setHasEntered(true);
      }

      if (window.innerWidth <= 900) {
        setTrackOffsetX(0);
        return;
      }

      if (lastManualScrollYRef.current !== null) {
        if (Math.abs(window.scrollY - lastManualScrollYRef.current) < 20) {
          return;
        }
        lastManualScrollYRef.current = null;
      }

      const totalPinned = rect.height - vh;
      if (totalPinned <= 0) return;

      const currentScroll = -rect.top;
      if (currentScroll < 0 || currentScroll > totalPinned) return;

      const pinnedProgress = Math.min(Math.max(currentScroll / totalPinned, 0), 1);
      const scrollTravel =
        pinnedProgress <= 0.1
          ? 0
          : pinnedProgress >= 0.92
            ? 1
            : (pinnedProgress - 0.1) / 0.82;

      const maxScroll = computeMaxScroll();
      pauseAutoGlide();
      setGlideMode("scrub");
      setTrackOffsetX(scrollTravel * maxScroll);
      setActiveIndex(
        Math.min(
          STUDENT_CARDS.length - 1,
          Math.round(scrollTravel * (STUDENT_CARDS.length - 1))
        )
      );
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateOnScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    const handleResize = () => {
      computeMaxScroll();
      updateRigMetrics();
      if (window.innerWidth <= 900) {
        setTrackOffsetX(0);
      } else {
        setTrackOffsetX(getOffsetForIndex(activeIndexRef.current));
      }
    };

    computeMaxScroll();
    updateRigMetrics();
    updateOnScroll();

    let resizeObserver: ResizeObserver | undefined;
    if (
      typeof ResizeObserver !== "undefined" &&
      trackRef.current &&
      viewportRef.current
    ) {
      resizeObserver = new ResizeObserver(() => {
        computeMaxScroll();
        updateRigMetrics();
      });
      resizeObserver.observe(trackRef.current);
      resizeObserver.observe(viewportRef.current);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      resizeObserver?.disconnect();
    };
  }, [computeMaxScroll, getOffsetForIndex, pauseAutoGlide, updateRigMetrics]);

  const scrollToStudent = (index: number) => {
    const safeIdx =
      ((index % STUDENT_CARDS.length) + STUDENT_CARDS.length) %
      STUDENT_CARDS.length;

    pauseAutoGlide();
    lastManualScrollYRef.current = window.scrollY;
    setGlideMode("auto");
    setActiveIndex(safeIdx);

    if (typeof window !== "undefined" && window.innerWidth <= 900) {
      const card = cardRefs.current[safeIdx];
      card?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
      return;
    }

    setTrackOffsetX(getOffsetForIndex(safeIdx));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (typeof window !== "undefined" && window.innerWidth <= 900) return;
    if ((e.target as HTMLElement).closest("a, button")) return;

    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startOffset: latestOffsetRef.current,
      moved: false,
    };
    setIsDragging(true);
    pauseAutoGlide();
    lastManualScrollYRef.current = window.scrollY;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active) return;

    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 6) {
      drag.moved = true;
    }

    const maxScroll = computeMaxScroll();
    const nextOffset = Math.min(Math.max(drag.startOffset - dx, 0), maxScroll);
    latestOffsetRef.current = nextOffset;
    setGlideMode("scrub");
    setTrackOffsetX(nextOffset);

    if (maxScroll > 0) {
      const ratio = nextOffset / maxScroll;
      setActiveIndex(
        Math.min(
          STUDENT_CARDS.length - 1,
          Math.round(ratio * (STUDENT_CARDS.length - 1))
        )
      );
    }
  };

  const finishPointerDrag = () => {
    const drag = dragStateRef.current;
    if (!drag.active) return;

    drag.active = false;
    setIsDragging(false);

    if (drag.moved) {
      const maxScroll = computeMaxScroll();
      const nearestIdx =
        maxScroll > 0
          ? Math.min(
              STUDENT_CARDS.length - 1,
              Math.round(
                (latestOffsetRef.current / maxScroll) *
                  (STUDENT_CARDS.length - 1)
              )
            )
          : activeIndexRef.current;
      scrollToStudent(nearestIdx);
      window.setTimeout(() => {
        drag.moved = false;
      }, 60);
    }
  };

  const statusText = !hasEntered
    ? "Ready"
    : !carouselFormed
      ? "Forming Carousel"
      : isHovered
        ? "Paused"
        : `${activeIndex + 1} / ${STUDENT_CARDS.length}`;

  return (
    <section
      id="students"
      className="students-scroll-wrapper"
      ref={wrapperRef}
    >
      <div
        className="students-sticky-frame"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          finishPointerDrag();
        }}
      >
        <div className="relative z-15 mx-auto flex w-full max-w-[1120px] flex-wrap items-end justify-between gap-6 px-5">
          <div>
            <div className="mb-2 text-[13px] font-semibold text-muted">
              Students Learning Across 10+ Countries
            </div>
            <h2 className="mb-0 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[46px]">
              Meet our{" "}
              <span className="font-serif italic font-normal">students.</span>
            </h2>
          </div>
          <p className="mb-1 max-w-[420px] text-[15px] text-muted">
            Confident learners building strong fundamentals every week in live
            1-on-1 sessions.
          </p>
        </div>

        <div
          className={`students-viewport select-none cursor-grab active:cursor-grabbing ${
            hasEntered ? "is-assembled" : ""
          }`}
          ref={viewportRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishPointerDrag}
          onPointerCancel={finishPointerDrag}
        >
          <div
            className={`students-carousel-track relative items-start pt-[66px] ${
              glideMode === "auto" ? "is-auto-glide" : "is-scroll-scrub"
            }`}
            ref={trackRef}
            style={{
              transform: `translate3d(-${trackOffsetX}px, 0, 0)`,
            }}
          >
            {/* Single overhead curved line + single vertical hanging line per card */}
            <HangingCurveSvg metrics={rigMetrics} visible={carouselFormed} />

            {STUDENT_CARDS.map((student, idx) => {
              const fromTop = idx % 2 === 0;
              const isActive = idx === activeIndex && carouselFormed;

              return (
                <div
                  key={student.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`student-carousel-card ${student.accent} ${
                    fromTop ? "from-up" : "from-down"
                  } ${isActive ? "is-active" : ""}`}
                  style={
                    {
                      "--stagger-delay": `${Math.min(idx, 5) * 130}ms`,
                      marginTop: idx % 2 === 0 ? "12px" : "0px",
                    } as React.CSSProperties
                  }
                  onClick={() => {
                    if (dragStateRef.current.moved) return;
                    scrollToStudent(idx);
                  }}
                >
                  <CardHangingClasp />

                  <div className="aspect-[4/5] w-full overflow-hidden rounded-xl border-2 border-line bg-cream">
                    <img
                      src={student.src}
                      alt={`Tuitioned student ${student.id}`}
                      className="block h-full w-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between px-1">
                    <span className="rounded-full border-[1.5px] border-line bg-white px-2.5 py-0.5 text-xs font-extrabold tracking-wide text-ink shadow-[1.5px_1.5px_0_#16130f]">
                      #{student.id}
                    </span>
                    <span className="text-[11.5px] font-bold text-muted">
                      1-on-1 Learner
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative z-15 flex items-center justify-center gap-3 self-center rounded-full border-2 border-line bg-cream px-3 py-1.5 shadow-[3.5px_3.5px_0_#16130f]">
          <button
            type="button"
            className="grid h-[30px] w-[30px] cursor-pointer place-items-center rounded-full border-[1.5px] border-line bg-white text-sm font-extrabold text-ink shadow-[1.5px_1.5px_0_#16130f] transition hover:-translate-y-0.5 hover:bg-lav"
            onClick={() => scrollToStudent(activeIndex - 1)}
            aria-label="Previous student"
          >
            ←
          </button>

          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label="Student carousel"
          >
            {STUDENT_CARDS.map((student, idx) => (
              <button
                key={student.id}
                type="button"
                role="tab"
                className={`h-[9px] cursor-pointer rounded-full border-[1.5px] border-line p-0 transition-all ${
                  idx === activeIndex ? "w-6 bg-blue" : "w-[9px] bg-white"
                }`}
                onClick={() => scrollToStudent(idx)}
                aria-label={`View student ${student.id}`}
                aria-selected={idx === activeIndex}
              />
            ))}
          </div>

          <span className="hidden min-w-[78px] text-center text-[11px] font-bold text-ink md:inline">
            {statusText}
          </span>

          <button
            type="button"
            className="grid h-[30px] w-[30px] cursor-pointer place-items-center rounded-full border-[1.5px] border-line bg-white text-sm font-extrabold text-ink shadow-[1.5px_1.5px_0_#16130f] transition hover:-translate-y-0.5 hover:bg-lav"
            onClick={() => scrollToStudent(activeIndex + 1)}
            aria-label="Next student"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
