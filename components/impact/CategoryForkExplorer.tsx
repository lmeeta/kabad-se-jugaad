"use client";

import {
  ArrowRight,
  BookOpen,
  Cpu,
  GitFork,
  Leaf,
  Shirt,
  Sofa,
  Sparkles,
  Truck,
  Utensils,
} from "lucide-react";
import { useState } from "react";

import { JOURNEY_CATEGORY_FORKS, type JourneyForkKey } from "@/lib/content/journey-forks";
import { Link } from "@/lib/i18n/routing";

const FORK_ICONS: Record<JourneyForkKey, typeof Shirt> = {
  clothes: Shirt,
  furniture: Sofa,
  electronics: Cpu,
  books_toys: BookOpen,
  utensils: Utensils,
};

const TONE_BADGES = {
  pink: "bg-pink text-card border-pink/40",
  gold: "bg-gold text-ink border-gold/60",
  teal: "bg-teal text-card border-teal/40",
  grass: "bg-grass text-ink border-grass/60",
  ink: "bg-ink text-gold border-ink/40",
} as const;

type ForkSplitStats = {
  reusePct: number;
  upcyclePct: number;
  recyclePct: number;
  outcomeUnit: string;
  per10KgYield: number;
  co2PerKg: number;
};

const FORK_SPLIT_ESTIMATES: Record<JourneyForkKey, ForkSplitStats> = {
  clothes: {
    reusePct: 62,
    upcyclePct: 30,
    recyclePct: 8,
    outcomeUnit: "Cloth totes & winter kits",
    per10KgYield: 14,
    co2PerKg: 3.2,
  },
  furniture: {
    reusePct: 74,
    upcyclePct: 16,
    recyclePct: 10,
    outcomeUnit: "Study desks & chairs restored",
    per10KgYield: 2,
    co2PerKg: 1.9,
  },
  electronics: {
    reusePct: 55,
    upcyclePct: 10,
    recyclePct: 35,
    outcomeUnit: "Tested appliances & safe e-waste",
    per10KgYield: 3,
    co2PerKg: 2.8,
  },
  books_toys: {
    reusePct: 82,
    upcyclePct: 12,
    recyclePct: 6,
    outcomeUnit: "Rural student kits assembled",
    per10KgYield: 8,
    co2PerKg: 1.7,
  },
  utensils: {
    reusePct: 78,
    upcyclePct: 8,
    recyclePct: 14,
    outcomeUnit: "Family kitchen sets",
    per10KgYield: 5,
    co2PerKg: 2.4,
  },
};

