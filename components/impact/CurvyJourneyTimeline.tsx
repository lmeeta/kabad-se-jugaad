"use client";

import {
  BarChart3,
  Bike,
  BookOpen,
  Cpu,
  HeartHandshake,
  Pause,
  Play,
  Scale,
  Shirt,
  Sparkles,
  Truck,
  Wrench,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { StageJourneyMotionArt } from "@/components/impact/StageJourneyMotionArt";

export type CurvyStationItem = {
  num: string;
  iconKey: "pickup" | "weigh" | "repair" | "handover" | "dashboard";
  accentKey: "gold" | "teal" | "pink" | "grass" | "ink";
  title: string;
  body: string;
  imageSrc: string;
  staticSrc: string;
  imageAlt: string;
};

type PassportKey = "cycle" | "clothes" | "books" | "appliance";

type ItemPassport = {
  key: PassportKey;
  label: string;
  origin: string;
  icon: typeof Bike;
  stamps: [string, string, string, string, string];
};

const ITEM_PASSPORTS: ItemPassport[] = [
  {
    key: "cycle",
    label: "Old Bicycle",
    origin: "Dharampeth Gate",
    icon: Bike,
    stamps: [
      "Morning slot · Picked up from family gate",
      "11.4 kg logged on curbside app",
      "Spokes trued, chain oiled & brakes tuned",
      "Gifted to Class 8 student, ZP School Hingna",
      "18.2 kg CO₂e saved on public ledger",
    ],
  },
  {
    key: "clothes",
    label: "4 kg Cotton Clothes",
    origin: "Sitabuldi Home",
    icon: Shirt,
    stamps: [
      "Packed in reusable basket at doorstep",
      "4.2 kg dry textiles logged by ward",
      "Wearable shirts sorted; worn cotton stitched into 6 tote bags",
      "Delivered to Khushiyon Ki Diwali & local market stalls",
      "6 plastic-replacing bags added to totals",
    ],
  },
  {
    key: "books",
    label: "Books & Steel Tiffin",
    origin: "Laxmi Nagar",
    icon: BookOpen,
    stamps: [
      "Collected cleanly with zero plastic bags",
      "6.8 kg stationery & steel tiffin logged",
      "Books grouped by grade; steel boxes sanitised",
      "Handed to Gadchiroli outreach reading corner",
      "3 students equipped · logged transparently",
    ],
  },
  {
    key: "appliance",
    label: "Kettle & Toaster",
    origin: "Pratap Nagar",
    icon: Cpu,
    stamps: [
      "Picked up alongside weekly ward van run",
      "3.1 kg small appliances scanned on phone",
      "Cord tested safe; worn heating unit routed to verified e-recycler",
      "Working kettle placed in youth hostel pantry",
      "Zero toxic e-waste sent to Nagpur landfill",
    ],
  },
];

const ITEM_PASSPORTS_HI: ItemPassport[] = [
  {
    key: "cycle",
    label: "पुरानी साइकिल",
    origin: "धरमपेठ गेट",
    icon: Bike,
    stamps: [
      "सुबह का स्लॉट · परिवार के गेट से पिकअप",
      "करबसाइड ऐप पर 11.4 किग्रा दर्ज",
      "तीली सीधी हुई, चेन और ब्रेक दुरुस्त",
      "हिंगना जिला परिषद स्कूल के कक्षा 8 के छात्र को भेंट",
      "सार्वजनिक लेजर पर 18.2 किग्रा CO₂e की बचत दर्ज",
    ],
  },
  {
    key: "clothes",
    label: "4 किग्रा सूती कपड़े",
    origin: "सीताबर्डी घर",
    icon: Shirt,
    stamps: [
      "दरवाज़े पर रियूज़ेबल टोकरी में पैक",
      "वार्ड अनुसार 4.2 किग्रा सूखे कपड़े दर्ज",
      "अच्छे कपड़े छँटे; शेष सूती कपड़े से 6 थैले सिले",
      "खुशियों की दिवाली व स्थानीय बाज़ार स्टॉल तक वितरण",
      "कुल आंकड़ों में प्लास्टिक विकल्प वाले 6 थैले जुड़े",
    ],
  },
  {
    key: "books",
    label: "किताबें और स्टील टिफिन",
    origin: "लक्ष्मी नगर",
    icon: BookOpen,
    stamps: [
      "बिना किसी प्लास्टिक थैली के स्वच्छ संग्रह",
      "6.8 किग्रा स्टेशनरी और स्टील टिफिन दर्ज",
      "किताबें कक्षावार अलग; स्टील डिब्बे सैनिटाइज़ किए",
      "गड़चिरोली रीडिंग कॉर्नर अभियान में सौंपे गए",
      "3 विद्यार्थियों को किट · पारदर्शी रूप से दर्ज",
    ],
  },
  {
    key: "appliance",
    label: "केतली और टोस्टर",
    origin: "प्रताप नगर",
    icon: Cpu,
    stamps: [
      "साप्ताहिक वार्ड वैन राउंड में संग्रह",
      "मोबाइल पर 3.1 किग्रा छोटे उपकरण स्कैन",
      "तार सुरक्षित जाँचे गए; खराब हिस्से प्रमाणित ई-रीसायकलर को भेजे",
      "चालू केतली युवा छात्रावास पेंट्री में पहुँचाई गई",
      "नागपुर लैंडफिल में शून्य जहरीला ई-कचरा",
    ],
  },
];

type CurvyJourneyTimelineProps = {
  stations: CurvyStationItem[];
};

const ICON_MAP = {
  pickup: Truck,
  weigh: Scale,
  repair: Wrench,
  handover: HeartHandshake,
  dashboard: BarChart3,
} as const;

const ACCENT_STYLES = {
  gold: {
    pill: "bg-gold text-ink",
    iconBg: "bg-gold/15 text-ink",
    bar: "bg-gold",
    dot: "bg-gold border-ink",
    stem: "bg-gold",
    activeRing: "ring-2 ring-gold/65 shadow-[0_24px_54px_-14px_rgba(254,179,0,0.34)]",
  },
  teal: {
    pill: "bg-teal text-card",
    iconBg: "bg-teal/15 text-teal",
    bar: "bg-teal",
    dot: "bg-teal border-card",
    stem: "bg-teal",
    activeRing: "ring-2 ring-teal/55 shadow-[0_24px_54px_-14px_rgba(45,84,94,0.28)]",
  },
  pink: {
    pill: "bg-pink text-card",
    iconBg: "bg-pink/15 text-pink",
    bar: "bg-pink",
    dot: "bg-pink border-card",
    stem: "bg-pink",
    activeRing: "ring-2 ring-pink/55 shadow-[0_24px_54px_-14px_rgba(208,56,75,0.28)]",
  },
  grass: {
    pill: "bg-grass text-ink",
    iconBg: "bg-grass/20 text-ink",
    bar: "bg-grass",
    dot: "bg-grass border-ink",
    stem: "bg-grass",
    activeRing: "ring-2 ring-grass/65 shadow-[0_24px_54px_-14px_rgba(155,196,0,0.32)]",
  },
  ink: {
    pill: "bg-ink text-gold",
    iconBg: "bg-ink/10 text-ink",
    bar: "bg-gold",
    dot: "bg-ink border-gold",
    stem: "bg-ink",
    activeRing: "ring-2 ring-ink/45 shadow-[0_24px_54px_-14px_rgba(18,52,59,0.28)]",
  },
} as const;

// Build true-scale CSS pixel bezier S-curve connecting midpoints of 5 equal desktop rows:
// Row centers lie at 10%, 30%, 50%, 70%, 90% of height `h`.
// Odd rows peak right (x = 185); even rows peak left (x = 35).
function buildCurvyRoadPath(h: number): string {
  const y0 = 0;
  const y1 = 0.1 * h;
  const y2 = 0.3 * h;
  const y3 = 0.5 * h;
  const y4 = 0.7 * h;
  const y5 = 0.9 * h;

  return [
    `M 110 ${y0}`,
    `C 110 ${0.042 * h}, 185 ${0.045 * h}, 185 ${y1}`,
    `C 185 ${0.165 * h}, 35 ${0.235 * h}, 35 ${y2}`,
    `C 35 ${0.365 * h}, 185 ${0.435 * h}, 185 ${y3}`,
    `C 185 ${0.565 * h}, 35 ${0.635 * h}, 35 ${y4}`,
    `C 35 ${0.765 * h}, 185 ${0.835 * h}, 185 ${y5}`,
    `C 185 ${0.955 * h}, 110 ${0.958 * h}, 110 ${h}`,
  ].join(" ");
}

function positionTravelerOnCurve(pathEl: SVGPathElement, travelerEl: SVGGElement, targetY: number) {
  const totalLen = pathEl.getTotalLength();
  if (totalLen <= 0) return;

  let lo = 0;
  let hi = totalLen;
  for (let i = 0; i < 14; i += 1) {
    const mid = (lo + hi) * 0.5;
    if (pathEl.getPointAtLength(mid).y < targetY) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  const s = (lo + hi) * 0.5;
  const pt = pathEl.getPointAtLength(s);
  const pPrev = pathEl.getPointAtLength(Math.max(0, s - 4));
  const pNext = pathEl.getPointAtLength(Math.min(totalLen, s + 4));
  const angle = Math.atan2(pNext.y - pPrev.y, pNext.x - pPrev.x) * (180 / Math.PI);

  travelerEl.setAttribute(
    "transform",
    `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) rotate(${angle.toFixed(1)})`,
  );
}

export function CurvyJourneyTimeline({ stations }: CurvyJourneyTimelineProps) {
  const locale = useLocale();
  const isHi = locale === "hi";
  const t = useTranslations("howItWorks");
  const passports = isHi ? ITEM_PASSPORTS_HI : ITEM_PASSPORTS;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const roadTrackRef = useRef<HTMLOListElement | null>(null);
  const roadBasePathRef = useRef<SVGPathElement | null>(null);
  const travelerRef = useRef<SVGGElement | null>(null);
  const clipRectRef = useRef<SVGRectElement | null>(null);
  const mobileBarRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [trackHeight, setTrackHeight] = useState(2000);
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealedCount, setRevealedCount] = useState(1);
  const [roadProgressPct, setRoadProgressPct] = useState(0);
  const [gifsPaused, setGifsPaused] = useState(false);
  const [autoTourRunning, setAutoTourRunning] = useState(false);
  const [selectedPassportKey, setSelectedPassportKey] = useState<PassportKey>("cycle");

  const activePassport = passports.find((p) => p.key === selectedPassportKey) ?? passports[0]!;
  const PassportIcon = activePassport.icon;

  const roadPath = useMemo(() => buildCurvyRoadPath(trackHeight), [trackHeight]);

  const syncScrollState = useCallback(() => {
    const viewportMid = window.innerHeight * 0.54;
    const revealThreshold = window.innerHeight * 0.85;
    let closestIdx = 0;
    let closestDist = Number.POSITIVE_INFINITY;
    let visibleCount = 1;

    rowRefs.current.forEach((el, idx) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const rowMid = rect.top + rect.height * 0.5;
      const dist = Math.abs(rowMid - viewportMid);

      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }

      if (rect.top <= revealThreshold) {
        visibleCount = idx + 1;
      }
    });

    let nextPct = 0;
    let currentHeight = trackHeight;
    if (roadTrackRef.current) {
      const trackRect = roadTrackRef.current.getBoundingClientRect();
      if (trackRect.height > 0) {
        currentHeight = trackRect.height;
        const rawPct = ((viewportMid - trackRect.top) / trackRect.height) * 100;
        nextPct = Math.max(0, Math.min(100, rawPct));
      }
    }

    const revealY = (nextPct / 100) * currentHeight;
    if (clipRectRef.current) {
      clipRectRef.current.setAttribute("height", `${revealY}`);
    }
    if (roadBasePathRef.current && travelerRef.current) {
      positionTravelerOnCurve(roadBasePathRef.current, travelerRef.current, revealY);
    }
    if (mobileBarRef.current) {
      mobileBarRef.current.style.height = `${nextPct}%`;
    }

    setActiveIndex(closestIdx);
    setRevealedCount(visibleCount);
    setRoadProgressPct(nextPct);
  }, [trackHeight]);

  useEffect(() => {
    const trackEl = roadTrackRef.current;
    if (!trackEl) return;

    const measureHeight = () => {
      const h = trackEl.getBoundingClientRect().height;
      if (h > 100) {
        setTrackHeight((prev) => (Math.abs(prev - h) > 2 ? h : prev));
      }
    };

    measureHeight();
    const ro = new ResizeObserver(measureHeight);
    ro.observe(trackEl);

    return () => {
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    let rafId = 0;

    const handleScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        syncScrollState();
      });
    };

    syncScrollState();
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [syncScrollState]);

  const jumpToStage = useCallback((idx: number) => {
    const target = rowRefs.current[idx];
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setGifsPaused(true);
    }
  }, []);

  useEffect(() => {
    if (!autoTourRunning) return;

    let step = activeIndex;
    const stopTourOnUserInput = () => setAutoTourRunning(false);
    window.addEventListener("wheel", stopTourOnUserInput, { passive: true, once: true });
    window.addEventListener("touchstart", stopTourOnUserInput, { passive: true, once: true });

    const intervalId = window.setInterval(() => {
      step = (step + 1) % stations.length;
      jumpToStage(step);
      if (step === stations.length - 1) {
        window.setTimeout(() => setAutoTourRunning(false), 3200);
      }
    }, 3300);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener("wheel", stopTourOnUserInput);
      window.removeEventListener("touchstart", stopTourOnUserInput);
    };
  }, [activeIndex, autoTourRunning, jumpToStage, stations.length]);

  const toggleAutoTour = () => {
    if (autoTourRunning) {
      setAutoTourRunning(false);
      return;
    }
    const startIdx = activeIndex >= stations.length - 1 ? 0 : activeIndex + 1;
    jumpToStage(startIdx);
    setAutoTourRunning(true);
  };

  return (
    <div ref={containerRef} className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
      {/* Interactive Item Passport Bar + Auto-Drive Tempo & GIF Controls */}
      <div className="glass-surface mb-8 rounded-[1.85rem] border p-4 sm:mb-10 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/70 pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/25 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-ink">
              <Sparkles className="h-3.5 w-3.5 text-pink" aria-hidden="true" />
              <span>{isHi ? "वस्तु पासपोर्ट का अनुसरण करें" : "Follow an Item Passport"}</span>
            </span>
            <span className="text-xs font-medium text-muted">
              {isHi
                ? "सभी 5 पड़ावों पर लाइव स्टैम्प देखने के लिए कोई दान की गई वस्तु चुनें"
                : "Pick a donated item to trace its live stamps across all 5 stops"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={toggleAutoTour}
              className={`motion-lift inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-4 text-xs font-extrabold transition-colors ${
                autoTourRunning
                  ? "border-pink/60 bg-pink text-card shadow-md"
                  : "glass-btn-gold text-ink"
              }`}
            >
              {autoTourRunning ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>
                {autoTourRunning
                  ? isHi
                    ? "टेम्पो टूर रोकें"
                    : "Pause Tempo Tour"
                  : isHi
                    ? "ऑटो-ड्राइव टेम्पो"
                    : "Auto-Drive Tempo"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setGifsPaused((prev) => !prev)}
              className="glass-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 text-xs font-bold text-ink"
            >
              {gifsPaused ? (
                <Play className="h-3.5 w-3.5 text-pink" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
              )}
              <span>
                {gifsPaused
                  ? isHi
                    ? "एनीमेशन चलाएँ"
                    : "Play GIFs"
                  : isHi
                    ? "एनीमेशन रोकें"
                    : "Pause GIFs"}
              </span>
            </button>
          </div>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
          {/* Item Passport Pills */}
          <div
            role="tablist"
            aria-label={isHi ? "अनुसरण करने हेतु पासपोर्ट चुनें" : "Choose item passport to trace"}
            className="flex flex-wrap gap-2"
          >
            {passports.map((item) => {
              const Icon = item.icon;
              const isChosen = item.key === activePassport.key;
              return (
                <button
                  key={item.key}
                  role="tab"
                  type="button"
                  aria-selected={isChosen}
                  onClick={() => setSelectedPassportKey(item.key)}
                  className={`inline-flex min-h-[38px] items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-extrabold transition-all ${
                    isChosen
                      ? "border-ink bg-ink text-gold shadow-sm"
                      : "glass-btn text-ink hover:bg-card"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Compact 01..05 Stage Jump Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {stations.map((station, idx) => {
              const isCurrent = idx === activeIndex;
              const accent = ACCENT_STYLES[station.accentKey];
              return (
                <button
                  key={station.num}
                  type="button"
                  onClick={() => {
                    setAutoTourRunning(false);
                    jumpToStage(idx);
                  }}
                  title={station.title}
                  className={`glass-btn inline-flex min-h-[34px] items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-extrabold transition-all duration-300 ${
                    isCurrent
                      ? "scale-105 border-pink/60 bg-card text-ink shadow-md"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  <span
                    className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-extrabold ${accent.pill}`}
                  >
                    {station.num}
                  </span>
                  <span className="hidden xl:inline">{station.title.replace(/^\d+\.\s*/, "")}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="relative">
        {/* Mobile vertical progress rail */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-1 rounded-full bg-line lg:hidden"
          aria-hidden="true"
        >
          <div
            ref={mobileBarRef}
            className="w-full rounded-full bg-gradient-to-b from-gold via-pink to-grass"
            style={{ height: `${roadProgressPct}%` }}
          />
        </div>

        {/* Desktop Serpentine Curvy Road Track down the Center Spine (1:1 CSS px coordinates) */}
        <div
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[220px] -translate-x-1/2 lg:block"
          aria-hidden="true"
        >
          <svg
            width="220"
            height={trackHeight}
            viewBox={`0 0 220 ${trackHeight}`}
            className="h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient
                id="ksjCurvyRoadGrad"
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="0"
                x2="0"
                y2={trackHeight}
              >
                <stop offset="0%" stopColor="rgb(254, 179, 0)" />
                <stop offset="32%" stopColor="rgb(45, 84, 94)" />
                <stop offset="66%" stopColor="rgb(208, 56, 75)" />
                <stop offset="100%" stopColor="rgb(155, 196, 0)" />
              </linearGradient>

              {/* Clip rect synced 1:1 with live scroll vertical reveal */}
              <clipPath id="ksjRoadRevealClip">
                <rect
                  ref={clipRectRef}
                  x="-24"
                  y="0"
                  width="268"
                  height={(roadProgressPct / 100) * trackHeight}
                />
              </clipPath>
            </defs>

            {/* Outer Sand-Tan road curb */}
            <path
              d={roadPath}
              fill="none"
              stroke="rgb(225, 179, 130)"
              strokeOpacity="0.52"
              strokeWidth="20"
              strokeLinecap="round"
            />

            {/* Main Night Blue base asphalt S-road */}
            <path
              ref={roadBasePathRef}
              d={roadPath}
              fill="none"
              stroke="rgb(18, 52, 59)"
              strokeOpacity="0.2"
              strokeWidth="12"
              strokeLinecap="round"
            />

            {/* Illuminated palette-gradient progress road clipped accurately down to live scroll height */}
            <path
              d={roadPath}
              fill="none"
              stroke="url(#ksjCurvyRoadGrad)"
              strokeWidth="9"
              strokeLinecap="round"
              clipPath="url(#ksjRoadRevealClip)"
            />

            {/* Static warm cream road center dashes */}
            <path
              d={roadPath}
              fill="none"
              stroke="rgb(255, 245, 215)"
              strokeOpacity="0.78"
              strokeWidth="2.5"
              strokeDasharray="12 10"
            />

            {/* Live scroll-driven miniature tempo gliding along the S-bend curve */}
            <g ref={travelerRef} transform="translate(110 0)">
              <circle cx="0" cy="0" r="18" fill="rgb(254, 179, 0)" fillOpacity="0.26" />
              <rect
                x="-12"
                y="-8"
                width="24"
                height="16"
                rx="6"
                fill="rgb(18, 52, 59)"
                stroke="#FFFDF7"
                strokeWidth="2"
              />
              <rect x="-8" y="-5" width="11" height="10" rx="2" fill="rgb(254, 179, 0)" />
              <rect x="4" y="-5" width="5" height="10" rx="2" fill="rgb(208, 56, 75)" />
            </g>
          </svg>
        </div>

        {/* 5 Equal-Height Desktop Rows aligned with SVG anchors at 10%, 30%, 50%, 70%, 90% */}
        <ol
          ref={roadTrackRef}
          className="relative space-y-10 lg:grid lg:auto-rows-fr lg:grid-cols-1 lg:space-y-0"
        >
          {stations.map((station, idx) => {
            const Icon = ICON_MAP[station.iconKey];
            const accent = ACCENT_STYLES[station.accentKey];
            const cardOnRight = idx % 2 === 0;
            const isRevealed = idx < revealedCount;
            const isActive = idx === activeIndex;
            const nodeAnchorPct = idx * 20 + 10;
            const isReached = roadProgressPct >= nodeAnchorPct - 2;
            const progressPct = Math.round(((idx + 1) / stations.length) * 100);

            const stageCard = (
              <div
                className={`glass-card relative overflow-hidden rounded-[1.85rem] border p-6 transition-all duration-700 sm:p-8 ${
                  isActive
                    ? accent.activeRing
                    : isRevealed
                      ? "opacity-90 hover:opacity-100"
                      : "opacity-30"
                }`}
              >
                {/* Faint oversized watermark step number like reference */}
                <span
                  className="pointer-events-none absolute right-5 top-3 select-none font-display text-6xl font-extrabold leading-none text-ink/[0.06] sm:text-7xl"
                  aria-hidden="true"
                >
                  {station.num}
                </span>

                <div className="relative z-10 flex items-center gap-3">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${accent.iconBg}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span
                    className={`inline-flex rounded-full px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider ${accent.pill}`}
                  >
                    {t("stationLabel")} {station.num}
                  </span>
                </div>

                <h2 className="relative z-10 mt-4 font-display text-2xl font-extrabold text-ink sm:text-3xl">
                  {station.title}
                </h2>
                <p className="relative z-10 mt-2.5 text-base leading-relaxed text-muted">
                  {station.body}
                </p>

                {/* Live Item Passport Stamp for the selected donation */}
                <div className="border-ink/12 relative z-10 mt-4 rounded-2xl border bg-surface/75 px-3.5 py-2.5">
                  <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-teal">
                    <PassportIcon className="h-3.5 w-3.5 text-pink" aria-hidden="true" />
                    <span>
                      {isHi ? "पासपोर्ट" : "Passport"} · {activePassport.label} (
                      {activePassport.origin})
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-bold text-ink">
                    {activePassport.stamps[idx] ?? ""}
                  </p>
                </div>

                {/* Step progress indicator matching reference card footer */}
                <div className="relative z-10 mt-5 flex items-center gap-3">
                  <span className="shrink-0 font-mono text-xs font-bold tracking-wider text-muted">
                    {t("stepLabel")} {station.num} / 0{stations.length}
                  </span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${accent.bar}`}
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              </div>
            );

            const stageArtwork = (
              <StageJourneyMotionArt
                stageIndex={idx}
                isActive={isActive}
                isPaused={gifsPaused}
                title={station.title}
                imageSrc={station.imageSrc}
                staticSrc={station.staticSrc}
                imageAlt={station.imageAlt}
              />
            );

            return (
              <li
                key={station.num}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                data-stage-index={idx}
                className={`relative transition-all duration-700 ease-out lg:py-8 ${
                  isRevealed
                    ? "translate-y-0 scale-100 opacity-100"
                    : "translate-y-8 scale-[0.97] opacity-25"
                }`}
              >
                {/* Mobile & Tablet single-column card stacked beside the mobile rail */}
                <div className="relative space-y-4 pl-6 sm:pl-8 lg:hidden">
                  <span
                    className={`absolute -left-[6px] top-6 h-4 w-4 rounded-full border-2 transition-all duration-300 ${
                      isReached ? accent.dot : "border-line bg-card"
                    } ${isActive ? "scale-125 shadow-md" : ""}`}
                    aria-hidden="true"
                  />
                  {stageArtwork}
                  {stageCard}
                </div>

                {/* Desktop alternating 3-column serpentine road layout */}
                <div className="hidden lg:grid lg:grid-cols-[1fr_220px_1fr] lg:items-center">
                  {/* Left Column */}
                  <div className={cardOnRight ? "pr-6" : "pr-0"}>
                    {cardOnRight ? stageArtwork : stageCard}
                  </div>

                  {/* Center 220px Curvy Road Anchor Column */}
                  <div className="relative h-full min-h-[120px]" aria-hidden="true">
                    {cardOnRight ? (
                      <>
                        {/* Horizontal connector arm extending right from curve peak x=185px */}
                        <div
                          className={`absolute left-[185px] right-0 top-1/2 h-[3px] -translate-y-1/2 transition-all duration-500 ${
                            isActive || isReached ? accent.stem : "bg-line"
                          }`}
                        />
                        {/* Glowing node dot centered directly on the curve peak x=185px */}
                        <span
                          className={`absolute left-[185px] top-1/2 z-10 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 transition-all duration-300 ${
                            isReached ? accent.dot : "border-line bg-card"
                          } ${isActive ? "scale-125 shadow-[0_0_22px_rgba(254,179,0,0.75)]" : ""}`}
                        >
                          <span className="h-2 w-2 rounded-full bg-card" />
                        </span>
                      </>
                    ) : (
                      <>
                        {/* Horizontal connector arm extending left from curve peak x=35px */}
                        <div
                          className={`absolute left-0 right-[185px] top-1/2 h-[3px] -translate-y-1/2 transition-all duration-500 ${
                            isActive || isReached ? accent.stem : "bg-line"
                          }`}
                        />
                        {/* Glowing node dot centered directly on the curve peak x=35px */}
                        <span
                          className={`absolute left-[35px] top-1/2 z-10 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 transition-all duration-300 ${
                            isReached ? accent.dot : "border-line bg-card"
                          } ${isActive ? "scale-125 shadow-[0_0_22px_rgba(208,56,75,0.6)]" : ""}`}
                        >
                          <span className="h-2 w-2 rounded-full bg-card" />
                        </span>
                      </>
                    )}
                  </div>

                  {/* Right Column */}
                  <div className={cardOnRight ? "pl-0" : "pl-6"}>
                    {cardOnRight ? stageCard : stageArtwork}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
