import { Download, FileText, Lock } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { PrintReportButton } from "@/components/impact/PrintReportButton";
import { PageHero } from "@/components/ui/PageHero";
import { Link } from "@/lib/i18n/routing";
import { formatIndianNumber, formatIstDate, formatMonthKey } from "@/lib/impact/metrics";
import { getMonthlyReportSnapshot, getPublicMonthlyReportIndex } from "@/lib/impact/reports";

export const dynamic = "force-dynamic";

export default async function PublicReportsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ month?: string }>;
}) {
  const { locale } = await params;
  const resolved = await searchParams;
  const t = await getTranslations({ locale, namespace: "reportsPage" });
  const navT = await getTranslations({ locale, namespace: "nav" });

  const months = await getPublicMonthlyReportIndex();
  const requestedMonth =
    resolved.month && /^\d{4}-\d{2}$/.test(resolved.month)
      ? resolved.month
      : (months[0]?.monthKey ?? "");
  const activeReport = requestedMonth ? await getMonthlyReportSnapshot(requestedMonth) : null;

  return (
    <div className="space-y-10 pb-10">
      <div className="print:hidden">
        <PageHero
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          homeLabel={navT("home")}
          breadcrumbCurrent={navT("reports")}
        />
      </div>

      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        {months.length === 0 && !activeReport ? (
          <div className="glass-surface rounded-3xl border p-8 text-center">
            <FileText className="mx-auto h-7 w-7 text-teal" aria-hidden="true" />
            <p className="mx-auto mt-3 max-w-xl text-sm font-medium text-muted sm:text-base">
              {t("empty")}
            </p>
            <Link
              href="/impact"
              className="motion-lift glass-btn-gold mt-5 inline-flex min-h-[44px] items-center rounded-xl px-5 text-sm font-extrabold text-ink"
            >
              {navT("fullDashboard")}
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Month picker sidebar (hidden when printing PDF) */}
            <aside className="space-y-3 lg:col-span-4 print:hidden">
              {months.map((row) => {
                const selected = row.monthKey === requestedMonth;
                return (
                  <div
                    key={row.monthKey}
                    className={`rounded-2xl border p-4 transition-colors ${
                      selected ? "glass-surface border-ink/50" : "glass-card"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        href={`/reports?month=${row.monthKey}`}
                        className="font-display text-lg font-extrabold text-ink hover:text-pink"
                      >
                        {formatMonthKey(row.monthKey, locale)}
                      </Link>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                          row.isFinalised ? "bg-success/15 text-success" : "bg-gold/25 text-ink"
                        }`}
                      >
                        {row.isFinalised ? <Lock className="h-3 w-3" aria-hidden="true" /> : null}
                        {row.isFinalised ? t("finalisedBadge") : t("openBadge")}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted">
                      {formatIndianNumber(row.collectedKg)} kg ·{" "}
                      {formatIndianNumber(row.beneficiariesReached)} people helped
                    </p>
                    <div className="mt-3 flex gap-2">
                      <Link
                        href={`/reports?month=${row.monthKey}`}
                        className="inline-flex min-h-[34px] items-center rounded-lg border border-line bg-bg px-3 text-xs font-bold text-ink"
                      >
                        Open
                      </Link>
                      <a
                        href={`/api/reports/${row.monthKey}`}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-line bg-card px-3 text-xs font-bold text-ink"
                      >
                        <Download className="h-3 w-3 text-pink" aria-hidden="true" />
                        <span>{t("downloadCsv")}</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </aside>

            {/* Printable Aggregate Report View */}
            {activeReport ? (
              <article className="glass-card space-y-6 rounded-3xl border p-6 sm:p-8 lg:col-span-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-pink">
                      Amar Swarup Foundation · Kabad Se Jugaad
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-extrabold text-ink sm:text-3xl">
                      {formatMonthKey(activeReport.monthKey, locale)} Impact Summary
                    </h2>
                    <p className="mt-1 text-xs text-muted">
                      Status:{" "}
                      <strong>
                        {activeReport.isFinalised ? t("finalisedBadge") : t("openBadge")}
                      </strong>{" "}
                      · Generated on: {formatIstDate(activeReport.generatedAtIso, locale)}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 print:hidden">
                    <a
                      href={`/api/reports/${activeReport.monthKey}`}
                      className="glass-btn inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 text-sm font-bold text-ink"
                    >
                      <Download className="h-4 w-4 text-pink" aria-hidden="true" />
                      <span>{t("downloadCsv")}</span>
                    </a>
                    <PrintReportButton label={t("printPdf")} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-2xl border border-line bg-bg/70 p-4">
                    <p className="text-xs font-bold uppercase text-muted">Collected</p>
                    <p className="mt-1 font-display text-2xl font-extrabold text-ink">
                      {formatIndianNumber(activeReport.summary.collectedKg)} kg
                    </p>
                  </div>
                  <div className="rounded-2xl border border-line bg-bg/70 p-4">
                    <p className="text-xs font-bold uppercase text-muted">Diverted</p>
                    <p className="mt-1 font-display text-2xl font-extrabold text-teal">
                      {formatIndianNumber(activeReport.summary.divertedKg)} kg
                    </p>
                  </div>
                  <div className="rounded-2xl border border-line bg-bg/70 p-4">
                    <p className="text-xs font-bold uppercase text-muted">Families</p>
                    <p className="mt-1 font-display text-2xl font-extrabold text-ink">
                      {formatIndianNumber(activeReport.summary.familiesParticipating)}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-line bg-bg/70 p-4">
                    <p className="text-xs font-bold uppercase text-muted">People Helped</p>
                    <p className="mt-1 font-display text-2xl font-extrabold text-pink">
                      {formatIndianNumber(activeReport.summary.beneficiariesReached)}
                    </p>
                  </div>
                </div>

                {activeReport.byCategory.length > 0 ? (
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-ink">By Category</h3>
                    <div className="table-wrapper mt-3">
                      <table className="w-full min-w-[420px] border-separate border-spacing-0 text-left text-sm">
                        <thead>
                          <tr className="text-muted">
                            <th className="border-b border-line py-2 pr-3 font-bold">Category</th>
                            <th className="border-b border-line py-2 pr-3 font-bold">Collected</th>
                            <th className="border-b border-line py-2 pr-3 font-bold">
                              Distributed
                            </th>
                            <th className="border-b border-line py-2 font-bold">Beneficiaries</th>
                          </tr>
                        </thead>
                        <tbody>
                          {activeReport.byCategory.map((c) => (
                            <tr key={c.slug}>
                              <th className="border-b border-line/60 py-2 pr-3 font-bold text-ink">
                                {c.name_en}
                              </th>
                              <td className="border-b border-line/60 py-2 pr-3 tabular-nums">
                                {formatIndianNumber(c.collected_kg)} kg
                              </td>
                              <td className="border-b border-line/60 py-2 pr-3 tabular-nums">
                                {formatIndianNumber(c.distributed_kg)} kg
                              </td>
                              <td className="border-b border-line/60 py-2 font-bold tabular-nums text-pink">
                                {formatIndianNumber(c.beneficiaries_reached)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : null}

                <p className="rounded-xl bg-surface/80 p-3 text-xs text-muted">
                  All figures on this report are computed from verified aggregate totals only. Zero
                  donor, volunteer, or beneficiary personal records are included.
                </p>
              </article>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
