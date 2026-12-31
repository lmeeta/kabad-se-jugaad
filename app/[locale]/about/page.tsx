import {
  ArrowRight,
  Award,
  Building2,
  CalendarHeart,
  CheckCircle2,
  Compass,
  Eye,
  HeartHandshake,
  Mail,
  Recycle,
  ShieldCheck,
  Sparkles,
  Target,
  Truck,
  Users,
} from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { PageHero } from "@/components/ui/PageHero";
import { getAboutContent } from "@/lib/content/about";
import { getInitiatives } from "@/lib/content/initiatives";
import { Link } from "@/lib/i18n/routing";

const STAT_TONES = {
  gold: "border-gold/45 bg-gold/15 text-ink",
  pink: "border-pink/35 bg-pink/10 text-ink",
  teal: "border-teal/35 bg-teal/10 text-ink",
  grass: "border-grass/45 bg-grass/15 text-ink",
} as const;

const VALUE_TONES = {
  gold: {
    badge: "bg-gold/25 text-ink border-gold/45",
    icon: Sparkles,
  },
  pink: {
    badge: "bg-pink/15 text-pink border-pink/30",
    icon: HeartHandshake,
  },
  teal: {
    badge: "bg-teal/15 text-teal border-teal/30",
    icon: ShieldCheck,
  },
} as const;

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  const navT = await getTranslations({ locale, namespace: "nav" });
  const content = getAboutContent(locale);
  const initiatives = getInitiatives(locale);

  const detailRows = [
    { label: t("details.nameLabel"), value: t("details.nameValue") },
    { label: t("details.actLabel"), value: t("details.actValue") },
    { label: t("details.numberLabel"), value: t("details.numberValue") },
    { label: t("details.contactLabel"), value: t("details.contactValue") },
  ];

  return (
    <div className="space-y-12 pb-12 sm:space-y-16">
      <PageHero
        eyebrow={content.eyebrow}
        title={t("title")}
        subtitle={t("subtitle")}
        homeLabel={navT("home")}
        breadcrumbCurrent={navT("about")}
      />

      <div className="mx-auto max-w-[1440px] space-y-12 px-4 sm:px-6 lg:px-8">
        {/* 1. Origin Story Split + Impact Stats & Illustration */}
        <section className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="reveal-section glass-card rounded-[2rem] border p-6 sm:p-10">
            <span className="glass-btn inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-pink">
              <Building2 className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>{content.originBadge}</span>
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
              {content.originTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {t("overviewBody")}
            </p>

            {/* Quick 4 Verified Impact Metric Tiles */}
            <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {content.stats.map((stat) => (
                <div
                  key={stat.label}
                  className={`card-interactive rounded-2xl border p-4 ${STAT_TONES[stat.accent]}`}
                >
                  <p className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-extrabold text-ink">{stat.label}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-muted">{stat.hint}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual City-Doodle Community Card */}
          <div className="reveal-section reveal-stagger-1 glass-surface overflow-hidden rounded-[2rem] border p-4 sm:p-5">
            <div className="overflow-hidden rounded-2xl border border-line/70 bg-[#FFF5D7]">
              <Image
                src="/images/about-foundation.jpg"
                alt={content.hubTitle}
                width={1152}
                height={864}
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-2">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-teal">
                  {content.hubTag}
                </p>
                <p className="font-display text-lg font-extrabold text-ink">{content.hubTitle}</p>
              </div>
              <Link
                href="/impact"
                className="motion-lift glass-btn group inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-4 text-xs font-extrabold text-ink"
              >
                <span>{content.viewImpact}</span>
                <ArrowRight className="arrow-slide h-3.5 w-3.5 text-pink" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* 2. Vision & Mission Side-by-Side */}
        <section aria-labelledby="vision-mission-heading" className="grid gap-6 lg:grid-cols-2">
          <h2 id="vision-mission-heading" className="sr-only">
            {content.visionBadge} / {content.missionBadge}
          </h2>

          {/* Vision Statement Card */}
          <div className="reveal-section card-interactive relative overflow-hidden rounded-[2rem] border border-ink/20 bg-ink p-7 text-card shadow-xl sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gold/15 blur-2xl"
            />
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-gold">
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{content.visionBadge}</span>
            </span>
            <blockquote className="relative z-10 mt-5 font-display text-2xl font-extrabold leading-snug text-card sm:text-3xl">
              &ldquo;{content.visionStatement}&rdquo;
            </blockquote>
            <p className="relative z-10 mt-5 text-sm leading-relaxed text-card/75">
              {content.visionFoot}
            </p>
            <div className="relative z-10 mt-7 flex flex-wrap gap-2">
              {content.visionPills.map((pill, idx) => (
                <span
                  key={pill}
                  className={`rounded-full border border-card/20 bg-card/10 px-3 py-1 text-xs font-bold ${
                    idx === 0 ? "text-gold" : "text-card/90"
                  }`}
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          {/* Mission Statement Card */}
          <div className="reveal-section reveal-stagger-1 card-interactive glass-surface rounded-[2rem] border p-7 sm:p-10">
            <span className="glass-btn inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-pink">
              <Target className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
              <span>{content.missionBadge}</span>
            </span>
            <h3 className="mt-4 font-display text-2xl font-extrabold text-ink sm:text-3xl">
              {content.missionTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {content.missionPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-grass" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. Core Values (3 Pillars) */}
        <section aria-labelledby="core-values-heading" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="glass-btn inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-teal">
                <Compass className="h-3.5 w-3.5 text-pink" aria-hidden="true" />
                <span>{content.valuesBadge}</span>
              </span>
              <h2
                id="core-values-heading"
                className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl"
              >
                {content.valuesTitle}
              </h2>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {content.values.map((pillar, idx) => {
              const cfg = VALUE_TONES[pillar.accent];
              const Icon = cfg.icon;
              return (
                <div
                  key={pillar.key}
                  className={`reveal-section card-interactive glass-card rounded-3xl border p-6 sm:p-7 ${
                    idx === 1 ? "reveal-stagger-1" : idx === 2 ? "reveal-stagger-2" : ""
                  }`}
                >
                  <span
                    className={`icon-spring inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${cfg.badge}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-extrabold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. Foundation Journey Milestones */}
        <section
          aria-labelledby="milestones-heading"
          className="reveal-section glass-surface rounded-[2rem] border p-6 sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="glass-btn inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-pink">
                <CalendarHeart className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>{content.milestonesBadge}</span>
              </span>
              <h2
                id="milestones-heading"
                className="mt-3 font-display text-3xl font-extrabold text-ink"
              >
                {content.milestonesTitle}
              </h2>
            </div>
            <Link
              href="/how-it-works"
              className="motion-lift glass-btn group inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 text-xs font-extrabold text-ink"
            >
              <span>{content.processLink}</span>
              <ArrowRight className="arrow-slide h-3.5 w-3.5 text-pink" aria-hidden="true" />
            </Link>
          </div>

          <ol className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {content.milestones.map((item) => (
              <li
                key={item.period}
                className="card-interactive glass-card flex flex-col justify-between rounded-2xl border p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-extrabold text-teal">
                      {item.period}
                    </span>
                    <span className="rounded-full bg-gold/25 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-ink">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-extrabold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 5. Flagship Programmes & Focus Areas */}
        <section aria-labelledby="focus-areas-heading" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="glass-btn inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-pink">
                <Recycle className="h-3.5 w-3.5 text-grass" aria-hidden="true" />
                <span>{content.initiativesBadge}</span>
              </span>
              <h2
                id="focus-areas-heading"
                className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl"
              >
                {content.initiativesTitle}
              </h2>
            </div>
            <Link
              href="/initiatives"
              className="motion-lift glass-btn group inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 text-xs font-extrabold text-ink"
            >
              <span>{content.exploreAllInitiatives}</span>
              <ArrowRight className="arrow-slide h-3.5 w-3.5 text-pink" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {initiatives.map((init) => (
              <Link
                key={init.slug}
                href={`/initiatives/${init.slug}`}
                className="card-interactive glass-card group flex flex-col justify-between rounded-3xl border p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-surface px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-teal">
                      {init.tag}
                    </span>
                    <ArrowRight className="arrow-slide h-4 w-4 text-pink" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-display text-xl font-extrabold text-ink group-hover:text-pink">
                    {init.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{init.summary}</p>
                </div>
                <p className="mt-4 border-t border-line/70 pt-3 text-xs font-bold text-ink">
                  {init.statusNote}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* 6. Institutional Supporters + Statutory Trust Registration Split */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="reveal-section glass-surface rounded-[2rem] border p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="icon-spring inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-pink/25 bg-pink/15 text-pink">
                <Users className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-2xl font-extrabold text-ink">
                  {t("supportersTitle")}
                </h2>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {t("supportersBody")}
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {content.supporters.map((supporter) => (
                <div
                  key={supporter.name}
                  className="card-interactive glass-card rounded-2xl border p-4"
                >
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 shrink-0 text-pink" aria-hidden="true" />
                    <p className="font-display text-sm font-extrabold text-ink">{supporter.name}</p>
                  </div>
                  <p className="mt-1 text-xs leading-snug text-muted">{supporter.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal-section reveal-stagger-1 glass-card rounded-[2rem] border p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="icon-spring inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-teal/25 bg-teal/15 text-teal">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-2xl font-extrabold text-ink">
                  {t("detailsTitle")}
                </h2>
              </div>
            </div>
            <dl className="mt-5 divide-y divide-line">
              {detailRows.map((row) => (
                <div key={row.label} className="grid gap-1 py-3.5 sm:grid-cols-3">
                  <dt className="text-xs font-extrabold uppercase tracking-wider text-muted">
                    {row.label}
                  </dt>
                  <dd className="text-sm font-extrabold text-ink sm:col-span-2">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 7. Bottom CTA Banner */}
        <section className="reveal-section glass-surface flex flex-wrap items-center justify-between gap-5 rounded-[2rem] border p-6 sm:p-9">
          <div className="max-w-xl">
            <p className="text-xs font-extrabold uppercase tracking-wider text-pink">
              {content.ctaEyebrow}
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-ink sm:text-3xl">
              {content.ctaTitle}
            </h2>
            <p className="mt-1.5 text-sm text-muted">{content.ctaBody}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/pickup"
              className="motion-lift glass-btn-gold group inline-flex min-h-[48px] items-center gap-2 rounded-xl px-5 text-sm font-extrabold text-ink"
            >
              <Truck className="icon-spring h-4 w-4" aria-hidden="true" />
              <span>{navT("requestPickup")}</span>
            </Link>
            <Link
              href="/contact"
              className="motion-lift glass-btn group inline-flex min-h-[48px] items-center gap-2 rounded-xl border px-5 text-sm font-bold text-ink"
            >
              <Mail className="h-4 w-4 text-pink" aria-hidden="true" />
              <span>{navT("contact")}</span>
              <ArrowRight className="arrow-slide h-4 w-4 text-pink" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
