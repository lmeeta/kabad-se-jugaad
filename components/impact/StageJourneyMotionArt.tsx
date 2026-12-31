"use client";

import { Activity, Bike, PackageCheck, Scale, Sparkles, Truck, X } from "lucide-react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { type PointerEvent, useState } from "react";

type StageJourneyMotionArtProps = {
  stageIndex: number;
  isActive: boolean;
  isPaused: boolean;
  title: string;
  imageSrc: string;
  staticSrc: string;
  imageAlt: string;
};

type HotspotPin = {
  id: string;
  xPct: number;
  yPct: number;
  label: string;
  detail: string;
};

const STAGE_CHIPS = [
  { label: "Live Doorstep Request → Pickup Slot", icon: Truck },
  { label: "Digital Weighbridge → Phone Ledger", icon: Scale },
  { label: "Repair, Stitch Tote Bags → Sort", icon: Bike },
  { label: "City Tempo Delivery → Families & Schools", icon: PackageCheck },
  { label: "Aggregate Views → Public Transparency", icon: Activity },
] as const;

const STAGE_HOTSPOTS: HotspotPin[][] = [
  [
    {
      id: "donor-stack",
      xPct: 45,
      yPct: 55,
      label: "Books & Steel Tiffins",
      detail: "Packed right at the family gate with zero extra plastic wrapping.",
    },
    {
      id: "pushcart",
      xPct: 80,
      yPct: 68,
      label: "Zero-Fee Pickup Cart",
      detail: "Voluntary collection scheduled across Nagpur wards in morning slots.",
    },
  ],
  [
    {
      id: "digital-scale",
      xPct: 44,
      yPct: 76,
      label: "Digital Curbside Scale",
      detail: "Verified kg & item counts recorded on the spot before loading.",
    },
    {
      id: "phone-ledger",
      xPct: 50,
      yPct: 43,
      label: "Instant Phone Ledger",
      detail: "Replaces paper registers — syncing straight to the public impact counter.",
    },
  ],
  [
    {
      id: "wheel-bench",
      xPct: 39,
      yPct: 55,
      label: "Cycle Bank Tuning",
      detail: "Local mechanics true spokes, oil chains, and replace worn brake pads.",
    },
    {
      id: "tote-upcycle",
      xPct: 73,
      yPct: 70,
      label: "Cloth Bag Upcycling",
      detail: "Clean worn cotton curtains & sarees become sturdy reusable tote bags.",
    },
  ],
  [
    {
      id: "city-tempo",
      xPct: 26,
      yPct: 61,
      label: "Direct Community Route",
      detail: "Refurbished bicycles & household kits travel straight to partner hubs.",
    },
    {
      id: "zp-school",
      xPct: 68,
      yPct: 63,
      label: "ZP School & Family Gate",
      detail: "Handed directly to students, Gadchiroli outreach, and local shelters.",
    },
  ],
  [
    {
      id: "diversion-charts",
      xPct: 52,
      yPct: 31,
      label: "Open Material Breakdown",
      detail: "Every donated category publishes weight diverted from municipal landfills.",
    },
    {
      id: "wind-city",
      xPct: 88,
      yPct: 58,
      label: "Nagpur Circular Footprint",
      detail: "Real-time aggregate tracking without exposing any donor personal info.",
    },
  ],
];

const STAGE_CHIPS_HI = [
  { label: "ऑनलाइन अनुरोध → पिकअप स्लॉट", icon: Truck },
  { label: "डिजिटल वज़न काँटा → मोबाइल लेजर", icon: Scale },
  { label: "मरम्मत, थैले सिलाई → छँटाई", icon: Bike },
  { label: "टेम्पो डिलीवरी → परिवार व स्कूल", icon: PackageCheck },
  { label: "कुल आंकड़े → सार्वजनिक पारदर्शिता", icon: Activity },
] as const;

