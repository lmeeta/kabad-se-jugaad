import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bike,
  CalendarClock,
  CheckCircle2,
  Compass,
  HandHeart,
  HeartHandshake,
  HeartPulse,
  Home,
  MessageCircle,
  Recycle,
  Scale,
  Sparkles,
  Truck,
  Wrench,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

import { CategoryBreakdown } from "@/components/impact/CategoryBreakdown";
import { CircularLoopArt } from "@/components/impact/CircularLoopArt";
import { DestinationBreakdown } from "@/components/impact/DestinationBreakdown";
import { GoalTrackerCard } from "@/components/impact/GoalTrackerCard";
import { HowWeCountPanel } from "@/components/impact/HowWeCountPanel";
import { KpiCards } from "@/components/impact/KpiCards";
import { MonthlyTrendChart } from "@/components/impact/MonthlyTrendChart";
import { OperationalScopePreview } from "@/components/impact/OperationalScopePreview";
import { INITIATIVES } from "@/lib/content/initiatives";
import { Link } from "@/lib/i18n/routing";
import {
  formatIndianNumber,
  formatIstDate,
  formatTonnesFromKg,
  getPublicImpactSnapshot,
} from "@/lib/impact/metrics";

export const revalidate = 120;

const INITIATIVE_ICONS: Record<string, typeof Recycle> = {
  "kabad-se-jugaad": Recycle,
  "cycle-bank": Bike,
  "medical-bank": HeartPulse,
  "seasonal-drives": Sparkles,
};

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "dashboard" });
  const howT = await getTranslations({ locale, namespace: "howItWorks" });
  const initT = await getTranslations({ locale, namespace: "initiatives" });
  const snapshot = await getPublicImpactSnapshot();
  const whatsappChannel = process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL;

  const lastUpdatedLabel = snapshot.freshness?.lastUpdatedOn
    ? formatIstDate(snapshot.freshness.lastUpdatedOn, locale)
    : formatIstDate(snapshot.approvedBaseline.asOfDate, locale);

  const hasMonthlyOrCategoryLogs =
    snapshot.byMonth.length > 0 ||
    snapshot.byCategory.some(
      (cat) => cat.collectedKg > 0 || cat.collectedCount > 0 || cat.distributedKg > 0,
    );

  const heroCollected =
    snapshot.hasLiveData && snapshot.totals
      ? `${formatTonnesFromKg(snapshot.totals.totalCollectedKg)} t`
      : `${snapshot.approvedBaseline.collectedTonnesLabel} t`;
  const heroFamilies =
    snapshot.hasLiveData && snapshot.totals
      ? formatIndianNumber(snapshot.totals.totalFamilies)
      : snapshot.approvedBaseline.familiesLabel;
  const heroBeneficiaries =
    snapshot.hasLiveData && snapshot.totals
      ? formatIndianNumber(snapshot.totals.totalBeneficiaries)
      : snapshot.approvedBaseline.beneficiariesLabel;

  const journeyPreview = [
    {
      step: "01",
      icon: Truck,
      accent: "bg-gold/25 text-ink border-gold/50",
      title: howT("stations.s1Title"),
      body: howT("stations.s1Body"),
    },
    {
      step: "02",
      icon: Scale,
      accent: "bg-teal/15 text-teal border-teal/30",
      title: howT("stations.s2Title"),
      body: howT("stations.s2Body"),
    },
    {
      step: "03",
      icon: Wrench,
      accent: "bg-grass/25 text-ink border-grass/50",
      title: howT("stations.s3Title"),
      body: howT("stations.s3Body"),
    },
    {
      step: "04",
      icon: HeartHandshake,
      accent: "bg-pink/15 text-pink border-pink/30",
      title: howT("stations.s4Title"),
      body: howT("stations.s4Body"),
    },
  ];

  const heroProofItems = [
    {
      value: heroCollected,
      label: t("kpi.collectedTitle"),
      icon: Recycle,
      tone: "text-ink bg-grass/30",
    },
    {
      value: heroFamilies,
      label: t("kpi.familiesTitle"),
      icon: Home,
      tone: "text-ink bg-gold/25",
    },
    {
      value: heroBeneficiaries,
      label: t("kpi.beneficiariesTitle"),
      icon: HeartHandshake,
      tone: "text-pink bg-blush/50",
    },
  ];

  return (
    <div>
      {/* Section 1: Seamless blended Ragin Beige first half into progressive Trash-to-Gold waves */}
      <section className="relative flex min-h-svh flex-col justify-between overflow-hidden border-b border-line bg-surface pt-[82px] text-ink">
        {/* Desktop: Smooth soft-feathered blend from warm Ragin Beige first half into flowing second-half growth waves */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 860"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
        >
          <defs>
            <filter id="softCurveBlur" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="38" />
            </filter>
            <filter id="softWaveBlur" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="44" />
            </filter>
            <mask id="heroBaseBlendMask">
              <rect x="0" y="0" width="1440" height="860" fill="black" />
              <path
                d="M 960 -80 C 835 170, 640 420, 585 680 C 570 760, 585 850, 600 940 L 1540 940 L 1540 -80 Z"
                fill="white"
                filter="url(#softCurveBlur)"
              />
            </mask>
            <mask id="heroWavesBlendMask">
              <rect x="0" y="0" width="1440" height="860" fill="black" />
              <path
                d="M 985 -80 C 865 170, 675 430, 620 685 C 605 765, 615 850, 630 940 L 1540 940 L 1540 -80 Z"
                fill="white"
                filter="url(#softWaveBlur)"
              />
            </mask>
            <linearGradient id="rightPinkWash" x1="100%" y1="15%" x2="48%" y2="55%">
              <stop offset="0%" stopColor="rgb(var(--color-blush))" stopOpacity="0.34" />
              <stop offset="45%" stopColor="rgb(var(--color-blush))" stopOpacity="0.14" />
              <stop offset="100%" stopColor="rgb(var(--color-blush))" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="trashToGoldGrad" x1="42%" y1="92%" x2="100%" y2="18%">
              <stop offset="0%" stopColor="rgb(var(--color-sand-shadow))" stopOpacity="0.18" />
              <stop offset="48%" stopColor="rgb(var(--color-sand))" stopOpacity="0.32" />
              <stop offset="100%" stopColor="rgb(var(--color-gold))" stopOpacity="0.52" />
            </linearGradient>
          </defs>

          {/* Soft ivory backdrop sweeping gracefully from the marked yellow-shade curve to the right edge */}
          <rect
            x="0"
            y="0"
            width="1440"
            height="860"
            fill="rgb(var(--color-bg))"
            mask="url(#heroBaseBlendMask)"
          />

          {/* Very light blush pink blend glowing softly from the right edge */}
          <rect
            x="0"
            y="0"
            width="1440"
            height="860"
            fill="url(#rightPinkWash)"
            mask="url(#heroBaseBlendMask)"
          />

          {/* Flowing Trash-to-Gold growth waves emerging softly out of the center transition */}
          <g mask="url(#heroWavesBlendMask)">
            {/* Wave 1: Humble origin ("Kabad" / unused goods) */}
            <path
              d="M 520 715 C 720 695, 935 520, 1170 250 C 1285 118, 1370 46, 1440 16 L 1440 860 L 520 860 Z"
              fill="rgb(var(--color-stone))"
              fillOpacity="0.09"
            />

            {/* Wave 2: Community sorting & care (Misty Pink blush) */}
            <path
              d="M 530 765 C 745 750, 970 595, 1205 350 C 1315 238, 1385 182, 1440 142 L 1440 860 L 530 860 Z"
              fill="rgb(var(--color-blush))"
              fillOpacity="0.34"
            />

            {/* Wave 3: Craftsmanship & Sand Tan progression */}
            <path
              d="M 545 805 C 775 795, 1010 660, 1245 450 C 1340 362, 1400 310, 1440 272 L 1440 860 L 545 860 Z"
              fill="rgb(var(--color-sand))"
              fillOpacity="0.34"
            />

            {/* Wave 4: Sustainability & Eco Diversion crest (Grassy Green) */}
            <path
              d="M 565 838 C 810 830, 1050 725, 1280 540 C 1358 476, 1404 432, 1440 400 L 1440 860 L 565 860 Z"
              fill="rgb(var(--color-grass))"
              fillOpacity="0.22"
            />

            {/* Wave 5: Value Realized — Someone's Trash Becoming Someone's Gold */}
            <path
              d="M 585 860 C 845 855, 1095 780, 1315 628 C 1378 584, 1414 552, 1440 526 L 1440 860 L 585 860 Z"
              fill="url(#trashToGoldGrad)"
            />
          </g>
        </svg>

        {/* Mobile: Smooth vertical fade from Ragin Beige upper text half into subtle lower-half growth waves */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 420"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[50%] w-full lg:hidden"
        >
          <defs>
            <linearGradient id="mobileBlendGrad" x1="0%" y1="0%" x2="0%" y2="28%">
              <stop offset="0%" stopColor="white" stopOpacity="0" />
              <stop offset="100%" stopColor="white" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="mobilePinkWash" x1="100%" y1="15%" x2="20%" y2="70%">
              <stop offset="0%" stopColor="rgb(var(--color-blush))" stopOpacity="0.3" />
              <stop offset="100%" stopColor="rgb(var(--color-blush))" stopOpacity="0" />
            </linearGradient>
            <mask id="mobileHeroMask">
              <rect x="0" y="0" width="800" height="420" fill="url(#mobileBlendGrad)" />
            </mask>
          </defs>
          <g mask="url(#mobileHeroMask)">
            <rect x="0" y="0" width="800" height="420" fill="rgb(var(--color-bg))" />
            <rect x="0" y="0" width="800" height="420" fill="url(#mobilePinkWash)" />
            <path
              d="M 0 325 Q 340 275 800 115 L 800 420 L 0 420 Z"
              fill="rgb(var(--color-blush))"
              fillOpacity="0.34"
            />
            <path
              d="M 0 370 Q 390 325 800 195 L 800 420 L 0 420 Z"
              fill="rgb(var(--color-grass))"
              fillOpacity="0.2"
            />
            <path
              d="M 0 398 Q 435 362 800 255 L 800 420 L 0 420 Z"
              fill="rgb(var(--color-gold))"
              fillOpacity="0.36"
            />
          </g>
        </svg>
        <div
          aria-hidden="true"
          className="hero-orb-a pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-gold/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="hero-orb-b pointer-events-none absolute -right-20 bottom-10 h-96 w-96 rounded-full bg-grass/15 blur-3xl"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1840px] flex-1 items-center px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="hero-enter flex flex-wrap items-center gap-3">
                <span className="glass-btn inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-pink">
                  <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                    <span className="live-dot-ping absolute inline-flex h-full w-full rounded-full bg-pink" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-pink" />
                  </span>
                  {t("heroEyebrow")}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-muted">
                  <CalendarClock className="h-4 w-4 text-teal" aria-hidden="true" />
                  {t("lastUpdated")}: <strong className="text-ink">{lastUpdatedLabel}</strong>
                </span>
              </div>

              <h1 className="hero-enter-delay-1 mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                {t("heroTitle")}
              </h1>
              <div
                aria-hidden="true"
                className="hero-enter-delay-1 mt-3 h-1.5 w-32 rounded-full bg-gradient-to-r from-pink via-gold to-grass"
              />
              <p className="hero-enter-delay-1 mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-xl">
                {t("heroSubtitle")}
              </p>

              <div className="hero-enter-delay-2 mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/pickup"
                  className="motion-lift glass-btn-pink group inline-flex min-h-[52px] items-center gap-2.5 rounded-2xl px-7 text-base font-extrabold text-white"
                >
                  <Truck className="icon-spring h-5 w-5" aria-hidden="true" />
                  <span>{t("primaryCta")}</span>
                </Link>
                <Link
                  href="/impact"
                  className="motion-lift glass-btn-grass group inline-flex min-h-[52px] items-center gap-2 rounded-2xl px-5 text-base font-extrabold text-ink"
                >
                  <span>{t("secondaryCta")}</span>
                  <ArrowRight className="arrow-slide h-4 w-4 text-ink" aria-hidden="true" />
                </Link>
                <Link
                  href="/how-it-works"
                  className="group inline-flex min-h-[44px] items-center gap-1.5 px-2 text-sm font-extrabold text-ink hover:text-pink hover:underline"
                >
                  <Compass className="icon-spring h-4 w-4 text-dusk" aria-hidden="true" />
                  <span>{t("journeyLink")}</span>
                  <ArrowRight className="arrow-slide h-3.5 w-3.5 text-pink" aria-hidden="true" />
                </Link>
              </div>

              {/* Integrated Hero Proof Strip with Icons */}
              <div className="hero-enter-delay-2 mt-10 grid w-full max-w-3xl grid-cols-1 gap-3 border-t border-line pt-6 sm:grid-cols-3">
                {heroProofItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="motion-lift glass-card group flex items-center gap-3 rounded-2xl border p-3.5"
                    >
                      <span
                        className={`icon-spring flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.tone}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-display text-2xl font-extrabold tabular-nums leading-none text-ink">
                          {item.value}
                        </p>
                        <p className="mt-1 text-xs font-bold text-muted">{item.label}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="hero-enter-delay-1 flex justify-center lg:col-span-6 lg:justify-end">
              <CircularLoopArt />
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1840px] flex-wrap items-center justify-between gap-4 px-4 pb-6 sm:px-6 lg:px-8">
          <div className="glass-btn inline-flex flex-wrap items-center gap-2 rounded-full border px-4 py-2 text-xs font-extrabold text-ink">
            <span className="inline-flex items-center gap-1.5 text-muted">
              <span className="h-2.5 w-2.5 rounded-full bg-sand-shadow" aria-hidden="true" />
              <span>{t("mottoSteps.trash")}</span>
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 text-teal">
              <span className="h-2.5 w-2.5 rounded-full bg-grass" aria-hidden="true" />
              <span>{t("mottoSteps.repair")}</span>
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 text-ink">
              <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>{t("mottoSteps.gold")}</span>
            </span>
          </div>

          <a
            href="#impact-overview"
            className="motion-lift glass-btn group inline-flex min-h-[40px] items-center gap-2 rounded-full border px-5 text-xs font-extrabold uppercase tracking-wider text-ink"
          >
            <span>Explore Live Impact Dashboard</span>
            <ArrowDown
              className="h-3.5 w-3.5 text-pink transition-transform group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </section>

      {/* Section 2: Impact Dashboard Band (Crisp White Surface) */}
      <section id="impact-overview" className="border-b-2 border-line bg-bg py-16 sm:py-20">
        <div className="mx-auto max-w-[1840px] space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="reveal-section flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-pink">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Transparent Impact Ledger</span>
              </span>
              <h2 className="mt-1.5 font-display text-3xl font-extrabold text-ink sm:text-4xl lg:text-5xl">
                Verified Numbers Across Nagpur
              </h2>
            </div>
            {!snapshot.isConfigured ? (
              <span className="rounded-xl border border-gold/50 bg-gold/15 px-3.5 py-2 text-xs font-bold text-ink">
                Baseline Preview Mode · Connect Supabase for live monthly logs
              </span>
            ) : (
              <span className="text-xs font-bold text-muted">{t("baselineBadge")}</span>
            )}
          </div>

          <KpiCards snapshot={snapshot} />

          <div className="reveal-section">
            <GoalTrackerCard snapshot={snapshot} />
          </div>

          <div className="reveal-section">
            {hasMonthlyOrCategoryLogs ? (
              <div className="grid gap-6 lg:grid-cols-2">
                <MonthlyTrendChart rows={snapshot.byMonth} />
                <CategoryBreakdown rows={snapshot.byCategory} />
              </div>
            ) : (
              <OperationalScopePreview />
            )}
          </div>

          <div className="reveal-section grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <DestinationBreakdown rows={snapshot.byDestination} />
            </div>
            <aside className="card-interactive glass-surface group flex flex-col justify-between rounded-3xl border border-l-4 border-l-pink p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-full bg-pink/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-pink">
                    {t("story.eyebrow")}
                  </span>
                  <span className="icon-spring flex h-10 w-10 items-center justify-center rounded-xl bg-card text-pink shadow-card">
                    <Bike className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-ink">
                  {t("story.title")}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                  {t("story.body")}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <p className="text-xs font-medium text-muted">{t("story.note")}</p>
                <Link
                  href="/initiatives/cycle-bank"
                  className="inline-flex min-h-[40px] items-center gap-1 text-sm font-extrabold text-pink hover:underline"
                >
                  <span>Cycle Bank</span>
                  <ArrowRight className="arrow-slide h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 3: How It Works Band (Distinct Soft Sky-Slate Section) */}
      <section className="border-b-2 border-line bg-surface py-16 text-ink sm:py-20">
        <div className="mx-auto max-w-[1840px] px-4 sm:px-6 lg:px-8">
          <div className="reveal-section flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-teal">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>{howT("eyebrow")}</span>
              </span>
              <h2 className="mt-1.5 font-display text-3xl font-extrabold text-ink sm:text-4xl lg:text-5xl">
                {howT("title")}
              </h2>
              <p className="mt-2 text-base text-muted">{howT("subtitle")}</p>
            </div>
            <Link
              href="/how-it-works"
              className="motion-lift glass-btn-gold group inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 text-sm font-extrabold text-ink"
            >
              <span>Full Journey</span>
              <ArrowRight className="arrow-slide h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {journeyPreview.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className={`card-interactive glass-card reveal-section group reveal-stagger-${idx + 1} rounded-2xl border p-6`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`icon-spring flex h-12 w-12 items-center justify-center rounded-2xl border ${item.accent}`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="font-display text-2xl font-extrabold text-line">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-extrabold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Programmes & Initiatives Showcase (Crisp White Section) */}
      <section className="border-b-2 border-line bg-bg py-16 sm:py-20">
        <div className="mx-auto max-w-[1840px] px-4 sm:px-6 lg:px-8">
          <div className="reveal-section flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-pink">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Amar Swarup Foundation Programmes</span>
              </span>
              <h2 className="mt-1.5 font-display text-3xl font-extrabold text-ink sm:text-4xl lg:text-5xl">
                {initT("title")}
              </h2>
              <p className="mt-2 text-base text-muted">{initT("subtitle")}</p>
            </div>
            <Link
              href="/initiatives"
              className="motion-lift glass-btn group inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-4 text-sm font-extrabold text-ink"
            >
              <span>All Initiatives</span>
              <ArrowUpRight className="arrow-slide h-4 w-4 text-pink" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {INITIATIVES.map((item, idx) => {
              const Icon = INITIATIVE_ICONS[item.slug] ?? Recycle;
              return (
                <article
                  key={item.slug}
                  className={`card-interactive glass-surface reveal-section group reveal-stagger-${idx + 1} flex flex-col justify-between rounded-2xl border p-6`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block rounded-full border border-line bg-card px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-pink">
                        {item.tag}
                      </span>
                      <span className="icon-spring flex h-10 w-10 items-center justify-center rounded-xl bg-card text-ink shadow-card">
                        <Icon className="h-5 w-5 text-teal" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-extrabold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.summary}</p>
                  </div>
                  <Link
                    href={`/initiatives/${item.slug}`}
                    className="mt-5 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-extrabold text-pink hover:underline"
                  >
                    <span>{initT("readMore")}</span>
                    <ArrowRight className="arrow-slide h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: Methodology & Join the Movement (Distinct Soft Sky-Slate Section) */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1840px] space-y-12 px-4 sm:px-6 lg:px-8">
          <div className="reveal-section">
            <HowWeCountPanel showFullLink />
          </div>

          <div className="reveal-section glass-card rounded-3xl border p-6 sm:p-10">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-extrabold text-ink sm:text-4xl">
                {t("participation.title")}
              </h2>
              <p className="mt-1.5 text-sm text-muted sm:text-base">
                {t("participation.subtitle")}
              </p>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              <div className="card-interactive glass-btn-gold group flex flex-col justify-between rounded-2xl p-6 text-ink">
                <div>
                  <span className="icon-spring flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-gold">
                    <Truck className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-extrabold">
                    {t("participation.pickupCardTitle")}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-ink/85">
                    {t("participation.pickupCardBody")}
                  </p>
                </div>
                <Link
                  href="/pickup"
                  className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-ink px-4 text-sm font-extrabold text-card"
                >
                  <span>{t("participation.pickupCardAction")}</span>
                  <ArrowRight className="arrow-slide h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="card-interactive glass-surface group flex flex-col justify-between rounded-2xl border p-6">
                <div>
                  <span className="icon-spring flex h-12 w-12 items-center justify-center rounded-2xl border border-pink/25 bg-pink/15 text-pink">
                    <MessageCircle className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-ink">
                    {t("participation.whatsappCardTitle")}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{t("participation.whatsappCardBody")}</p>
                </div>
                {whatsappChannel ? (
                  <a
                    href={whatsappChannel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-btn mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border px-4 text-sm font-extrabold text-ink"
                  >
                    <MessageCircle className="h-4 w-4 text-pink" aria-hidden="true" />
                    <span>{t("participation.whatsappCardAction")}</span>
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    className="glass-btn mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border px-4 text-sm font-extrabold text-ink"
                  >
                    <MessageCircle className="h-4 w-4 text-pink" aria-hidden="true" />
                    <span>{t("participation.whatsappCardAction")}</span>
                  </Link>
                )}
              </div>

              <div className="card-interactive glass-surface group flex flex-col justify-between rounded-2xl border p-6">
                <div>
                  <span className="icon-spring flex h-12 w-12 items-center justify-center rounded-2xl border border-teal/25 bg-teal/15 text-teal">
                    <HandHeart className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-ink">
                    {t("participation.volunteerCardTitle")}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{t("participation.volunteerCardBody")}</p>
                </div>
                <Link
                  href="/contact"
                  className="glass-btn mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border px-4 text-sm font-extrabold text-ink"
                >
                  <span>{t("participation.volunteerCardAction")}</span>
                  <ArrowRight className="arrow-slide h-4 w-4 text-pink" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
