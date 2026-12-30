import { ArrowRight, CalendarClock, FileText, Filter, HeartHandshake } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { CategoryBreakdown } from "@/components/impact/CategoryBreakdown";
import { DestinationBreakdown } from "@/components/impact/DestinationBreakdown";
import { DownloadAggregateCsvButton } from "@/components/impact/DownloadAggregateCsvButton";
import { GoalTrackerCard } from "@/components/impact/GoalTrackerCard";
import { HowWeCountPanel } from "@/components/impact/HowWeCountPanel";
import { KpiCards } from "@/components/impact/KpiCards";
import { MonthlyTrendChart } from "@/components/impact/MonthlyTrendChart";
import { OperationalScopePreview } from "@/components/impact/OperationalScopePreview";
import { PageHero } from "@/components/ui/PageHero";
import { getPublicStories } from "@/lib/content/participation";
import { Link } from "@/lib/i18n/routing";
import {
  formatIndianNumber,
  formatIstDate,
  formatMonthKey,
  getFilteredImpact,
  getLocalizedCategoryName,
  getPublicImpactSnapshot,
} from "@/lib/impact/metrics";

export const dynamic = "force-dynamic";

type ImpactSearchParams = {
  start?: string;
  end?: string;
  category?: string;
};

export default async function ImpactPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<ImpactSearchParams>;
}) {
  const { locale } = await params;
  const resolvedSearch = await searchParams;
  const start = resolvedSearch.start?.match(/^\d{4}-\d{2}-\d{2}$/) ? resolvedSearch.start : "";
  const end = resolvedSearch.end?.match(/^\d{4}-\d{2}-\d{2}$/) ? resolvedSearch.end : "";
  const category = resolvedSearch.category?.trim() ?? "";
  const hasFilters = Boolean(start || end || category);

  const t = await getTranslations({ locale, namespace: "impactPage" });
  const dashT = await getTranslations({ locale, namespace: "dashboard" });
  const navT = await getTranslations({ locale, namespace: "nav" });
  const [snapshot, stories] = await Promise.all([
    getPublicImpactSnapshot(),
    getPublicStories(locale),
  ]);
  const featuredStory = stories.find((s) => s.isFeaturedOnDashboard) ?? stories[0] ?? null;
  const filtered = hasFilters
    ? await getFilteredImpact({ startDate: start, endDate: end, category })
    : null;

  const activeMonths = filtered ? filtered.byMonth : snapshot.byMonth;
  const activeCategories = filtered ? filtered.byCategory : snapshot.byCategory;
  const activeDestinations = filtered ? filtered.byDestination : snapshot.byDestination;

  const hasLiveChartData =
    activeMonths.length > 0 ||
    activeCategories.some(
      (cat) => cat.collectedKg > 0 || cat.collectedCount > 0 || cat.distributedKg > 0,
    );

  const lastUpdatedLabel = snapshot.freshness?.lastUpdatedOn
    ? formatIstDate(snapshot.freshness.lastUpdatedOn, locale)
    : formatIstDate(snapshot.approvedBaseline.asOfDate, locale);

  return (
    <div className="space-y-10 pb-8">
      <PageHero
        eyebrow={dashT("heroEyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        homeLabel={navT("home")}
        breadcrumbCurrent={navT("fullDashboard")}
        aside={
          <div className="flex flex-wrap items-center gap-3">
            <span className="glass-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold text-ink">
              <CalendarClock className="h-4 w-4 text-teal" aria-hidden="true" />
              {dashT("lastUpdated")}: <strong>{lastUpdatedLabel}</strong>
            </span>
            <DownloadAggregateCsvButton byMonth={activeMonths} byCategory={activeCategories} />
            <Link
              href="/reports"
              className="motion-lift glass-btn-gold inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 text-sm font-extrabold text-ink"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>{navT("reports")}</span>
            </Link>
          </div>
        }
      />

      <div className="mx-auto max-w-[1840px] space-y-8 px-4 sm:px-6 lg:px-8">
        <KpiCards snapshot={snapshot} />

        {/* Shareable Filter Bar using semantic <search> */}
        <section className="glass-card rounded-3xl border p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-ink">
            <Filter className="h-4 w-4 text-pink" aria-hidden="true" />
            <span>{t("applyFilters")}</span>
          </div>
          <search>
            <form method="GET" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <label className="flex flex-col gap-1.5 text-sm font-bold text-ink">
                <span>{t("filterStart")}</span>
                <input
                  type="date"
                  name="start"
                  defaultValue={start}
                  className="min-h-[48px] rounded-xl border border-line bg-bg px-3.5 text-base text-ink"
                />
              </label>
              <label className="flex flex-col gap-1.5 text-sm font-bold text-ink">
                <span>{t("filterEnd")}</span>
                <input
                  type="date"
                  name="end"
                  defaultValue={end}
                  className="min-h-[48px] rounded-xl border border-line bg-bg px-3.5 text-base text-ink"
                />
              </label>
              <label className="flex flex-col gap-1.5 text-sm font-bold text-ink">
                <span>{t("filterCategory")}</span>
                <select
                  name="category"
                  defaultValue={category}
                  className="min-h-[48px] rounded-xl border border-line bg-bg px-3.5 text-base text-ink"
                >
                  <option value="">{t("allCategories")}</option>
                  {snapshot.byCategory.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
                      {getLocalizedCategoryName(cat, locale)}
                    </option>
                  ))}
                </select>
              </label>
              <div className="flex items-end gap-2">
                <button
                  type="submit"
                  className="motion-lift glass-btn-gold min-h-[48px] flex-1 rounded-xl px-4 text-sm font-extrabold text-ink"
                >
                  {t("applyFilters")}
                </button>
                {hasFilters ? (
                  <Link
                    href="/impact"
                    className="glass-btn inline-flex min-h-[48px] items-center rounded-xl border px-3.5 text-sm font-bold text-ink"
                  >
                    {t("resetFilters")}
                  </Link>
                ) : null}
              </div>
            </form>
          </search>
          <p className="mt-3 text-xs text-muted">{t("filteredNote")}</p>
        </section>

        {filtered ? (
          <section className="glass-surface rounded-3xl border p-6">
            <h2 className="font-display text-xl font-extrabold text-ink">
              {t("filteredSummaryTitle")}
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="glass-card rounded-2xl border p-4">
                <p className="text-xs font-bold uppercase text-muted">
                  {dashT("breakdown.tableHeaders.collectedKg")}
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-ink">
                  {formatIndianNumber(filtered.summary.collectedKg)} kg
                </p>
              </div>
              <div className="glass-card rounded-2xl border p-4">
                <p className="text-xs font-bold uppercase text-muted">
                  {dashT("breakdown.tableHeaders.divertedKg")}
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-teal">
                  {formatIndianNumber(filtered.summary.divertedKg)} kg
                </p>
              </div>
              <div className="glass-card rounded-2xl border p-4">
                <p className="text-xs font-bold uppercase text-muted">
                  {dashT("breakdown.tableHeaders.distributedKg")}
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-ink">
                  {formatIndianNumber(filtered.summary.distributedKg)} kg
                </p>
              </div>
              <div className="glass-card rounded-2xl border p-4">
                <p className="text-xs font-bold uppercase text-muted">
                  {dashT("breakdown.tableHeaders.beneficiaries")}
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-pink">
                  {formatIndianNumber(filtered.summary.beneficiariesReached)}
                </p>
              </div>
            </div>
          </section>
        ) : null}

        {hasLiveChartData ? (
          <div className="grid gap-6 lg:grid-cols-2">
            <MonthlyTrendChart rows={activeMonths} />
            <CategoryBreakdown rows={activeCategories} />
          </div>
        ) : (
          <OperationalScopePreview />
        )}

        <GoalTrackerCard snapshot={snapshot} />
        <DestinationBreakdown rows={activeDestinations} />

        {activeMonths.length > 0 ? (
          <section className="glass-card rounded-3xl border p-6">
            <h2 className="font-display text-xl font-extrabold text-ink">
              {dashT("breakdown.monthlyTitle")}
            </h2>
            <div
              tabIndex={0}
              role="region"
              aria-label={dashT("breakdown.monthlyTitle")}
              className="table-wrapper mt-4"
            >
              <table className="w-full min-w-[540px] border-separate border-spacing-0 text-left text-sm">
                <thead>
                  <tr className="text-muted">
                    <th className="border-b border-line py-2.5 pr-3 font-bold">
                      {dashT("breakdown.tableHeaders.month")}
                    </th>
                    <th className="border-b border-line py-2.5 pr-3 font-bold">
                      {dashT("breakdown.tableHeaders.collectedKg")}
                    </th>
                    <th className="border-b border-line py-2.5 pr-3 font-bold">
                      {dashT("breakdown.tableHeaders.divertedKg")}
                    </th>
                    <th className="border-b border-line py-2.5 pr-3 font-bold">
                      {dashT("breakdown.tableHeaders.distributedKg")}
                    </th>
                    <th className="border-b border-line py-2.5 pr-3 font-bold">
                      {dashT("breakdown.tableHeaders.itemsCount")}
                    </th>
                    <th className="border-b border-line py-2.5 font-bold">
                      {dashT("breakdown.tableHeaders.beneficiaries")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {activeMonths.map((row) => (
                    <tr key={row.monthKey}>
                      <th className="border-b border-line/60 py-2.5 pr-3 font-bold text-ink">
                        {formatMonthKey(row.monthKey, locale)}
                      </th>
                      <td className="border-b border-line/60 py-2.5 pr-3 tabular-nums">
                        {formatIndianNumber(row.collectedKg)}
                      </td>
                      <td className="border-b border-line/60 py-2.5 pr-3 tabular-nums">
                        {formatIndianNumber(row.divertedKg)}
                      </td>
                      <td className="border-b border-line/60 py-2.5 pr-3 tabular-nums">
                        {formatIndianNumber(row.distributedKg)}
                      </td>
                      <td className="border-b border-line/60 py-2.5 pr-3 tabular-nums">
                        {row.collectedCount > 0 ? formatIndianNumber(row.collectedCount) : "—"}
                      </td>
                      <td className="border-b border-line/60 py-2.5 font-bold tabular-nums text-pink">
                        {formatIndianNumber(row.beneficiariesReached)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <HowWeCountPanel showFullLink={false} />
          </div>
          <aside className="glass-surface flex flex-col justify-between rounded-3xl border p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-pink/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-pink">
                  <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {featuredStory ? `${featuredStory.locationLabel}` : dashT("story.eyebrow")}
                  </span>
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-ink">
                {featuredStory ? featuredStory.title : dashT("story.title")}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                {featuredStory ? featuredStory.summary : dashT("story.body")}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <p className="text-xs font-medium text-muted">
                {featuredStory?.featuredName ? featuredStory.featuredName : dashT("story.note")}
              </p>
              <Link
                href="/stories"
                className="inline-flex items-center gap-1 text-sm font-extrabold text-pink hover:underline"
              >
                <span>{navT("stories")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