const STAGE_HOTSPOTS_HI: HotspotPin[][] = [
  [],
  [
    {
      id: "digital-scale",
      xPct: 44,
      yPct: 76,
      label: "डिजिटल वज़न काँटा",
      detail: "गाड़ी में लोड करने से पहले मौके पर ही सटीक वज़न और वस्तु संख्या दर्ज की जाती है।",
    },
    {
      id: "phone-ledger",
      xPct: 50,
      yPct: 43,
      label: "त्वरित मोबाइल लेजर",
      detail: "कागज़ी रजिस्टर की जगह मोबाइल ऐप पर सीधे सार्वजनिक इम्पैक्ट डेटा अपडेट होता है।",
    },
  ],
  [
    {
      id: "wheel-bench",
      xPct: 39,
      yPct: 55,
      label: "साइकिल बैंक मरम्मत",
      detail: "स्थानीय मिस्त्री पहिये की तीलियाँ, चेन और ब्रेक दुरुस्त कर साइकिल सुरक्षित बनाते हैं।",
    },
    {
      id: "tote-upcycle",
      xPct: 73,
      yPct: 70,
      label: "कपड़े के थैले की सिलाई",
      detail: "साफ़ पुराने सूती पर्दों और कपड़ों से मज़बूत कपड़े के थैले सिले जाते हैं।",
    },
  ],
  [],
  [
    {
      id: "diversion-charts",
      xPct: 52,
      yPct: 31,
      label: "खुला सामग्री विवरण",
      detail: "दान की गई हर श्रेणी से कचरा डंप में जाने से बचे वज़न को खुले तौर पर प्रकाशित किया जाता है।",
    },
    {
      id: "wind-city",
      xPct: 88,
      yPct: 58,
      label: "नागपुर हरित प्रभाव",
      detail: "किसी भी दानकर्ता की व्यक्तिगत जानकारी उजागर किए बिना रीयल-टाइम कुल आंकड़े।",
    },
  ],
];

