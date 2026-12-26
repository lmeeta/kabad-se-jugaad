"use client";

import { BarChart3, Table2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

import {
  type CategoryImpactRow,
  formatIndianNumber,
  getLocalizedCategoryName,
} from "@/lib/impact/metrics";

type CategoryBreakdownProps = {
  rows: CategoryImpactRow[];
};

export function CategoryBreakdown({ rows }: CategoryBreakdownProps) {
  const t = useTranslations("dashboard.breakdown");
  const locale = useLocale();
  const [showTable, setShowTable] = useState(false);

  const activeRows = rows.filter(
    (row) => row.collectedKg > 0 || row.collectedCount > 0 || row.distributedKg > 0,
  );
  const maxKg = Math.max(1, ...activeRows.map((row) => row.collectedKg));

  return (
    <section className="glass-card rounded-3xl border p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-extrabold text-ink">{t("categoryTitle")}</h2>
          <p className="mt-1 text-sm text-muted">{t("categorySubtitle")}</p>
        </div>
        {activeRows.length > 0 ? (
          <button
            type="button"
            onClick={() => setShowTable((prev) => !prev)}
            className="glass-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 text-sm font-bold text-ink"
          >
            {showTable ? (
              <>
                <BarChart3 className="h-4 w-4 text-teal" aria-hidden="true" />
                <span>{t("toggleChart")}</span>
              </>
            ) : (
              <>
                <Table2 className="h-4 w-4 text-pink" aria-hidden="true" />
                <span>{t("toggleTable")}</span>
              </>
            )}
          </button>
        ) : null}
      </div>

      {activeRows.length === 0 ? (
        <p className="mt-5 rounded-2xl border border-dashed border-line bg-bg/70 p-4 text-sm text-muted">
          {t("emptyLive")}
        </p>
      ) : showTable ? (
        <div
          tabIndex={0}
          role="region"
          aria-label={t("categoryTitle")}
          className="table-wrapper mt-4"
        >
          <table className="w-full min-w-[460px] border-separate border-spacing-0 text-left text-sm">
            <thead>
              <tr className="text-muted">
                <th className="border-b border-line py-2.5 pr-3 font-bold">
                  {t("tableHeaders.category")}
                </th>
                <th className="border-b border-line py-2.5 pr-3 font-bold">
                  {t("tableHeaders.collectedKg")}
                </th>
                <th className="border-b border-line py-2.5 pr-3 font-bold">
                  {t("tableHeaders.itemsCount")}
                </th>
                <th className="border-b border-line py-2.5 pr-3 font-bold">
                  {t("tableHeaders.distributedKg")}
                </th>
                <th className="border-b border-line py-2.5 font-bold">
                  {t("tableHeaders.beneficiaries")}
                </th>
              </tr>
            </thead>
            <tbody>
              {activeRows.map((row) => (
                <tr key={row.slug}>
                  <th className="border-b border-line/60 py-2.5 pr-3 font-bold text-ink">
                    {getLocalizedCategoryName(row, locale)}
                  </th>
                  <td className="border-b border-line/60 py-2.5 pr-3 tabular-nums">
                    {formatIndianNumber(row.collectedKg)}
                  </td>
                  <td className="border-b border-line/60 py-2.5 pr-3 tabular-nums">
                    {row.collectedCount > 0 ? formatIndianNumber(row.collectedCount) : "—"}
                  </td>
                  <td className="border-b border-line/60 py-2.5 pr-3 tabular-nums">
                    {formatIndianNumber(row.distributedKg)}
                  </td>
                  <td className="border-b border-line/60 py-2.5 font-bold tabular-nums text-pink">
                    {formatIndianNumber(row.beneficiariesReached)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <ul className="mt-5 space-y-3.5">
          {activeRows.map((row) => {
            const pct =
              row.collectedKg > 0 ? Math.max(8, Math.round((row.collectedKg / maxKg) * 100)) : 12;
            const quantityLabel =
              row.collectedKg > 0
                ? `${formatIndianNumber(row.collectedKg)} kg`
                : `${formatIndianNumber(row.collectedCount)} items`;

            return (
              <li key={row.slug} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-2 text-sm">
                  <span className="font-bold text-ink">
                    {getLocalizedCategoryName(row, locale)}
                  </span>
                  <span className="font-extrabold tabular-nums text-ink">{quantityLabel}</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-line bg-bg">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-gold to-teal"
                    style={{ width: `${pct}%` }}
                    aria-hidden="true"
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
