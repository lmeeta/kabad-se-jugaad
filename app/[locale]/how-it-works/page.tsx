import { ArrowDown, ArrowRight, Recycle, Sparkles, Truck } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { CategoryForkExplorer } from "@/components/impact/CategoryForkExplorer";
import {
  CurvyJourneyTimeline,
  type CurvyStationItem,
} from "@/components/impact/CurvyJourneyTimeline";
import { Link } from "@/lib/i18n/routing";

export default async function HowItWorksPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "howItWorks" });
  const navT = await getTranslations({ locale, namespace: "nav" });

  const stations: CurvyStationItem[] = [
    {
      num: "01",
      iconKey: "pickup",
      accentKey: "gold",
      title: t("stations.s1Title"),
      body: t("stations.s1Body"),
      imageSrc: "/images/stages/stage-1.gif",
      staticSrc: "/images/stages/stage-1.jpg",
      imageAlt: t("stations.s1Title"),
    },
    {
      num: "02",
      iconKey: "weigh",
      accentKey: "teal",
      title: t("stations.s2Title"),
      body: t("stations.s2Body"),
      imageSrc: "/images/stages/stage-2.gif",
      staticSrc: "/images/stages/stage-2.jpg",
      imageAlt: t("stations.s2Title"),
    },
    {
      num: "03",
      iconKey: "repair",
      accentKey: "pink",
      title: t("stations.s3Title"),
      body: t("stations.s3Body"),
      imageSrc: "/images/stages/stage-3.gif",
      staticSrc: "/images/stages/stage-3.jpg",
      imageAlt: t("stations.s3Title"),
    },
    {
      num: "04",
      iconKey: "handover",
      accentKey: "grass",
      title: t("stations.s4Title"),
      body: t("stations.s4Body"),
      imageSrc: "/images/stages/stage-4.gif",
      staticSrc: "/images/stages/stage-4.jpg",
      imageAlt: t("stations.s4Title"),
    },
    {
      num: "05",
      iconKey: "dashboard",
      accentKey: "ink",
      title: t("stations.s5Title"),
      body: t("stations.s5Body"),
      imageSrc: "/images/stages/stage-5.gif",
      staticSrc: "/images/stages/stage-5.jpg",
      imageAlt: t("stations.s5Title"),
    },
  ];

  return (
    <div className="space-y-14 pb-12">
      {/* Centered Textual Hero */}
      <section className="hero-backdrop relative overflow-hidden border-b border-line text-ink">
        <div
          aria-hidden="true"
          className="hero-orb-a pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-gold/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="hero-orb-b pointer-events-none absolute -right-24 bottom-4 h-96 w-96 rounded-full bg-blush/35 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 pb-16 pt-28 text-center sm:px-6 sm:pb-20 sm:pt-32">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center justify-center gap-2 text-xs font-semibold text-muted"
          >
            <Link href="/" className="hover:text-pink hover:underline">
              {navT("home")}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-ink">{navT("howItWorks")}</span>
          </nav>

          <p className="glass-btn inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-pink">
            <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>{t("eyebrow")}</span>
          </p>

          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {t("title")}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {t("subtitle")}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/pickup"
              className="motion-lift glass-btn-gold group inline-flex min-h-[50px] items-center gap-2 rounded-xl px-6 text-base font-extrabold text-ink"
            >
              <Truck className="icon-spring h-5 w-5" aria-hidden="true" />
              <span>{t("cta")}</span>
            </Link>
            <Link
              href="/impact"
              className="motion-lift glass-btn group inline-flex min-h-[50px] items-center gap-2 rounded-xl border px-6 text-base font-bold text-ink"
            >
              <span>{navT("fullDashboard")}</span>
              <ArrowRight className="arrow-slide h-4 w-4 text-pink" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 flex justify-center">
            <a
              href="#journey-road"
              className="glass-btn inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wider text-muted transition-colors hover:text-ink"
            >
              <span>{t("scrollCue")}</span>
              <ArrowDown className="h-3.5 w-3.5 text-pink" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Interactive Scroll-Triggered Serpentine Curvy Road Journey */}
      <section id="journey-road" aria-label={t("eyebrow")} className="pt-2">
        <CurvyJourneyTimeline stations={stations} />
      </section>

      {/* Interactive Category Fork Pathway (F2.1) */}
      <CategoryForkExplorer />

      {/* Bottom Call-to-Action Banner */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="reveal-section glass-surface flex flex-wrap items-center justify-between gap-4 rounded-3xl border p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/25 text-ink">
              <Recycle className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="font-display text-xl font-extrabold text-ink">{t("ctaBannerTitle")}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/pickup"
              className="motion-lift glass-btn-gold group inline-flex min-h-[48px] items-center gap-2 rounded-xl px-5 text-base font-extrabold text-ink"
            >
              <Truck className="icon-spring h-5 w-5" aria-hidden="true" />
              <span>{t("cta")}</span>
            </Link>
            <Link
              href="/impact"
              className="motion-lift glass-btn group inline-flex min-h-[48px] items-center gap-2 rounded-xl border px-5 text-base font-bold text-ink"
            >
              <span>{navT("fullDashboard")}</span>
              <ArrowRight className="arrow-slide h-4 w-4 text-pink" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
