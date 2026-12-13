"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  CardHangingClasp,
  HangingCurveSvg,
  type HangingRigMetrics,
  measureHangingRig,
} from "@/components/HangingCurveSvg";

interface CountryCard {
  id: string;
  code: string;
  emoji: string;
  label: string;
  title: string;
  boards: string;
  grades: string;
  flag: string;
  accent: "white" | "lav" | "gold";
  dotColor: string;
  highlights: string[];
}

const COUNTRY_CARDS: CountryCard[] = [
  {
    id: "01",
    code: "US",
    emoji: "🇺🇸",
    label: "US",
    title: "US Curriculum",
    boards: "Common Core, AP & SAT",
    grades: "Grades K–12",
    flag: "/flags/us.png",
    accent: "white",
    dotColor: "#2563eb",
    highlights: [
      "Common Core & Honors",
      "AP Exam & SAT preparation",
      "Elementary to High School",
    ],
  },
  {
    id: "02",
    code: "UK",
    emoji: "🇬🇧",
    label: "UK",
    title: "UK Curriculum",
    boards: "Cambridge & IGCSE",
    grades: "Year 1–13",
    flag: "/flags/uk.png",
    accent: "lav",
    dotColor: "#7c3aed",
    highlights: [
      "Key Stage 1 through 4",
      "IGCSE, GCSE & A-Level",
      "11+ / 13+ entrance tests",
    ],
  },
  {
    id: "03",
    code: "IN",
    emoji: "🇮🇳",
    label: "India",
    title: "Indian Curriculum",
    boards: "CBSE, ICSE & Boards",
    grades: "Class 1–12",
    flag: "/flags/india.png",
    accent: "gold",
    dotColor: "#059669",
    highlights: [
      "NCERT & textbook clarity",
      "10th & 12th Board mocks",
      "JEE, NEET & Olympiad prep",
    ],
  },
  {
    id: "04",
    code: "CA",
    emoji: "🇨🇦",
    label: "Canada",
    title: "Canadian Curriculum",
    boards: "OSSD, Alberta & BC",
    grades: "Grades 1–12",
    flag: "/flags/canada.png",
    accent: "white",
    dotColor: "#dc2626",
    highlights: [
      "OSSD, Alberta & BC tracks",
      "Credit course & homework",
      "EQAO & literacy test drills",
    ],
  },
  {
    id: "05",
    code: "AU",
    emoji: "🇦🇺",
    label: "Australia",
    title: "Australian Curriculum",
    boards: "ACARA, NAPLAN & ATAR",
    grades: "Year 1–12",
    flag: "/flags/australia.png",
    accent: "lav",
    dotColor: "#0d9488",
    highlights: [
      "ACARA National standards",
      "NAPLAN test preparation",
      "ATAR subject coaching",
    ],
  },
];

