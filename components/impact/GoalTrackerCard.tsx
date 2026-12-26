import { Award, Target, TrendingUp } from "lucide-react";
import { useTranslations } from "next-intl";

import { formatIndianNumber, type PublicImpactSnapshot } from "@/lib/impact/metrics";

type GoalTrackerCardProps = {
  snapshot: PublicImpactSnapshot;
};

export function GoalTrackerCard({ snapshot }: GoalTrackerCardProps) {
  const t = useTranslations("dashboard.goalTracker");
  const current =
    snapshot.hasLiveData && snapshot.totals ? snapshot.totals.totalBeneficiaries : 5000;
  const target = snapshot.approvedBaseline.yearOneTargetBeneficiaries;
  const pct = Math.min(100, Math.round((current / target) * 100));

  return (
    <section className="card-interactive glass-surface group rounded-3xl border p-6 sm:p-8">
      <div className="grid items-center gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="glass-btn inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-pink">
            <Target className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("eyebrow")}</span>
          </div>
          <h3 className="mt-3 font-display text-2xl font-extrabold text-ink sm:text-3xl">
            {t("title")}
          </h3>

          <div className="mt-5">
            <div className="mb-2 flex items-baseline justify-between gap-2 text-sm">
              <span className="font-semibold text-muted">{t("progressLabel")}</span>
              <span className="inline-flex items-center gap-1.5 font-display text-lg font-extrabold tabular-nums text-ink">
                <Award className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>
                  {formatIndianNumber(current)} / {formatIndianNumber(target)} ({pct}%)
                </span>
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={t("progressLabel")}
              className="h-5 w-full overflow-hidden rounded-full border border-line bg-card p-1"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-pink via-gold to-grass transition-all duration-700"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="glass-card flex items-center gap-4 rounded-2xl border p-5 lg:col-span-4">
          <span className="icon-spring flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink text-gold">
            <TrendingUp className="h-7 w-7" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-muted">
              {t("annualRateLabel")}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-ink sm:text-3xl">
              {t("annualRateValue")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
