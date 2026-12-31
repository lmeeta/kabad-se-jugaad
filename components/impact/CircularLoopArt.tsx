"use client";

import { Pause, Play } from "lucide-react";
import { useLocale } from "next-intl";
import { useEffect, useRef, useState } from "react";

type StageInfo = {
  id: number;
  shortTitle: string;
  metricBadge: string;
  description: string;
  cardCx: number;
  cardCy: number;
  accentFill: string;
};

const CENTER_X = 360;
const CENTER_Y = 245;
const ROAD_RADIUS = 194;
const CYCLE_DURATION_MS = 12000;

// ViewBox 720x490: large circular road passing directly through all 4 station pills without edge clipping.
const STAGES: readonly StageInfo[] = [
  {
    id: 1,
    shortTitle: "Home Pickup",
    metricBadge: "4,500+ Families",
    description:
      "Nagpur households schedule doorstep pickups for clean, usable goods in under a minute.",
    cardCx: CENTER_X,
    cardCy: CENTER_Y - ROAD_RADIUS,
    accentFill: "rgb(254, 179, 0)",
  },
  {
    id: 2,
    shortTitle: "Weigh & Log",
    metricBadge: "60+ Tonnes / Yr",
    description:
      "Field teams weigh and log every category by phone — replacing paper registers with live data.",
    cardCx: CENTER_X + ROAD_RADIUS,
    cardCy: CENTER_Y,
    accentFill: "rgb(45, 84, 94)",
  },
  {
    id: 3,
    shortTitle: "Repair & Upcycle",
    metricBadge: "350+ Tonnes Diverted",
    description:
      "Workshops repair cycles, furniture, and utensils while upcycling textiles to keep waste out of landfills.",
    cardCx: CENTER_X,
    cardCy: CENTER_Y + ROAD_RADIUS,
    accentFill: "rgb(155, 196, 0)",
  },
  {
    id: 4,
    shortTitle: "People Helped",
    metricBadge: "5,000+ Beneficiaries",
    description:
      "Repaired goods reach families, ZP schools, partner NGOs, and Gadchiroli outreach — tracked openly.",
    cardCx: CENTER_X - ROAD_RADIUS,
    cardCy: CENTER_Y,
    accentFill: "rgb(208, 56, 75)",
  },
];

const STAGES_HI: readonly StageInfo[] = [
  {
    id: 1,
    shortTitle: "घर से पिकअप",
    metricBadge: "4,500+ परिवार",
    description: "नागपुर के परिवार एक मिनट से कम समय में उपयोगी घरेलू सामान के लिए निःशुल्क पिकअप बुक करते हैं।",
    cardCx: CENTER_X,
    cardCy: CENTER_Y - ROAD_RADIUS,
    accentFill: "rgb(254, 179, 0)",
  },
  {
    id: 2,
    shortTitle: "वज़न और लॉग",
    metricBadge: "60+ टन / वर्ष",
    description: "हमारी टीम हर श्रेणी का वज़न मोबाइल पर दर्ज करती है — कागज़ी रजिस्टर की जगह लाइव डेटा।",
    cardCx: CENTER_X + ROAD_RADIUS,
    cardCy: CENTER_Y,
    accentFill: "rgb(45, 84, 94)",
  },
  {
    id: 3,
    shortTitle: "मरम्मत व अपसाइकल",
    metricBadge: "350+ टन बचाया",
    description: "वर्कशॉप में साइकिल, फर्नीचर और बर्तन ठीक होते हैं और कपड़ों से थैले बनाकर कचरा रोका जाता है।",
    cardCx: CENTER_X,
    cardCy: CENTER_Y + ROAD_RADIUS,
    accentFill: "rgb(155, 196, 0)",
  },
  {
    id: 4,
    shortTitle: "जनता तक मदद",
    metricBadge: "5,000+ लाभार्थी",
    description:
      "ठीक किया सामान परिवारों, जिला परिषद स्कूलों, सहयोगी एनजीओ और गड़चिरोली तक पारदर्शी रूप से पहुँचता है।",
    cardCx: CENTER_X - ROAD_RADIUS,
    cardCy: CENTER_Y,
    accentFill: "rgb(208, 56, 75)",
  },
];

