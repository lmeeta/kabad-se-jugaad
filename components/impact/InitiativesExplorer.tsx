"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Bike,
  CheckCircle2,
  HeartPulse,
  Recycle,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { useState } from "react";

import type { InitiativeSummary } from "@/lib/content/initiatives";
import { Link } from "@/lib/i18n/routing";

type FilterTab = "all" | "active" | "mobility_health" | "seasonal";

const FILTER_TABS: { key: FilterTab; label: string }[] = [
  { key: "all", label: "All Programmes" },
  { key: "active", label: "Active Today" },
  { key: "mobility_health", label: "Mobility & Medical" },
  { key: "seasonal", label: "Seasonal & Gadchiroli" },
];

const INITIATIVE_ICONS: Record<string, typeof Recycle> = {
  "kabad-se-jugaad": Recycle,
  "cycle-bank": Bike,
  "medical-bank": HeartPulse,
  "seasonal-drives": Sparkles,
};

const ACCENT_MAP = {
  gold: {
    badge: "bg-gold text-ink",
    iconBox: "border-gold/45 bg-gold/20 text-ink",
    borderAccent: "border-l-4 border-l-gold",
  },
  teal: {
    badge: "bg-teal text-card",
    iconBox: "border-teal/30 bg-teal/15 text-teal",
    borderAccent: "border-l-4 border-l-teal",
  },
  pink: {
    badge: "bg-pink text-card",
    iconBox: "border-pink/30 bg-pink/15 text-pink",
    borderAccent: "border-l-4 border-l-pink",
  },
  grass: {
    badge: "bg-grass text-ink",
    iconBox: "border-grass/45 bg-grass/20 text-ink",
    borderAccent: "border-l-4 border-l-grass",
  },
} as const;

export function InitiativesExplorer({
  items,
  readMoreLabel,
}: {
  items: readonly InitiativeSummary[];
  readMoreLabel: string;
}) {
  const locale = useLocale();
  const isHi = locale === "hi";
  const [filter, setFilter] = useState<FilterTab>("all");

  const tabs: { key: FilterTab; label: string }[] = isHi
    ? [
        { key: "all", label: "सभी कार्यक्रम" },
        { key: "active", label: "अभी सक्रिय" },
        { key: "mobility_health", label: "मोबिलिटी और मेडिकल" },
        { key: "seasonal", label: "मौसमी व गड़चिरोली" },
      ]
    : FILTER_TABS;

  const filtered = items.filter((item) => {
    if (filter === "all") return true;
    if (filter === "active") return item.slug === "kabad-se-jugaad" || item.slug === "cycle-bank";
    return item.categoryGroup === filter;
  });

  return (
    <section aria-labelledby="programmes-explorer-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2
            id="programmes-explorer-heading"
            className="font-display text-2xl font-extrabold text-ink sm:text-3xl"
          >
            {isHi ? "फाउंडेशन के सभी कार्यक्रम" : "All Foundation Programmes"}
          </h2>
          <p className="mt-1 text-sm text-muted sm:text-base">
            {isHi
              ? "हर अभियान क्या एकत्र करता है और किन तक पहुँचता है — जानने के लिए फ़िल्टर चुनें।"
              : "Filter programmes by focus area to see what each drive collects and who it reaches."}
          </p>
        </div>

        {/* Filter Pill Bar */}
        <div
          role="tablist"
          aria-label={isHi ? "श्रेणी के अनुसार पहल फ़िल्टर करें" : "Filter initiatives by focus"}
          className="flex flex-wrap gap-2"
        >
          {tabs.map((tab) => {
            const isSelected = filter === tab.key;
            return (
              <button
                key={tab.key}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setFilter(tab.key)}
                className={`motion-lift inline-flex min-h-[40px] items-center rounded-full border px-4 text-xs font-extrabold transition-colors ${
                  isSelected
                    ? "border-ink bg-ink text-gold shadow-sm"
                    : "glass-btn text-ink hover:bg-card"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filtered Programme Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((item) => {
          const Icon = INITIATIVE_ICONS[item.slug] ?? Recycle;
          const style = ACCENT_MAP[item.accent];
          return (
            <article
              key={item.slug}
              className={`card-interactive glass-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 sm:p-7 ${style.borderAccent}`}
            >
              {/* Softly blurred initiative-specific background watermark */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
              >
                <Image
                  src={item.bgImageSrc}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="saturate-125 scale-105 object-cover object-center opacity-[0.44] blur-[1.5px] transition-all duration-500 group-hover:scale-110 group-hover:opacity-[0.55] group-hover:blur-[0.5px]"
                />
                <div className="via-card/48 absolute inset-0 bg-gradient-to-br from-card/75 to-card/25" />
              </div>

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${style.badge}`}
                    >
                      {item.tag}
                    </span>
                    <span className="rounded-full border border-line bg-surface px-2.5 py-0.5 text-[10px] font-extrabold text-muted">
                      {item.statusBadge}
                    </span>
                  </div>
                  <span
                    className={`icon-spring flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${style.iconBox}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-extrabold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-ink/80">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2 text-sm font-medium text-ink/95">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-grass"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 rounded-2xl border border-line/70 bg-surface/80 p-3.5 backdrop-blur-sm">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-teal">
                    {isHi ? "सहयोग कैसे करें" : "How to Support"}
                  </p>
                  <p className="mt-0.5 text-xs font-medium leading-relaxed text-ink">
                    {item.howToHelp}
                  </p>
                </div>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-line/70 pt-4">
                <Link
                  href={item.ctaHref}
                  className="inline-flex min-h-[40px] items-center gap-1 text-xs font-extrabold text-teal hover:text-pink"
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowRight className="arrow-slide h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href={`/initiatives/${item.slug}`}
                  className="motion-lift glass-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3.5 text-xs font-extrabold text-pink"
                >
                  <span>{readMoreLabel}</span>
                  <ArrowUpRight className="arrow-slide h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