export default function CountryCarousel() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [carouselFormed, setCarouselFormed] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [trackOffsetX, setTrackOffsetX] = useState(0);
  const [glideMode, setGlideMode] = useState<"auto" | "scrub">("auto");
  const [rigMetrics, setRigMetrics] = useState<HangingRigMetrics>({
    width: 1476,
    height: 110,
    curvePath: "",
    anchors: [],
  });

  const maxScrollRef = useRef(0);
  const activeIndexRef = useRef(0);
  const latestOffsetRef = useRef(0);
  const lastManualScrollYRef = useRef<number | null>(null);
  const isPausedByUserRef = useRef(false);
  const pauseTimerRef = useRef<number | null>(null);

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

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    latestOffsetRef.current = trackOffsetX;
  }, [trackOffsetX]);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startOffset: number;
    moved: boolean;
  }>({ active: false, startX: 0, startOffset: 0, moved: false });

  const updateRigMetrics = useCallback(() => {
    const measured = measureHangingRig(
      trackRef.current,
      cardRefs.current.slice(0, COUNTRY_CARDS.length)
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
    const max = Math.max(0, track.scrollWidth - innerWidth);
    maxScrollRef.current = max;
    return max;
  }, []);

  const getOffsetForIndex = useCallback(
    (index: number) => {
      const maxScroll = computeMaxScroll();
      if (maxScroll <= 0) return 0;
      const ratio = index / Math.max(COUNTRY_CARDS.length - 1, 1);
      return ratio * maxScroll;
    },
    [computeMaxScroll]
  );

  // Trigger entrance animation & track visibility for auto-glide
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsInView(entry.isIntersecting);
          if (entry.isIntersecting) {
            setCarouselFormed(true);
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  // Gentle auto-glide when in view and idle on desktop
  useEffect(() => {
    if (!isInView || isHovered || isDragging) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      if (window.innerWidth <= 900) return;
      if (isPausedByUserRef.current) return;

      const next = (activeIndexRef.current + 1) % COUNTRY_CARDS.length;
      setGlideMode("auto");
      setActiveIndex(next);
      setTrackOffsetX(getOffsetForIndex(next));
    }, 3600);

    return () => window.clearInterval(timer);
  }, [getOffsetForIndex, isDragging, isHovered, isInView]);

  // Sync horizontal glide with vertical pinned scroll & window resize
  useEffect(() => {
    let ticking = false;

    const updateOnScroll = () => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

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

      const rect = wrapper.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;

      const currentScroll = -rect.top;
      if (currentScroll < 0 || currentScroll > totalScrollable) return;

      const progress = Math.min(Math.max(currentScroll / totalScrollable, 0), 1);
      const maxScroll = computeMaxScroll();

      pauseAutoGlide();
      setGlideMode("scrub");
      setTrackOffsetX(progress * maxScroll);
      setActiveIndex(
        Math.min(
          COUNTRY_CARDS.length - 1,
          Math.round(progress * (COUNTRY_CARDS.length - 1))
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

  const scrollToCountry = (index: number) => {
    const safeIdx =
      ((index % COUNTRY_CARDS.length) + COUNTRY_CARDS.length) %
      COUNTRY_CARDS.length;

    pauseAutoGlide();
    lastManualScrollYRef.current = window.scrollY;
    setGlideMode("auto");
    setActiveIndex(safeIdx);

    if (typeof window !== "undefined" && window.innerWidth <= 900) {
      const card = cardRefs.current[safeIdx];
      card?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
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
          COUNTRY_CARDS.length - 1,
          Math.round(ratio * (COUNTRY_CARDS.length - 1))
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
              COUNTRY_CARDS.length - 1,
              Math.round(
                (latestOffsetRef.current / maxScroll) *
                  (COUNTRY_CARDS.length - 1)
              )
            )
          : activeIndexRef.current;
      scrollToCountry(nearestIdx);
      window.setTimeout(() => {
        drag.moved = false;
      }, 60);
    }
  };

  const activeCountry = COUNTRY_CARDS[activeIndex] ?? COUNTRY_CARDS[0];

  return (
    <div
      className="countries-scroll-wrapper"
      ref={wrapperRef}
      id="curricula"
    >
      <div className="countries-sticky-frame">
        {/* Header aligned with StudentCarousel header */}
        <div className="wrap students-header">
          <div>
            <div className="eyebrow">GLOBAL EDUCATION GATEWAYS</div>
            <h2>
              Supporting major school{" "}
              <span className="serif">curriculums.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <p className="students-lead muted">
              Tuitioned connects students to expert tutors trained in
              international curricula and country-specific standards across 10+
              countries.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {COUNTRY_CARDS.map((country, idx) => (
                <button
                  key={country.id}
                  type="button"
                  className={`country-pill-btn ${
                    activeIndex === idx ? "active" : ""
                  }`}
                  onClick={() => scrollToCountry(idx)}
                >
                  <span>{country.emoji}</span> {country.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Country ID Card Horizontal Viewport */}
        <div
          className={`students-viewport select-none cursor-grab active:cursor-grabbing ${
            carouselFormed ? "is-assembled" : ""
          }`}
          ref={viewportRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            finishPointerDrag();
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishPointerDrag}
          onPointerCancel={finishPointerDrag}
        >
          <div
            ref={trackRef}
            className={`students-carousel-track relative items-start gap-6 pt-[66px] ${
              glideMode === "auto" ? "is-auto-glide" : "is-scroll-scrub"
            }`}
            style={{
              transform: `translate3d(-${trackOffsetX}px, 0, 0)`,
            }}
          >
            {/* Single overhead curved line + single vertical hanging line per card */}
            <HangingCurveSvg metrics={rigMetrics} visible={carouselFormed} />

            {COUNTRY_CARDS.map((country, idx) => {
              const fromTop = idx % 2 === 0;
              const isActive = idx === activeIndex && carouselFormed;

              return (
                <div
                  key={country.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`country-id-card ${country.accent} ${
                    fromTop ? "from-up" : "from-down"
                  } ${isActive ? "is-active" : ""}`}
                  style={
                    {
                      "--stagger-delay": `${idx * 120}ms`,
                      marginTop: idx % 2 === 0 ? "12px" : "0px",
                    } as React.CSSProperties
                  }
                  onClick={() => {
                    if (dragStateRef.current.moved) return;
                    scrollToCountry(idx);
                  }}
                >
                  <CardHangingClasp />
                  {/* Top Framed Flag Media Box */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border-2 border-line bg-cream">
                    <img
                      src={country.flag}
                      alt={`${country.title} flag`}
                      className="block h-full w-full object-cover"
                      loading="lazy"
                    />
                    <span className="absolute right-2 top-2 rounded-full border-[1.5px] border-line bg-white/95 px-2 py-0.5 text-[10px] font-extrabold tracking-wide text-ink shadow-[1.5px_1.5px_0_#16130f]">
                      {country.grades}
                    </span>
                  </div>

                  {/* Country ID Details */}
                  <div className="mt-2.5 px-1">
                    <h3 className="text-[16px] font-extrabold leading-tight tracking-tight text-ink">
                      {country.title}
                    </h3>
                    <p className="mt-0.5 text-[11.5px] font-semibold text-muted">
                      {country.boards}
                    </p>

                    <div className="mt-2.5 flex flex-col gap-1.5">
                      {country.highlights.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 rounded-lg border border-line/15 bg-white/80 px-2 py-1 text-[11px] font-semibold text-ink"
                        >
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: country.dotColor }}
                          />
                          <span className="truncate">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Student-ID Style Badge Footer */}
                  <div className="mt-3 flex items-center justify-between px-1 pt-0.5">
                    <span className="rounded-full border-[1.5px] border-line bg-white px-2.5 py-0.5 text-xs font-extrabold tracking-wide text-ink shadow-[1.5px_1.5px_0_#16130f]">
                      #{country.id} · {country.code}
                    </span>
                    <Link
                      href="#demo"
                      onClick={(e) => e.stopPropagation()}
                      className="text-[11.5px] font-extrabold text-ink underline decoration-2 underline-offset-2 transition-colors hover:text-blue"
                    >
                      Book Trial →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Pill Controls Dock (Matches StudentCarousel) */}
        <div className="students-controls-bar">
          <button
            type="button"
            className="students-nav-btn"
            aria-label="Previous country curriculum"
            onClick={() => scrollToCountry(activeIndex - 1)}
          >
            ←
          </button>

          <div className="students-dots-group" aria-label="Choose country">
            {COUNTRY_CARDS.map((country, idx) => (
              <button
                key={country.id}
                type="button"
                className={`students-dot-btn ${
                  activeIndex === idx ? "active" : ""
                }`}
                aria-label={`Show ${country.title}`}
                onClick={() => scrollToCountry(idx)}
              />
            ))}
          </div>

          <span className="students-status-pill">
            {activeCountry.id} / 0{COUNTRY_CARDS.length} · {activeCountry.code}
          </span>

          <button
            type="button"
            className="students-nav-btn"
            aria-label="Next country curriculum"
            onClick={() => scrollToCountry(activeIndex + 1)}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
