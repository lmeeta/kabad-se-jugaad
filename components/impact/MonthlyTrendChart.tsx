"use client";

import { Table2, TrendingUp } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

import { formatIndianNumber, formatMonthKey, type MonthlyImpactRow } from "@/lib/impact/metrics";

type MonthlyTrendChartProps = {
  rows: MonthlyImpactRow[];
};

export function MonthlyTrendChart({ rows }: MonthlyTrendChartProps) {
  const t = useTranslations("dashboard.breakdown");
  const locale = useLocale();
  const [showTable, setShowTable] = useState(false);

  const visibleRows = rows.slice(-8);
  const maxKg = Math.max(
    1,
    ...visibleRows.map((row) => Math.max(row.collectedKg, row.distributedKg)),
  );

  return (
    <section className="glass-card rounded-3xl border p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-extrabold text-ink">{t("monthlyTitle")}</h2>
          <p className="mt-1 text-sm text-muted">{t("monthlySubtitle")}</p>
        </div>
        {visibleRows.length > 0 ? (
          <button
            type="button"
            onClick={() => setShowTable((prev) => !prev)}
            className="glass-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 text-sm font-bold text-ink"
          >
            {showTable ? (
              <>
                <TrendingUp className="h-4 w-4 text-teal" aria-hidden="true" />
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

      {visibleRows.length === 0 ? (
        <p className="mt-5 rounded-2xl border border-dashed border-line bg-bg/70 p-4 text-sm text-muted">
          {t("emptyLive")}
        </p>
      ) : showTable ? (
        <div
          tabIndex={0}
          role="region"
          aria-label={t("monthlyTitle")}
          className="table-wrapper mt-4"
        >
          <table className="w-full min-w-[460px] border-separate border-spacing-0 text-left text-sm">
            <thead>
              <tr className="border-b border-line text-muted">
                <th className="border-b border-line bg-card py-2.5 pr-3 font-bold">
                  {t("tableHeaders.month")}
                </th>
                <th className="border-b border-line bg-card py-2.5 pr-3 font-bold">
                  {t("tableHeaders.collectedKg")}
                </th>
                <th className="border-b border-line bg-card py-2.5 pr-3 font-bold">
                  {t("tableHeaders.divertedKg")}
                </th>
                <th className="border-b border-line bg-card py-2.5 pr-3 font-bold">
                  {t("tableHeaders.distributedKg")}
                </th>
                <th className="border-b border-line bg-card py-2.5 font-bold">
                  {t("tableHeaders.beneficiaries")}
                </th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row) => (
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
                  <td className="border-b border-line/60 py-2.5 font-bold tabular-nums text-pink">
                    {formatIndianNumber(row.beneficiariesReached)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <figure className="mt-5">
          <div className="mb-3 flex flex-wrap items-center gap-4 text-xs font-bold text-ink">
            <span className="inline-flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-sm border border-ink bg-gold" />
              <span>{t("tableHeaders.collectedKg")}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-sm border border-ink bg-pink" />
              <span>{t("tableHeaders.distributedKg")}</span>
            </span>
          </div>

          <svg
            viewBox={`0 0 ${Math.max(320, visibleRows.length * 74)} 200`}
            className="h-52 w-full"
            role="img"
            aria-label={t("monthlyTitle")}
          >
            <defs>
              <pattern
                id="dist-stripe"
                width="6"
                height="6"
                patternTransform="rotate(45 0 0)"
                patternUnits="userSpaceOnUse"
              >
                <rect width="6" height="6" className="fill-pink" />
                <line x1="0" y1="0" x2="0" y2="6" className="stroke-card" strokeWidth="1.5" />
              </pattern>
            </defs>

            {visibleRows.map((row, index) => {
              const groupX = 16 + index * 72;
              const chartHeight = 140;
              const baseY = 165;
              const collHeight = Math.max(4, Math.round((row.collectedKg / maxKg) * chartHeight));
              const distHeight = Math.max(4, Math.round((row.distributedKg / maxKg) * chartHeight));

              return (
                <g key={row.monthKey}>
                  <rect
                    x={groupX}
                    y={baseY - collHeight}
                    width="22"
                    height={collHeight}
                    rx="5"
                    className="fill-gold stroke-ink"
                    strokeWidth="1"
                  />
                  <rect
                    x={groupX + 26}
                    y={baseY - distHeight}
                    width="22"
                    height={distHeight}
                    rx="5"
                    fill="url(#dist-stripe)"
                    className="stroke-ink"
                    strokeWidth="1"
                  />
                  <text
                    x={groupX + 24}
                    y={186}
                    textAnchor="middle"
                    className="fill-muted text-[11px] font-semibold"
                  >
                    {formatMonthKey(row.monthKey, locale)}
                  </text>
                  <text
                    x={groupX + 11}
                    y={baseY - collHeight - 5}
                    textAnchor="middle"
                    className="fill-ink text-[10px] font-bold"
                  >
                    {formatIndianNumber(Math.round(row.collectedKg))}
                  </text>
                </g>
              );
            })}
          </svg>
        </figure>
      )}
    </section>
  );
}
