"use client";

import React, { useEffect, useRef, useState } from "react";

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

  const [hasEntered, setHasEntered] = useState<boolean>(false);
  const [carouselFormed, setCarouselFormed] = useState<boolean>(false);
  const [pinnedProgress, setPinnedProgress] = useState<number>(0);
  const [maxScrollX, setMaxScrollX] = useState<number>(1100);
  const [autoIndex, setAutoIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      if (!wrapperRef.current) return;
      const rect = wrapperRef.current.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const totalPinned = rect.height - vh;

      // Trigger the alternating up/down entrance once section is well inside viewport
      if (rect.top <= vh * 0.45 && rect.bottom >= vh * 0.35) {
        setHasEntered(true);
      } else if (rect.top > vh * 0.95) {
        // Reset only when scrolled completely back above the section
        setHasEntered(false);
        setCarouselFormed(false);
        setAutoIndex(0);
      }

      if (totalPinned > 0) {
        const rawPinned = -rect.top / totalPinned;
        setPinnedProgress(Math.max(0, Math.min(1, rawPinned)));
      }
    };

    const updateLayout = () => {
      if (trackRef.current && viewportRef.current) {
        const scrollW = trackRef.current.scrollWidth;
        const clientW = viewportRef.current.clientWidth;
        setMaxScrollX(Math.max(scrollW - clientW + 32, 0));
      }
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    const onResize = () => {
      updateLayout();
      updateScroll();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    let resizeObserver: ResizeObserver | undefined;
    if (
      typeof ResizeObserver !== "undefined" &&
      trackRef.current &&
      viewportRef.current
    ) {
      resizeObserver = new ResizeObserver(() => {
        updateLayout();
      });
      resizeObserver.observe(trackRef.current);
      resizeObserver.observe(viewportRef.current);
    }

    updateLayout();
    updateScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      resizeObserver?.disconnect();
    };
  }, []);

  // Wait for alternating up/down cards to finish landing, then brief pause before auto-sliding
  useEffect(() => {
    if (!hasEntered) return;
    const formTimer = window.setTimeout(() => {
      setCarouselFormed(true);
    }, 1550);
    return () => window.clearTimeout(formTimer);
  }, [hasEntered]);

  // Smooth auto-advance after carousel forms & settles, stopping at the end
  useEffect(() => {
    if (!carouselFormed || isPaused || pinnedProgress > 0.14) return;
    if (autoIndex >= STUDENT_CARDS.length - 1) return;

    const delay = autoIndex === 0 ? 900 : 1350;
    const timer = window.setTimeout(() => {
      setAutoIndex((prev) => Math.min(STUDENT_CARDS.length - 1, prev + 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [carouselFormed, isPaused, pinnedProgress, autoIndex]);

  const isScrollDriven = pinnedProgress > 0.14;
  const scrollTravel =
    pinnedProgress <= 0.14
      ? 0
      : pinnedProgress >= 0.9
        ? 1
        : (pinnedProgress - 0.14) / 0.76;

  const autoTravel = autoIndex / (STUDENT_CARDS.length - 1);
  const carouselTravel = isScrollDriven ? scrollTravel : autoTravel;

  const activeIndex = isScrollDriven
    ? Math.min(
        STUDENT_CARDS.length - 1,
        Math.round(scrollTravel * (STUDENT_CARDS.length - 1))
      )
    : autoIndex;

  const scrollToStudent = (index: number) => {
    const clamped = Math.max(0, Math.min(STUDENT_CARDS.length - 1, index));
    setAutoIndex(clamped);

    if (window.innerWidth <= 900 && viewportRef.current && trackRef.current) {
      const targetCard = trackRef.current.children[clamped] as HTMLElement | undefined;
      if (targetCard) {
        targetCard.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
      }
      return;
    }

    if (wrapperRef.current && isScrollDriven) {
      const rect = wrapperRef.current.getBoundingClientRect();
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const totalPinned = wrapperRef.current.offsetHeight - window.innerHeight;
      const targetTravel = clamped / (STUDENT_CARDS.length - 1);
      const targetPinned = 0.14 + targetTravel * 0.76;
      const targetY = scrollTop + rect.top + targetPinned * totalPinned;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  const statusText = !hasEntered
    ? "Ready"
    : !carouselFormed
      ? "Forming Carousel"
      : activeIndex >= STUDENT_CARDS.length - 1
        ? "End of Carousel"
        : isPaused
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
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="relative z-15 mx-auto flex w-full max-w-[1120px] flex-wrap items-end justify-between gap-6 px-5">
          <div>
            <div className="mb-2 text-[13px] font-semibold text-muted">
              Students Learning Across 10+ Countries
            </div>
            <h2 className="mb-0 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[46px]">
              Meet our <span className="font-serif italic font-normal">students.</span>
            </h2>
          </div>
          <p className="mb-1 max-w-[420px] text-[15px] text-muted">
            Confident learners building strong fundamentals every week in live
            1-on-1 sessions.
          </p>
        </div>

        <div
          className={`students-viewport ${hasEntered ? "is-assembled" : ""}`}
          ref={viewportRef}
        >
          <div
            className={`students-carousel-track ${
              isScrollDriven ? "is-scroll-scrub" : "is-auto-glide"
            }`}
            ref={trackRef}
            style={{
              transform: `translate3d(-${carouselTravel * maxScrollX}px, 0, 0)`,
            }}
          >
            {STUDENT_CARDS.map((student, idx) => {
              const fromTop = idx % 2 === 0;
              const isActive = idx === activeIndex && carouselFormed;

              return (
                <div
                  key={student.id}
                  className={`student-carousel-card ${student.accent} ${
                    fromTop ? "from-up" : "from-down"
                  } ${isActive ? "is-active" : ""}`}
                  style={
                    {
                      "--stagger-delay": `${Math.min(idx, 5) * 130}ms`,
                    } as React.CSSProperties
                  }
                  onClick={() => scrollToStudent(idx)}
                >
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-xl border-2 border-line bg-cream">
                    <img
                      src={student.src}
                      alt={`Tuitioned student ${student.id}`}
                      className="h-full w-full object-cover object-top block"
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