export function StageJourneyMotionArt({
  stageIndex,
  isActive,
  isPaused,
  title,
  imageSrc,
  staticSrc,
  imageAlt,
}: StageJourneyMotionArtProps) {
  const locale = useLocale();
  const isHi = locale === "hi";
  const chip = (isHi ? STAGE_CHIPS_HI[stageIndex] : STAGE_CHIPS[stageIndex]) ?? STAGE_CHIPS[0];
  const ChipIcon = chip.icon;
  const showGifOverlays = stageIndex !== 3;
  const sourceHotspots = isHi ? STAGE_HOTSPOTS_HI[stageIndex] : STAGE_HOTSPOTS[stageIndex];
  const hotspots = showGifOverlays ? (sourceHotspots ?? []) : [];
  const [openPinId, setOpenPinId] = useState<string | null>(null);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });

  const openPin = hotspots.find((p) => p.id === openPinId) ?? null;

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (isPaused || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 5).toFixed(2)),
      ry: Number((nx * 6).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{
        transform: isPaused
          ? undefined
          : `perspective(960px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className={`glass-card overflow-hidden rounded-[1.85rem] border p-2.5 transition-all duration-300 ease-out sm:p-3.5 ${
        isActive
          ? "scale-100 shadow-[0_24px_54px_-16px_rgba(18,52,59,0.24)]"
          : "scale-[0.97] opacity-90"
      }`}
    >
      <div
        className={`relative overflow-hidden rounded-2xl border border-line/70 bg-[#FFF5D7] ${
          isActive && !isPaused ? "" : "stage-paused"
        }`}
      >
        {/* Scene 01: Restored previous animated SVG (Doorstep Pickup & Flowing Parcel into Cart) */}
        {stageIndex === 0 ? (
          <svg
            viewBox="0 0 560 390"
            role="img"
            aria-label={title}
            className="h-auto w-full select-none"
          >
            <circle cx="450" cy="84" r="54" fill="rgb(249, 197, 189)" fillOpacity="0.45" />
            <circle cx="130" cy="110" r="68" fill="rgb(225, 179, 130)" fillOpacity="0.32" />
            {/* City skyline silhouettes */}
            <rect
              x="330"
              y="96"
              width="44"
              height="190"
              rx="6"
              fill="rgb(225, 179, 130)"
              fillOpacity="0.45"
            />
            <rect
              x="382"
              y="128"
              width="52"
              height="158"
              rx="6"
              fill="rgb(249, 197, 189)"
              fillOpacity="0.48"
            />
            <rect
              x="442"
              y="82"
              width="48"
              height="204"
              rx="6"
              fill="rgb(225, 179, 130)"
              fillOpacity="0.4"
            />

            {/* Urban Ground Street */}
            <rect
              x="0"
              y="286"
              width="560"
              height="104"
              fill="rgb(225, 179, 130)"
              fillOpacity="0.28"
            />
            <line x1="20" y1="286" x2="540" y2="286" stroke="rgb(18, 52, 59)" strokeWidth="2.5" />

            {/* City Apartment Building on Left */}
            <rect
              x="44"
              y="72"
              width="178"
              height="214"
              rx="10"
              fill="#FFFDF7"
              stroke="rgb(18, 52, 59)"
              strokeWidth="2.5"
            />
            <rect
              x="44"
              y="72"
              width="178"
              height="28"
              rx="6"
              fill="rgb(208, 56, 75)"
              fillOpacity="0.82"
            />
            {/* Windows & Balcony */}
            <rect
              x="66"
              y="118"
              width="48"
              height="44"
              rx="4"
              fill="rgb(45, 84, 94)"
              fillOpacity="0.2"
              stroke="rgb(18, 52, 59)"
              strokeWidth="2"
            />
            <rect
              x="140"
              y="118"
              width="48"
              height="44"
              rx="4"
              fill="rgb(45, 84, 94)"
              fillOpacity="0.2"
              stroke="rgb(18, 52, 59)"
              strokeWidth="2"
            />
            <rect
              x="132"
              y="196"
              width="60"
              height="90"
              rx="6"
              fill="rgb(225, 179, 130)"
              fillOpacity="0.4"
              stroke="rgb(18, 52, 59)"
              strokeWidth="2"
            />
            {/* Apartment gate & potted plant */}
            <rect
              x="66"
              y="216"
              width="46"
              height="70"
              rx="4"
              fill="rgb(18, 52, 59)"
              fillOpacity="0.85"
            />
            <circle
              cx="48"
              cy="260"
              r="16"
              fill="rgb(155, 196, 0)"
              stroke="rgb(18, 52, 59)"
              strokeWidth="2"
            />

            {/* Dashed Pickup Arc Path */}
            <path
              d="M 190 206 Q 290 120 390 210"
              fill="none"
              stroke="rgb(208, 56, 75)"
              strokeWidth="2.5"
              strokeDasharray="7 6"
            />

            {/* Animated Parcel Gliding Along Arc */}
            <g className="journey-arc-parcel">
              <rect
                x="182"
                y="186"
                width="36"
                height="28"
                rx="6"
                fill="rgb(254, 179, 0)"
                stroke="rgb(18, 52, 59)"
                strokeWidth="2.2"
              />
              <line x1="182" y1="200" x2="218" y2="200" stroke="rgb(18, 52, 59)" strokeWidth="2" />
              <line x1="200" y1="186" x2="200" y2="214" stroke="rgb(18, 52, 59)" strokeWidth="2" />
            </g>

            {/* Pickup Trolley & Basket on Right (gently bobbing) */}
            <g className="journey-float">
              <rect
                x="356"
                y="214"
                width="112"
                height="48"
                rx="10"
                fill="rgb(254, 179, 0)"
                stroke="rgb(18, 52, 59)"
                strokeWidth="2.5"
              />
              <rect
                x="374"
                y="184"
                width="38"
                height="30"
                rx="5"
                fill="rgb(249, 197, 189)"
                stroke="rgb(18, 52, 59)"
                strokeWidth="2"
              />
              <rect
                x="418"
                y="192"
                width="34"
                height="22"
                rx="4"
                fill="rgb(155, 196, 0)"
                stroke="rgb(18, 52, 59)"
                strokeWidth="2"
              />
              <path
                d="M 468 216 L 494 176"
                stroke="rgb(18, 52, 59)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle
                cx="382"
                cy="272"
                r="14"
                fill="rgb(18, 52, 59)"
                stroke="#FFFDF7"
                strokeWidth="3"
              />
              <circle
                cx="446"
                cy="272"
                r="14"
                fill="rgb(18, 52, 59)"
                stroke="#FFFDF7"
                strokeWidth="3"
              />
            </g>
          </svg>
        ) : (
          <>
            {showGifOverlays ? (
              <div className="pointer-events-none absolute right-3 top-3 z-20 hidden items-center gap-1 rounded-full border border-ink/15 bg-card/85 px-2.5 py-1 text-[10px] font-bold text-muted shadow-sm backdrop-blur-md sm:flex">
                <Sparkles className="h-2.5 w-2.5 text-gold" aria-hidden="true" />
                <span>{isHi ? "चमकते पिन पर क्लिक करें" : "Click glowing pins"}</span>
              </div>
            ) : null}

            {/* Animated Looping City-Doodle GIF (swaps to static JPG when paused) */}
            <div className="relative overflow-hidden">
              <Image
                src={isPaused ? staticSrc : imageSrc}
                alt={`${imageAlt} (${title})`}
                width={640}
                height={480}
                unoptimized
                className={`h-auto w-full select-none object-cover transition-transform duration-700 ${
                  isActive && !isPaused ? "scale-[1.02]" : "scale-100"
                }`}
              />

              {/* Interactive Hotspot Beacons placed directly over illustrated objects */}
              {hotspots.map((pin) => {
                const isOpen = openPinId === pin.id;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    aria-label={`Inspect ${pin.label}`}
                    aria-expanded={isOpen}
                    onClick={() => setOpenPinId((prev) => (prev === pin.id ? null : pin.id))}
                    style={{ left: `${pin.xPct}%`, top: `${pin.yPct}%` }}
                    className="group/pin absolute z-20 -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                  >
                    {!isPaused ? (
                      <span
                        aria-hidden="true"
                        className="live-dot-ping absolute -inset-2 rounded-full bg-gold/60"
                      />
                    ) : null}
                    <span
                      className={`relative flex h-6 w-6 items-center justify-center rounded-full border-2 border-card text-[10px] font-extrabold shadow-md transition-transform duration-200 group-hover/pin:scale-125 ${
                        isOpen ? "bg-pink text-card" : "bg-ink text-gold"
                      }`}
                    >
                      {isOpen ? "×" : "+"}
                    </span>
                  </button>
                );
              })}

              {/* Open Glassmorphic Hotspot Micro-Story Card */}
              {openPin ? (
                <div
                  role="status"
                  className="stage-content-enter absolute inset-x-3 bottom-3 z-30 rounded-2xl border border-ink/15 bg-card/95 p-3.5 shadow-lg backdrop-blur-md"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-pink">
                        {isHi ? "इस दृश्य के अंदर" : "Inside This Scene"}
                      </p>
                      <p className="font-display text-sm font-extrabold text-ink">
                        {openPin.label}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted">{openPin.detail}</p>
                    </div>
                    <button
                      type="button"
                      aria-label="Close scene note"
                      onClick={() => setOpenPinId(null)}
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface text-ink hover:bg-ink hover:text-card"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          </>
        )}

        {/* Bottom Diorama Telemetry Strip */}
        <div className="flex items-center justify-between gap-2 border-t border-line/60 bg-card/85 px-4 py-2.5 backdrop-blur-md">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold text-ink">
            <ChipIcon className="h-3.5 w-3.5 text-pink" aria-hidden="true" />
            <span>{chip.label}</span>
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
              isActive ? "bg-grass/25 text-ink" : "bg-surface text-muted"
            }`}
          >
            <Sparkles className="h-2.5 w-2.5 text-gold" aria-hidden="true" />
            <span>{isActive ? (isHi ? "सक्रिय" : "Active") : isHi ? "स्क्रॉल" : "Scroll"}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
