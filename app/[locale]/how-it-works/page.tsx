import { ArrowRight, BarChart3, HeartHandshake, Recycle, Scale, Truck, Wrench } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { CircularLoopArt } from "@/components/impact/CircularLoopArt";
import { PageHero } from "@/components/ui/PageHero";
import { Link } from "@/lib/i18n/routing";

export default async function HowItWorksPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "howItWorks" });
  const navT = await getTranslations({ locale, namespace: "nav" });

  const stations = [
    {
      num: "01",
      icon: Truck,
      accent: "bg-gold text-ink",
      title: t("stations.s1Title"),
      body: t("stations.s1Body"),
    },
    {
      num: "02",
      icon: Scale,
      accent: "bg-teal text-card",
      title: t("stations.s2Title"),
      body: t("stations.s2Body"),
    },
    {
      num: "03",
      icon: Wrench,
      accent: "bg-pink text-card",
      title: t("stations.s3Title"),
      body: t("stations.s3Body"),
    },
    {
      num: "04",
      icon: HeartHandshake,
      accent: "bg-ink text-gold",
      title: t("stations.s4Title"),
      body: t("stations.s4Body"),
    },
    {
      num: "05",
      icon: BarChart3,
      accent: "bg-gold text-ink",
      title: t("stations.s5Title"),
      body: t("stations.s5Body"),
    },
  ];

  return (
    <div className="space-y-10 pb-8">
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        homeLabel={navT("home")}
        breadcrumbCurrent={navT("howItWorks")}
        aside={<CircularLoopArt />}
      />

      <div className="mx-auto max-w-4xl space-y-8 px-4">
        <ol className="relative space-y-5 border-l-4 border-road pl-6 sm:pl-8">
          {stations.map((station, idx) => {
            const Icon = station.icon;
            return (
              <li
                key={station.num}
                className={`card-interactive glass-card reveal-section group reveal-stagger-${Math.min(4, idx + 1)} relative rounded-3xl border p-6`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${station.accent}`}
                  >
                    Station {station.num}
                  </span>
                  <span className="icon-spring flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-ink">
                    <Icon className="h-5 w-5 text-pink" aria-hidden="true" />
                  </span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-ink">
                  {station.title}
                </h2>
                <p className="mt-2 text-base text-muted">{station.body}</p>
              </li>
            );
          })}
        </ol>

        <div className="reveal-section glass-surface flex flex-wrap items-center justify-between gap-4 rounded-3xl border p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/25 text-ink">
              <Recycle className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="font-display text-xl font-extrabold text-ink">
              Ready to put unused items back to work?
            </p>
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
