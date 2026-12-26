import { HeartHandshake, Home, Recycle, Scale } from "lucide-react";
import { useTranslations } from "next-intl";

import {
  formatIndianNumber,
  formatTonnesFromKg,
  type PublicImpactSnapshot,
} from "@/lib/impact/metrics";

type KpiCardsProps = {
  snapshot: PublicImpactSnapshot;
};

export function KpiCards({ snapshot }: KpiCardsProps) {
  const t = useTranslations("dashboard.kpi");

  const useLiveTotals = snapshot.hasLiveData && snapshot.totals !== null;
  const totals = snapshot.totals;

  const collectedValue =
    useLiveTotals && totals
      ? formatTonnesFromKg(totals.totalCollectedKg)
      : snapshot.approvedBaseline.collectedTonnesLabel;

  const divertedValue =
    useLiveTotals && totals
      ? formatTonnesFromKg(totals.totalDivertedKg)
      : snapshot.approvedBaseline.collectedTonnesLabel;

  const familiesValue =
    useLiveTotals && totals
      ? formatIndianNumber(totals.totalFamilies)
      : snapshot.approvedBaseline.familiesLabel;

  const beneficiariesValue =
    useLiveTotals && totals
      ? formatIndianNumber(totals.totalBeneficiaries)
      : snapshot.approvedBaseline.beneficiariesLabel;

  const cards = [
    {
      id: "collected",
      title: t("collectedTitle"),
      value: collectedValue,
      unit: t("collectedUnit"),
      hint: t("collectedHint"),
      icon: Scale,
      badgeBg: "bg-gold/25 text-ink border border-gold/50",
      barColor: "bg-gold",
    },
    {
      id: "diverted",
      title: t("divertedTitle"),
      value: divertedValue,
      unit: t("divertedUnit"),
      hint: t("divertedHint"),
      icon: Recycle,
      badgeBg: "bg-grass/30 text-ink border border-grass/60",
      barColor: "bg-grass",
    },
    {
      id: "families",
      title: t("familiesTitle"),
      value: familiesValue,
      unit: t("familiesUnit"),
      hint: t("familiesHint"),
      icon: Home,
      badgeBg: "bg-teal/15 text-teal border border-teal/30",
      barColor: "bg-teal",
    },
    {
      id: "beneficiaries",
      title: t("beneficiariesTitle"),
      value: beneficiariesValue,
      unit: t("beneficiariesUnit"),
      hint: t("beneficiariesHint"),
      icon: HeartHandshake,
      badgeBg: "bg-blush/55 text-pink border border-pink/30",
      barColor: "bg-pink",
    },
  ] as const;

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <article
            key={card.id}
            className={`card-interactive glass-card reveal-section group reveal-stagger-${idx + 1} relative overflow-hidden rounded-2xl border p-6`}
          >
            <div className={`absolute inset-x-0 top-0 h-1.5 ${card.barColor}`} aria-hidden="true" />
            <div className="flex items-center justify-between gap-2 pt-1">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-muted">
                {card.title}
              </h3>
              <span
                className={`icon-spring flex h-11 w-11 items-center justify-center rounded-2xl ${card.badgeBg}`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-4 flex items-baseline gap-2">
              <span className="font-display text-4xl font-extrabold tabular-nums text-ink sm:text-5xl">
                {card.value}
              </span>
              <span className="text-sm font-bold text-muted">{card.unit}</span>
            </p>
            <p className="mt-3 text-sm leading-snug text-muted">{card.hint}</p>
          </article>
        );
      })}
    </div>
  );
}
