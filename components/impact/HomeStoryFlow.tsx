"use client";

import { useEffect, useRef, useState } from "react";

export type HomeChapter = {
  id: string;
  label: string;
};

type HomeStoryFlowProps = {
  chapters: HomeChapter[];
  children: React.ReactNode;
};

export function HomeStoryFlow({ chapters, children }: HomeStoryFlowProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const seamWaveRef = useRef<HTMLDivElement | null>(null);
  const seamBarRef = useRef<HTMLDivElement | null>(null);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showFloatingRail, setShowFloatingRail] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const allowMotion = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

    const updateProgress = () => {
      rafId = 0;
      const el = wrapperRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight * 0.55);
      const passed = window.innerHeight * 0.55 - rect.top;
      const pct = Math.max(0, Math.min(100, (passed / total) * 100));
      setScrollPct(pct);

      // Scroll-scrubbed entrance curve right as Section 1 (Landing) hands off to Section 2
      const entryProgress = Math.max(
        0,
        Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight * 0.45)),
      );
      if (allowMotion && seamWaveRef.current) {
        seamWaveRef.current.style.transform = `translate3d(0, ${((1 - entryProgress) * 14).toFixed(1)}px, 0) scaleY(${(0.45 + entryProgress * 0.55).toFixed(3)})`;
        seamWaveRef.current.style.opacity = `${(0.35 + entryProgress * 0.65).toFixed(3)}`;
      }
      if (allowMotion && seamBarRef.current) {
        seamBarRef.current.style.transform = `scaleX(${(0.15 + entryProgress * 0.85).toFixed(3)})`;
      }

      // Apply subtle compositor scroll-lift to each section container for tactile chapter glide
      const probeY = window.innerHeight * 0.52;
      let nextActiveIdx = 0;

      chapters.forEach((ch, idx) => {
        const target = document.getElementById(ch.id);
        if (!target) return;
        const cRect = target.getBoundingClientRect();
        if (cRect.top <= probeY) {
          nextActiveIdx = idx;
        }
        if (allowMotion) {
          const enterRatio = Math.max(
            0,
            Math.min(1, (window.innerHeight * 0.95 - cRect.top) / (window.innerHeight * 0.45)),
          );
          const shiftY = (1 - enterRatio) * 16;
          target.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0)`;
        }
      });

      setActiveIndex(nextActiveIdx);
      setShowFloatingRail(rect.top < window.innerHeight * 0.68 && rect.bottom > 180);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [chapters]);

  const scrollToChapter = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const activeChapter = chapters[activeIndex] ?? chapters[0];

  return (
    <div ref={wrapperRef} className="relative overflow-hidden bg-bg">
      {/* Smooth Curved Wave Morph Seam right under untouched Landing Section */}
      <div
        ref={seamWaveRef}
        aria-hidden="true"
        className="pointer-events-none relative z-10 -mt-1 w-full origin-top will-change-transform"
      >
        <svg viewBox="0 0 1440 44" preserveAspectRatio="none" className="block h-7 w-full sm:h-10">
          <path
            d="M 0 0 L 1440 0 L 1440 8 C 1100 42, 760 40, 420 18 C 220 6, 95 16, 0 28 Z"
            fill="rgb(var(--color-surface))"
            fillOpacity="0.88"
          />
        </svg>
        <div
          ref={seamBarRef}
          className="mx-auto -mt-2 h-[2px] max-w-md origin-center rounded-full bg-gradient-to-r from-transparent via-gold/75 to-transparent"
          style={{ transform: "scaleX(0.2)" }}
        />
      </div>

      {/* Floating Scroll Chapter Pill (Desktop xl+ right edge) */}
      <aside
        aria-label="Page story progress"
        className={`fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 transition-all duration-500 xl:block ${
          showFloatingRail
            ? "translate-x-0 opacity-100"
            : "pointer-events-none translate-x-6 opacity-0"
        }`}
      >
        <div className="glass-surface relative flex flex-col items-center gap-3 rounded-full border px-2.5 py-4 shadow-lg">
          <span className="font-mono text-[9px] font-extrabold text-pink">0{activeIndex + 1}</span>
          <div className="relative flex flex-col gap-3">
            <div className="absolute bottom-1 left-1/2 top-1 w-0.5 -translate-x-1/2 rounded-full bg-ink/10">
              <div
                className="w-full rounded-full bg-gradient-to-b from-gold via-pink to-grass transition-[height] duration-150"
                style={{ height: `${scrollPct}%` }}
              />
            </div>

            {chapters.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => scrollToChapter(chapter.id)}
                  title={chapter.label}
                  aria-label={`Jump to ${chapter.label}`}
                  className="group relative z-10 flex items-center justify-center focus:outline-none"
                >
                  <span
                    className={`h-3 w-3 rounded-full border-2 transition-all duration-300 ${
                      isActive
                        ? "scale-125 border-ink bg-gold shadow-[0_0_12px_rgba(254,179,0,0.85)]"
                        : "border-ink/30 bg-card group-hover:scale-110 group-hover:border-pink"
                    }`}
                  />
                  <span className="pointer-events-none absolute right-7 whitespace-nowrap rounded-full border border-ink/15 bg-card/95 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-ink opacity-0 shadow-sm backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                    {chapter.label}
                  </span>
                </button>
              );
            })}
          </div>
          {activeChapter ? (
            <span className="sr-only">Current section: {activeChapter.label}</span>
          ) : null}
        </div>
      </aside>

      {/* Main Content Flow */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