export function CategoryForkExplorer() {
  const [selectedKey, setSelectedKey] = useState<JourneyForkKey>("clothes");
  const [sampleKg, setSampleKg] = useState<number>(50);

  const activeFork =
    JOURNEY_CATEGORY_FORKS.find((item) => item.key === selectedKey) ?? JOURNEY_CATEGORY_FORKS[0]!;
  const ActiveIcon = FORK_ICONS[activeFork.key];
  const stats = FORK_SPLIT_ESTIMATES[activeFork.key];

  const reuseKg = Math.round((sampleKg * stats.reusePct) / 100);
  const upcycleKg = Math.round((sampleKg * stats.upcyclePct) / 100);
  const recycleKg = Math.max(0, sampleKg - reuseKg - upcycleKg);
  const estimatedYield = Math.max(1, Math.round((sampleKg / 10) * stats.per10KgYield));
  const co2Saved = (sampleKg * stats.co2PerKg).toFixed(1);

  return (
    <section
      id="category-fork"
      aria-labelledby="category-fork-heading"
      className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8"
    >
      <div className="glass-surface rounded-[2rem] border p-6 sm:p-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="glass-btn inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-pink">
              <GitFork className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
              <span>Fork by Item Category</span>
            </span>
            <h2
              id="category-fork-heading"
              className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl"
            >
              See where each item type travels next
            </h2>
            <p className="mt-2 text-sm text-muted sm:text-base">
              Pick a household category to trace workshop sorting, upcycling, or verified recycling
              — then simulate how your donation transforms from scrap to community value.
            </p>
          </div>
          <span className="rounded-full border border-line bg-card/80 px-3 py-1 text-xs font-bold text-muted">
            Workshop pathways · TODO(CONTENT)
          </span>
        </div>

        {/* Interactive Category Fork Selector */}
        <div
          role="tablist"
          aria-label="Choose item category pathway"
          className="mt-6 flex flex-wrap gap-2.5"
        >
          {JOURNEY_CATEGORY_FORKS.map((fork) => {
            const Icon = FORK_ICONS[fork.key];
            const isSelected = fork.key === activeFork.key;
            return (
              <button
                key={fork.key}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedKey(fork.key)}
                className={`motion-lift inline-flex min-h-[46px] items-center gap-2 rounded-2xl border px-4 text-sm font-extrabold transition-colors ${
                  isSelected
                    ? `${TONE_BADGES[fork.accentTone]} shadow-md`
                    : "glass-btn text-ink hover:bg-card"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{fork.title}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Category Journey Panel */}
        <div
          role="tabpanel"
          className="glass-card mt-6 rounded-3xl border p-6 transition-opacity duration-200 sm:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
            <div className="flex items-start gap-3.5">
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${TONE_BADGES[activeFork.accentTone]}`}
              >
                <ActiveIcon className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-extrabold text-ink">
                  {activeFork.title}
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-muted sm:text-base">
                  {activeFork.summary}
                </p>
              </div>
            </div>

            <Link
              href={`/pickup?category=${encodeURIComponent(activeFork.pickupCategorySlug)}`}
              className="motion-lift glass-btn-gold group inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-xl px-5 text-sm font-extrabold text-ink"
            >
              <Truck className="icon-spring h-4 w-4" aria-hidden="true" />
              <span>Donate {activeFork.title}</span>
              <ArrowRight className="arrow-slide h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {activeFork.steps.map((step, idx) => (
              <li key={step.stage} className="rounded-2xl border border-line/80 bg-bg/70 p-5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-ink text-xs font-extrabold text-gold">
                  0{idx + 1}
                </span>
                <h4 className="mt-3 font-display text-lg font-extrabold text-ink">{step.stage}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.detail}</p>
              </li>
            ))}
          </ol>

          {/* Interactive Trash -> Gold Transformation Simulator */}
          <div className="mt-6 rounded-2xl border border-line/80 bg-surface/65 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-gold" aria-hidden="true" />
                <span className="font-display text-base font-extrabold text-ink">
                  Trash → Gold Simulator ({sampleKg} kg batch)
                </span>
              </div>
              <label className="flex items-center gap-3 text-xs font-extrabold text-ink">
                <span>Slide Donation Weight:</span>
                <input
                  type="range"
                  min={10}
                  max={250}
                  step={10}
                  value={sampleKg}
                  onChange={(e) => setSampleKg(Number(e.target.value))}
                  aria-label="Simulate donation weight in kilograms"
                  className="h-2 w-36 cursor-pointer accent-pink sm:w-48"
                />
                <span className="rounded-full bg-ink px-2.5 py-0.5 text-xs font-extrabold text-gold">
                  {sampleKg} kg
                </span>
              </label>
            </div>

            {/* 3-Segment Circular Allocation Bar */}
            <div
              className="mt-4 flex h-3.5 w-full overflow-hidden rounded-full bg-ink/10"
              aria-label="Material recovery split"
            >
              <div
                className="bg-grass transition-all duration-500"
                style={{ width: `${stats.reusePct}%` }}
                title={`Direct Reuse ${stats.reusePct}%`}
              />
              <div
                className="bg-gold transition-all duration-500"
                style={{ width: `${stats.upcyclePct}%` }}
                title={`Upcycled ${stats.upcyclePct}%`}
              />
              <div
                className="bg-teal transition-all duration-500"
                style={{ width: `${stats.recyclePct}%` }}
                title={`Verified Recycler ${stats.recyclePct}%`}
              />
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-line/70 bg-card/80 px-3.5 py-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
                  Direct Reuse ({stats.reusePct}%)
                </p>
                <p className="font-display text-lg font-extrabold text-ink">{reuseKg} kg</p>
              </div>
              <div className="rounded-xl border border-line/70 bg-card/80 px-3.5 py-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
                  Craft &amp; Upcycle ({stats.upcyclePct}%)
                </p>
                <p className="font-display text-lg font-extrabold text-ink">{upcycleKg} kg</p>
              </div>
              <div className="rounded-xl border border-line/70 bg-card/80 px-3.5 py-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
                  Verified Recycle ({stats.recyclePct}%)
                </p>
                <p className="font-display text-lg font-extrabold text-ink">{recycleKg} kg</p>
              </div>
              <div className="rounded-xl border border-grass/50 bg-grass/15 px-3.5 py-2.5">
                <p className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-ink">
                  <Leaf className="h-3 w-3 text-teal" aria-hidden="true" />
                  <span>{stats.outcomeUnit}</span>
                </p>
                <p className="font-display text-lg font-extrabold text-ink">
                  ~{estimatedYield} units · {co2Saved} kg CO₂e
                </p>
              </div>
            </div>
          </div>

          <p className="mt-5 rounded-xl bg-surface/80 px-4 py-3 text-xs font-bold text-ink">
            Outcome: <span className="font-medium text-muted">{activeFork.destinationNote}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