export function CircularLoopArt() {
  const locale = useLocale();
  const isHi = locale === "hi";
  const stages = isHi ? STAGES_HI : STAGES;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const shuttleRef = useRef<SVGGElement | null>(null);
  const elapsedRef = useRef(0);
  const lastStageRef = useRef(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || isPaused) {
      return;
    }

    let frameId = 0;
    let lastTimestamp = performance.now();

    const tick = (now: number) => {
      const delta = now - lastTimestamp;
      lastTimestamp = now;
      elapsedRef.current = (elapsedRef.current + delta) % CYCLE_DURATION_MS;

      const angle = (elapsedRef.current / CYCLE_DURATION_MS) * 360;
      if (shuttleRef.current) {
        shuttleRef.current.setAttribute(
          "transform",
          `rotate(${angle.toFixed(2)} ${CENTER_X} ${CENTER_Y})`,
        );
      }

      // Highlight updates only as the road pointer enters each checkpoint quadrant (0, 90, 180, 270 deg).
      const nextStage = Math.floor(((angle + 45) % 360) / 90);
      if (nextStage !== lastStageRef.current) {
        lastStageRef.current = nextStage;
        setActiveIndex(nextStage);
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [isPaused]);

  const activeStage = stages[activeIndex] ?? stages[0]!;

  return (
    <div className={`relative w-full max-w-[780px] ${isPaused ? "loop-paused" : ""}`}>
      <div className="mb-1 flex items-center justify-between gap-2 px-1">
        <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-ink">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-gold" aria-hidden="true" />
          <span>
            {isHi
              ? `पुनः उपयोग चक्र · चरण ${activeStage.id} / 4`
              : `Circular Reuse Road · Step ${activeStage.id} of 4`}
          </span>
        </span>
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          className="glass-btn inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border px-3 text-xs font-bold text-ink"
        >
          {isPaused ? (
            <>
              <Play className="h-3.5 w-3.5 text-pink" aria-hidden="true" />
              <span>{isHi ? "चलाएँ" : "Play"}</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5 text-pink" aria-hidden="true" />
              <span>{isHi ? "रोकें" : "Pause"}</span>
            </>
          )}
        </button>
      </div>

      <svg
        viewBox="0 0 720 490"
        className="mx-auto h-auto w-full overflow-visible"
        role="img"
        aria-label="Kabad Se Jugaad continuous circular road loop: 1. Home Pickup, 2. Weigh and Log, 3. Repair and Upcycle, 4. People Helped"
      >
        <defs>
          <radialGradient id="stageCoreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgb(155, 196, 0)" stopOpacity="0.18" />
            <stop offset="55%" stopColor="rgb(255, 94, 108)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="rgb(254, 179, 0)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx={CENTER_X} cy={CENTER_Y} r="236" fill="url(#stageCoreGlow)" />

        {/* Broad unobstructed circular road: Sand Tan shoulders + Night Blue Shadow lane */}
        <circle
          cx={CENTER_X}
          cy={CENTER_Y}
          r={ROAD_RADIUS}
          fill="none"
          stroke="rgb(225, 179, 130)"
          strokeWidth="58"
        />
        <circle
          cx={CENTER_X}
          cy={CENTER_Y}
          r={ROAD_RADIUS}
          fill="none"
          stroke="rgb(18, 52, 59)"
          strokeWidth="48"
        />

        {/* Static Sleuthe Yellow road center dashes */}
        <circle
          cx={CENTER_X}
          cy={CENTER_Y}
          r={ROAD_RADIUS}
          fill="none"
          stroke="rgb(254, 179, 0)"
          strokeWidth="4"
          strokeDasharray="18 14"
        />

        {/* Directional road arrows strictly inside the circular lane */}
        {[45, 135, 225, 315].map((angle) => (
          <g
            key={angle}
            transform={`rotate(${angle} ${CENTER_X} ${CENTER_Y}) translate(${CENTER_X} ${CENTER_Y - ROAD_RADIUS})`}
            aria-hidden="true"
          >
            <path
              d="M -8 -8 L 10 0 L -8 8 L -3 0 Z"
              fill="rgb(254, 179, 0)"
              stroke="rgb(18, 52, 59)"
              strokeWidth="1"
            />
          </g>
        ))}

        {/* Moving 4-wheeler pickup & drop tempo rotating clockwise inside the center of the broad road */}
        <g ref={shuttleRef} transform={`rotate(0 ${CENTER_X} ${CENTER_Y})`} aria-hidden="true">
          <g transform={`translate(${CENTER_X} ${CENTER_Y - ROAD_RADIUS})`}>
            {/* Soft forward headlight beam cone */}
            <polygon points="16,-6 38,-14 38,14 16,6" fill="rgb(254, 179, 0)" fillOpacity="0.22" />
            {/* Warm underglow keeping tempo crisp against dark asphalt */}
            <ellipse cx="0" cy="0" rx="24" ry="15" fill="rgb(254, 179, 0)" fillOpacity="0.22" />

            {/* 4 Wheels */}
            <rect
              x="-15"
              y="-12"
              width="7"
              height="3.5"
              rx="1.5"
              fill="rgb(18, 52, 59)"
              stroke="rgb(225, 179, 130)"
              strokeWidth="1"
            />
            <rect
              x="-15"
              y="8.5"
              width="7"
              height="3.5"
              rx="1.5"
              fill="rgb(18, 52, 59)"
              stroke="rgb(225, 179, 130)"
              strokeWidth="1"
            />
            <rect
              x="6"
              y="-12"
              width="7"
              height="3.5"
              rx="1.5"
              fill="rgb(18, 52, 59)"
              stroke="rgb(225, 179, 130)"
              strokeWidth="1"
            />
            <rect
              x="6"
              y="8.5"
              width="7"
              height="3.5"
              rx="1.5"
              fill="rgb(18, 52, 59)"
              stroke="rgb(225, 179, 130)"
              strokeWidth="1"
            />

            {/* Open Cargo Bed (rear) carrying collected & repaired goods */}
            <rect
              x="-18"
              y="-10"
              width="20"
              height="20"
              rx="3"
              fill="rgb(255, 245, 215)"
              stroke="rgb(18, 52, 59)"
              strokeWidth="1.5"
            />
            <rect x="-15" y="-7.5" width="7" height="6.5" rx="1.5" fill="rgb(155, 196, 0)" />
            <rect x="-15" y="1" width="6.5" height="6.5" rx="1.5" fill="rgb(208, 56, 75)" />
            <rect x="-6" y="-6" width="5.5" height="12" rx="1.5" fill="rgb(225, 179, 130)" />

            {/* Front Cab & Windshield */}
            <rect
              x="2"
              y="-9.5"
              width="15"
              height="19"
              rx="4.5"
              fill="rgb(254, 179, 0)"
              stroke="rgb(18, 52, 59)"
              strokeWidth="1.5"
            />
            <path
              d="M 10 -7 Q 14.5 0 10 7 L 13.5 6.5 Q 16.5 0 13.5 -6.5 Z"
              fill="rgb(18, 52, 59)"
            />
            {/* Front Headlights */}
            <circle cx="17" cy="-5.5" r="1.8" fill="rgb(255, 253, 247)" />
            <circle cx="17" cy="5.5" r="1.8" fill="rgb(255, 253, 247)" />
          </g>
        </g>

        {/* Center active metric hub */}
        <circle
          cx={CENTER_X}
          cy={CENTER_Y}
          r="92"
          fill="rgb(18, 52, 59)"
          stroke={activeStage.accentFill}
          strokeWidth="5"
          style={{ transition: "stroke 280ms ease" }}
        />
        <circle
          cx={CENTER_X}
          cy={CENTER_Y}
          r="81"
          fill="none"
          stroke="rgba(255, 245, 215, 0.28)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <g key={activeStage.id} className="stage-content-enter">
          <text
            x={CENTER_X}
            y={CENTER_Y - 22}
            textAnchor="middle"
            fill="rgb(254, 179, 0)"
            fontSize="13"
            fontWeight="800"
            letterSpacing="1.2"
          >
            {isHi ? `चरण 0${activeStage.id}` : `STAGE 0${activeStage.id}`}
          </text>
          <text
            x={CENTER_X}
            y={CENTER_Y + 8}
            textAnchor="middle"
            fill="rgb(255, 245, 215)"
            fontSize="18.5"
            fontWeight="800"
          >
            {activeStage.shortTitle}
          </text>
          <text
            x={CENTER_X}
            y={CENTER_Y + 32}
            textAnchor="middle"
            fill="rgba(249, 197, 189, 0.95)"
            fontSize="12.5"
            fontWeight="700"
          >
            {activeStage.metricBadge}
          </text>
        </g>

        {/* 4 Station Nodes: compact numbered milestone pill when inactive; smoothly morphs to full labeled box when active */}
        {stages.map((stage, idx) => {
          const isActive = idx === activeIndex;
          const expandedW = 182;
          const cardW = isActive ? expandedW : 48;
          const cardH = isActive ? 52 : 48;
          const cardRx = isActive ? 15 : 24;
          const x = stage.cardCx - cardW / 2;
          const y = stage.cardCy - cardH / 2;
          const badgeOffsetX = isActive ? -(expandedW / 2 - 25) : 0;
          const textX = stage.cardCx - expandedW / 2 + 45;
          const geomTransition =
            "x 560ms cubic-bezier(0.16, 1, 0.3, 1), y 560ms cubic-bezier(0.16, 1, 0.3, 1), width 560ms cubic-bezier(0.16, 1, 0.3, 1), height 560ms cubic-bezier(0.16, 1, 0.3, 1), rx 560ms cubic-bezier(0.16, 1, 0.3, 1), r 560ms cubic-bezier(0.16, 1, 0.3, 1), stroke 480ms ease, stroke-width 480ms ease, opacity 420ms ease";

          return (
            <g
              key={stage.id}
              style={{
                transform: isActive ? "scale(1.04)" : "scale(1)",
                transformOrigin: `${stage.cardCx}px ${stage.cardCy}px`,
                transition: "transform 560ms cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <rect
                x={x - 6}
                y={y - 6}
                width={cardW + 12}
                height={cardH + 12}
                rx={isActive ? 20 : 28}
                fill="none"
                stroke="rgb(255, 94, 108)"
                strokeWidth="3.5"
                className={isActive ? "beacon-pulse" : ""}
                style={{
                  opacity: isActive ? undefined : 0,
                  transition: geomTransition,
                }}
              />
              <rect
                x={x}
                y={y}
                width={cardW}
                height={cardH}
                rx={cardRx}
                fill="rgb(var(--color-card))"
                fillOpacity={isActive ? 0.84 : 0.74}
                stroke={isActive ? "rgb(208, 56, 75)" : "rgb(255, 255, 255)"}
                strokeOpacity={isActive ? 0.95 : 0.8}
                strokeWidth={isActive ? "3" : "2.5"}
                style={{ transition: geomTransition }}
              />
              <g
                style={{
                  transform: `translateX(${badgeOffsetX}px)`,
                  transition: "transform 560ms cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              >
                <circle
                  cx={stage.cardCx}
                  cy={stage.cardCy}
                  r={isActive ? "13" : "15"}
                  fill={stage.accentFill}
                  style={{ transition: geomTransition }}
                />
                <text
                  x={stage.cardCx}
                  y={stage.cardCy + 5}
                  textAnchor="middle"
                  fill={stage.id === 1 || stage.id === 3 ? "rgb(18, 52, 59)" : "rgb(255, 255, 255)"}
                  fontSize={isActive ? "13" : "14"}
                  fontWeight="800"
                >
                  {stage.id}
                </text>
              </g>
              <text
                x={textX}
                y={stage.cardCy + 5}
                fill="rgb(18, 52, 59)"
                fontSize="14.5"
                fontWeight="800"
                style={{
                  opacity: isActive ? 1 : 0,
                  transform: `translateX(${isActive ? 0 : -10}px)`,
                  transition: isActive
                    ? "opacity 360ms ease 180ms, transform 520ms cubic-bezier(0.16, 1, 0.3, 1) 120ms"
                    : "opacity 160ms ease, transform 300ms ease",
                  pointerEvents: "none",
                }}
              >
                {stage.shortTitle}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Active Stage Description Pill */}
      <div className="glass-card mt-2 rounded-2xl border px-4 py-3.5">
        <div key={activeStage.id} className="stage-content-enter">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-display text-base font-extrabold text-ink">
              <span className="text-pink">
                {activeStage.id}. {activeStage.shortTitle}
              </span>{" "}
              · {activeStage.metricBadge}
            </p>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {stages.map((stage, idx) => (
                <span
                  key={stage.id}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    idx === activeIndex ? "w-7 bg-gold" : "w-2 bg-line"
                  }`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1 text-sm leading-snug text-muted">{activeStage.description}</p>
        </div>
      </div>
    </div>
  );
}
